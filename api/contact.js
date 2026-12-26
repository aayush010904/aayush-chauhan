import nodemailer from 'nodemailer';

// Simple in-memory rate limiting for serverless
const ipHits = new Map();
const WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_HITS = 5;

function isRateLimited(ip) {
  const now = Date.now();
  const record = ipHits.get(ip);

  if (!record || now - record.start > WINDOW_MS) {
    ipHits.set(ip, { start: now, count: 1 });
    return false;
  }

  record.count += 1;
  return record.count > MAX_HITS;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function parseBody(body) {
  if (!body) return {};
  if (typeof body === 'string') {
    try {
      return JSON.parse(body);
    } catch {
      return {};
    }
  }
  return body;
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');

  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed.' });

  const ip = req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'unknown';
  if (isRateLimited(ip)) {
    return res.status(429).json({ error: 'Too many requests. Please try again in 15 minutes.' });
  }

  const { name, email, subject, message } = parseBody(req.body);

  const cleanName = String(name || '').trim();
  const cleanEmail = String(email || '').trim();
  const cleanSubject = String(subject || '').trim();
  const cleanMessage = String(message || '').trim();

  if (!cleanName || !cleanEmail || !cleanMessage) {
    return res.status(400).json({ error: 'Please fill out your name, email, and message.' });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(cleanEmail)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }

  const gmailUser = process.env.GMAIL_USER?.trim();
  const gmailPass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, '');

  if (!gmailUser || !gmailPass) {
    return res.status(503).json({
      error: 'Email service is not configured on this server. Please email directly.',
    });
  }

  const mailSubject = cleanSubject
    ? `Portfolio Contact (${cleanSubject}) from ${cleanName}`
    : `Portfolio Contact from ${cleanName}`;

  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: {
      user: gmailUser,
      pass: gmailPass,
    },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });

  try {
    await transporter.sendMail({
      from: `"Portfolio Contact" <${gmailUser}>`,
      to: gmailUser,
      replyTo: cleanEmail,
      subject: mailSubject,
      text: `Name: ${cleanName}\nEmail: ${cleanEmail}${cleanSubject ? `\nSubject: ${cleanSubject}` : ''}\n\n${cleanMessage}`,
      html: `
        <div style="font-family:sans-serif;max-width:600px;color:#1F1F1F">
          <h2 style="color:#0B57D0;margin-bottom:12px">New Portfolio Message</h2>
          <p><strong>From:</strong> ${escapeHtml(cleanName)} &lt;${escapeHtml(cleanEmail)}&gt;</p>
          ${cleanSubject ? `<p><strong>Subject:</strong> ${escapeHtml(cleanSubject)}</p>` : ''}
          <hr style="border:none;border-top:1px solid #E7E8ED;margin:16px 0" />
          <p style="white-space:pre-wrap;line-height:1.5">${escapeHtml(cleanMessage)}</p>
        </div>
      `,
    });

    return res.status(200).json({ success: true, message: 'Message sent.' });
  } catch (err) {
    console.error('Mail error:', err);
    return res.status(500).json({ error: 'Could not send message right now. Please email directly.' });
  }
}
