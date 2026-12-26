import 'dotenv/config';
import express from 'express';
import rateLimit from 'express-rate-limit';
import contactHandler from '../api/contact.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: { error: 'Too many requests. Please try again in 15 minutes.' },
});

app.all('/api/contact', contactLimiter, (req, res) => contactHandler(req, res));

app.listen(PORT, () => {
  console.log(`Contact server running on http://localhost:${PORT}`);
});
