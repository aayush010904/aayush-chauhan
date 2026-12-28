import { useId, useRef, useState } from 'react';

const MONO = '"Roboto Mono", ui-monospace, SFMono-Regular, monospace';
const SANS = '"Google Sans", system-ui, -apple-system, sans-serif';

const BLUEPRINT_META = {
  idoc: {
    fig: 'FIG 01 · ASYNC RAG ARCHITECTURE',
    compactLabel: 'TOPOLOGY · ASYNC RAG',
    metric: '<3.0s p95 · 50+ req/s',
    compactMetric: '384-d · Top-3',
    stack: 'FastAPI · Pinecone · Groq Llama 3',
    defaultHint: 'Hover or focus any stage to trace offline ingestion vs. online query paths.',
    hints: {
      ingest: 'Multi-format async extractors parse PDF (with OCR fallback), DOCX, EML, and MSG without blocking worker threads.',
      chunk: 'Splits documents into 512-token windows with 50-token overlap and encodes 384-d SentenceTransformer vectors.',
      api: 'Async FastAPI behind Gunicorn workers enforcing Bearer-token auth and Pydantic request schemas at 50+ req/s.',
      pinecone: 'Pinecone dense cosine index returning compact Top-3 chunks to keep prompt length tight and TTFT low.',
      llm: 'Groq Llama 3 (8B) locked to temperature 0 for deterministic, citation-grounded synthesis inside Docker.',
    },
  },
  haritax: {
    fig: 'FIG 02 · HYBRID 4-BACKBONE ENSEMBLE',
    compactLabel: 'TOPOLOGY · 4-WAY FAN-IN',
    metric: '99.76% F1 · −76% Error',
    compactMetric: '4,096-d fusion',
    stack: 'PyTorch · timm · TensorFlow',
    defaultHint: 'Hover or focus any backbone to trace its convolutional or attention signal path.',
    hints: {
      input: '20,638 PlantVillage leaf samples normalized across 15 visually overlapping crop disease classes.',
      vgg16: 'VGG16 branch captures fine local lesion edges and surface texture.',
      resnet50: 'ResNet50 branch (98.99% standalone accuracy) extracts deep hierarchical residual CNN features.',
      vit: 'ViT-Base branch models global leaf geometry and distributed symptom patches via self-attention.',
      swin: 'Swin Transformer bridges local and global context using shifted-window hierarchical attention.',
      fusion: 'Projects and concatenates all four backbone representations into a single 4,096-d fused vector.',
      mlp: 'Regularized 3-layer MLP head achieves 99.76% F1 and cuts test error from 1.01% to 0.24%.',
    },
  },
  betrayalnet: {
    fig: 'FIG 03 · DUAL-BRANCH DECEPTION PIPELINE',
    compactLabel: 'TOPOLOGY · DUAL-BRANCH',
    metric: '0.5847 Macro F1 · 20:1 Skew',
    compactMetric: '<0.01 ms/sample',
    stack: 'PyTorch · BERT · Scikit-learn',
    defaultHint: 'Hover or focus either branch to see how lexical semantics fuse with board incentives.',
    hints: {
      input: '2,741 held-out Diplomacy messages with <5% deception base rate (20:1 class imbalance).',
      bert: 'Frozen BERT produces contextual message embeddings without memorizing majority-class phrasing.',
      game: '7 domain features: bait score, edge incentive, switch risk, linguistic hedging, and pronoun distancing.',
      fusion: 'Concatenates semantic embeddings with strategic board signals (+0.19 Macro F1 over text-only baselines).',
      voting: '10-estimator calibrated soft-voting ensemble resolves 20:1 skew at <0.01 ms/sample CPU inference.',
    },
  },
  'saferoad-ai': {
    fig: 'FIG 04 · REAL-TIME EDGE DISPATCH PIPELINE',
    compactLabel: 'TOPOLOGY · EDGE STREAM',
    metric: '8.5 ms/frame · 0.791 mAP@50',
    compactMetric: '6.3 MB YOLOv8',
    stack: 'YOLOv8 · OpenCV · OLA Maps · Docker',
    defaultHint: 'Hover or focus any stage to trace live CCTV detection through hospital dispatch.',
    hints: {
      opencv: 'Ingests live roadside CCTV traffic streams and preprocesses frames for low-latency edge inference.',
      yolo: 'Fine-tuned 6.3 MB YOLOv8 (75 epochs) detects crashes at 0.791 mAP@50 and 8.5 ms/frame (115+ FPS headroom).',
      ola: 'Queries the OLA Maps API with incident coordinates to compute the shortest route to the nearest hospital.',
      mjpeg: 'Streams real-time bounding-box annotated video feeds over Flask MJPEG for operator verification.',
      dispatch: 'Containerized Flask + Gunicorn service triggers automated emergency dispatch payloads (1st Place D3 Hackathon).',
    },
  },
  'sam-ai': {
    fig: 'FIG 05 · BIDIRECTIONAL VOICE LOOP',
    compactLabel: 'TOPOLOGY · VOICE LOOP',
    metric: 'Live STT + TTS · 1-Turn Match',
    compactMetric: 'FastAPI · Fuzzy',
    stack: 'FastAPI · LLM · STT/TTS · Fuzzy Match',
    defaultHint: 'Hover or focus any stage to trace a single hands-free spoken shopping turn.',
    hints: {
      stt: 'Captures live spoken user queries and transcribes natural-language requests in real time.',
      llm: 'Classifies shopping intent and extracts structured slots: category, budget cap, brand, and attributes.',
      fuzzy: 'Runs typo-tolerant fuzzy matching against real catalog SKUs so transcription quirks still hit the right item.',
      tts: 'FastAPI formats concise audio-friendly product recommendations and streams spoken TTS back to the user.',
    },
  },
  cadence: {
    fig: 'FIG 06 · ISOLATED 3-LAYER DESKTOP ARCHITECTURE',
    compactLabel: 'TOPOLOGY · 3-LAYER ISOLATED',
    metric: '0 MB Electron · 2-Track Prefetch',
    compactMetric: 'GTK4 · playbin3',
    stack: 'GTK4 · Libadwaita · GStreamer · SQLite',
    defaultHint: 'Hover or focus any layer to inspect the strict zero-GTK core isolation boundary.',
    hints: {
      ui: 'Native GTK4 + Libadwaita adaptive UI with Dual OverlaySplitView, HiDPI artwork, and opt-in LRCLIB lyrics.',
      core: 'Pure-Python cadence/core (enforced zero GTK imports in CI) running ytmusicapi, SQLite LRU cache, and StreamResolver.',
      audio: 'GStreamer playbin3 gapless playback with 2-track lookahead prefetch, HTTP 403 auto-recovery, and MPRIS2 D-Bus.',
      security: 'Credentials stay in libsecret keyring (GNOME/KWallet) with 0700/0600 XDG permissions, secret log redaction, and Flatpak/AppImage builds.',
    },
  },
  tokengoblin: {
    fig: 'FIG 07 · LOCAL TELEMETRY PIPELINE',
    compactLabel: 'TOPOLOGY · LOOPBACK DAEMON',
    metric: '127.0.0.1 Only · 0 Pip Deps',
    compactMetric: 'SQLite WAL · OTLP',
    stack: 'Python Stdlib · SQLite WAL · GNOME 45–51',
    defaultHint: 'Hover or focus any component to inspect the local-only loopback telemetry boundary.',
    hints: {
      watchers: 'Tails JSONL and read-only SQLite logs across Antigravity, Claude Code, Codex, Gemini CLI, and VS Code.',
      otlp: 'Receives OpenTelemetry /v1/metrics & /v1/logs and runs background 5-hour / weekly subscription quota probes.',
      daemon: 'Zero-dependency Python 3.10+ stdlib daemon (tokengoblind) bound strictly to 127.0.0.1:18432 via systemd.',
      wal: 'Deduplicated SQLite WAL store recording numeric counts, timestamps, and model names only—zero prompts or keys.',
      gnome: 'GNOME Shell 45–51 extension (Soup 3.0 + Libadwaita prefs) rendering live quota bars in the top panel.',
      web: 'Vanilla JS local dashboard with a 12-week heatmap, hourly charts, and offline USD/INR/EUR cost calculator.',
    },
  },
};

function ArrowDefs({ uid }) {
  return (
    <defs>
      <marker
        id={`arr-${uid}`}
        viewBox="0 0 10 10"
        refX="8.5"
        refY="5"
        markerWidth="6"
        markerHeight="6"
        orient="auto-start-reverse"
      >
        <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--bp-edge)" />
      </marker>
      <marker
        id={`arr-active-${uid}`}
        viewBox="0 0 10 10"
        refX="8.5"
        refY="5"
        markerWidth="6"
        markerHeight="6"
        orient="auto-start-reverse"
      >
        <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--bp-edge-active)" />
      </marker>
    </defs>
  );
}

function Edge({ d, active, dimmed, uid, dashed = false, arrow = true }) {
  return (
    <path
      d={d}
      fill="none"
      className="blueprint-edge"
      stroke={active ? 'var(--bp-edge-active)' : 'var(--bp-edge)'}
      strokeWidth={active ? 2.1 : 1.4}
      strokeDasharray={dashed ? '4 4' : undefined}
      opacity={dimmed ? 0.22 : 1}
      markerEnd={arrow ? `url(#${active ? `arr-active-${uid}` : `arr-${uid}`})` : undefined}
    />
  );
}

function EdgePill({ x, y, w, text, dimmed = false }) {
  return (
    <g opacity={dimmed ? 0.3 : 1} className="blueprint-edge">
      <rect
        x={x - w / 2}
        y={y - 10}
        width={w}
        height="20"
        rx="4"
        fill="var(--bp-bg)"
        stroke="var(--bp-hairline)"
        strokeWidth="1"
      />
      <text
        x={x}
        y={y + 4}
        textAnchor="middle"
        fontFamily={MONO}
        fontSize="11.5"
        fill="var(--bp-primary)"
      >
        {text}
      </text>
    </g>
  );
}

function NodeBox({
  id,
  x,
  y,
  w,
  h,
  title,
  sub,
  meta,
  tone = 'surface',
  activeId,
  related = true,
  onHover,
}) {
  const isHighlighted = activeId === id;
  const isDimmed = Boolean(activeId) && !related;

  const fill =
    tone === 'primary'
      ? 'var(--bp-primary)'
      : tone === 'muted'
      ? 'var(--bp-surface-muted)'
      : 'var(--bp-surface)';

  const titleColor = tone === 'primary' ? 'var(--bp-on-primary)' : 'var(--bp-ink)';
  const subColor = tone === 'primary' ? 'var(--bp-on-primary)' : 'var(--bp-ink-muted)';
  const metaColor = tone === 'primary' ? 'var(--bp-on-primary)' : 'var(--bp-primary)';

  const stroke =
    tone === 'primary'
      ? 'none'
      : isHighlighted
      ? 'var(--bp-edge-active)'
      : 'var(--bp-hairline-strong)';

  return (
    <g
      className="blueprint-node cursor-pointer"
      tabIndex={0}
      role="button"
      opacity={isDimmed ? 0.35 : 1}
      onMouseEnter={() => onHover(id)}
      onMouseLeave={() => onHover(null)}
      onFocus={() => onHover(id)}
      onBlur={() => onHover(null)}
    >
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="10"
        fill={fill}
        stroke={stroke}
        strokeWidth={isHighlighted ? 2 : 1.25}
      />
      <text
        x={x + 14}
        y={y + (meta ? 24 : h <= 52 ? 20 : 26)}
        fontFamily={MONO}
        fontSize="12.5"
        fontWeight="600"
        fill={titleColor}
      >
        {title}
      </text>
      <text
        x={x + 14}
        y={y + (meta ? 42 : h <= 52 ? 38 : 45)}
        fontFamily={SANS}
        fontSize="12"
        fill={subColor}
        opacity={tone === 'primary' ? 0.9 : 1}
      >
        {sub}
      </text>
      {meta && (
        <text
          x={x + 14}
          y={y + 59}
          fontFamily={MONO}
          fontSize="11.5"
          fill={metaColor}
          opacity={tone === 'primary' ? 0.92 : 1}
        >
          {meta}
        </text>
      )}
    </g>
  );
}

/* ============================================================================
 * FULL DETAIL BLUEPRINTS (ProjectDetailPage)
 * ========================================================================== */

function DetailIdoc({ uid, active, setActive }) {
  const isIngest = active === 'ingest' || active === 'chunk';
  const isQuery = active === 'api' || active === 'pinecone' || active === 'llm';

  return (
    <svg viewBox="0 0 760 278" className="w-full min-w-[620px] h-auto block" role="img" aria-labelledby={`title-${uid}`}>
      <title id={`title-${uid}`}>Intelligent Document Q&amp;A async RAG architecture blueprint</title>
      <ArrowDefs uid={uid} />

      {/* Dashed Offline Ingestion Zone */}
      <rect
        x="14"
        y="14"
        width="472"
        height="108"
        rx="14"
        fill="var(--bp-zone-bg)"
        stroke="var(--bp-hairline-strong)"
        strokeDasharray="4 4"
        strokeWidth="1.1"
      />
      <text x="28" y="34" fontFamily={MONO} fontSize="11.5" fill="var(--bp-ink-muted)">
        OFFLINE INGESTION &amp; INDEXING
      </text>

      {/* Online Query Zone Label */}
      <text x="28" y="156" fontFamily={MONO} fontSize="11.5" fill="var(--bp-primary)">
        ONLINE QUERY &amp; SYNTHESIS PATH (&lt;3.0s)
      </text>

      {/* Edges */}
      <Edge
        uid={uid}
        d="M 206 76 L 266 76"
        active={isIngest}
        dimmed={Boolean(active) && !isIngest}
      />
      <Edge
        uid={uid}
        d="M 368 108 L 368 168"
        active={active === 'chunk' || active === 'pinecone' || active === 'ingest'}
        dimmed={Boolean(active) && !(active === 'chunk' || active === 'pinecone' || active === 'ingest')}
      />
      <Edge
        uid={uid}
        d="M 206 206 L 266 206"
        active={active === 'api' || active === 'pinecone'}
        dimmed={Boolean(active) && !(active === 'api' || active === 'pinecone')}
      />
      <Edge
        uid={uid}
        d="M 470 206 L 542 206"
        active={active === 'pinecone' || active === 'llm' || active === 'api'}
        dimmed={Boolean(active) && !(active === 'pinecone' || active === 'llm' || active === 'api')}
      />

      <EdgePill x={368} y={138} w={74} text="upsert" dimmed={Boolean(active) && !isIngest && active !== 'pinecone'} />
      <EdgePill x={236} y={206} w={52} text="384-d" dimmed={Boolean(active) && !isQuery} />
      <EdgePill x={506} y={206} w={54} text="top-3" dimmed={Boolean(active) && !isQuery} />

      {/* Top Row Nodes */}
      <NodeBox
        id="ingest"
        x={24}
        y={46}
        w={182}
        h={62}
        title="4-Format Parser"
        sub="PDF · DOCX · EML · MSG"
        activeId={active}
        related={!active || isIngest}
        onHover={setActive}
      />
      <NodeBox
        id="chunk"
        x={268}
        y={46}
        w={202}
        h={62}
        title="Chunk &amp; Embed"
        sub="512-tok (50 ovlp) → 384-d"
        activeId={active}
        related={!active || isIngest || active === 'pinecone'}
        onHover={setActive}
      />

      {/* Bottom Row Nodes */}
      <NodeBox
        id="api"
        x={24}
        y={170}
        w={182}
        h={74}
        title="FastAPI + Gunicorn"
        sub="Bearer Auth · Pydantic"
        meta="50+ req/s · Docker"
        activeId={active}
        related={!active || isQuery}
        onHover={setActive}
      />
      <NodeBox
        id="pinecone"
        x={268}
        y={170}
        w={202}
        h={74}
        tone="muted"
        title="Pinecone Vector DB"
        sub="Dense Cosine Index"
        meta="Top-3 · 384-d"
        activeId={active}
        related={!active || isQuery || active === 'chunk'}
        onHover={setActive}
      />
      <NodeBox
        id="llm"
        x={544}
        y={170}
        w={198}
        h={74}
        tone="primary"
        title="Groq Llama 3 (8B)"
        sub="Grounded Synthesis"
        meta="temp=0 · <3.0s"
        activeId={active}
        related={!active || isQuery}
        onHover={setActive}
      />
    </svg>
  );
}

function DetailHaritax({ uid, active, setActive }) {
  const branches = ['vgg16', 'resnet50', 'vit', 'swin'];
  const isAll = !active || active === 'input' || active === 'fusion' || active === 'mlp';
  const branchOn = (b) => isAll || active === b;

  return (
    <svg viewBox="0 0 760 300" className="w-full min-w-[620px] h-auto block" role="img" aria-labelledby={`title-${uid}`}>
      <title id={`title-${uid}`}>HaritaX 4-backbone CNN and Vision Transformer ensemble blueprint</title>
      <ArrowDefs uid={uid} />

      {/* Parallel Backbones Dashed Zone */}
      <rect
        x="206"
        y="12"
        width="196"
        height="276"
        rx="14"
        fill="var(--bp-zone-bg)"
        stroke="var(--bp-hairline-strong)"
        strokeDasharray="4 4"
        strokeWidth="1.1"
      />
      <text x="220" y="32" fontFamily={MONO} fontSize="11.5" fill="var(--bp-ink-muted)">
        PARALLEL EXTRACTORS
      </text>

      {/* Fan-out Edges */}
      <Edge uid={uid} d="M 162 150 L 184 150 L 184 68 L 218 68" active={active === 'vgg16' || active === 'input'} dimmed={!branchOn('vgg16')} />
      <Edge uid={uid} d="M 162 150 L 184 150 L 184 126 L 218 126" active={active === 'resnet50' || active === 'input'} dimmed={!branchOn('resnet50')} />
      <Edge uid={uid} d="M 162 150 L 184 150 L 184 184 L 218 184" active={active === 'vit' || active === 'input'} dimmed={!branchOn('vit')} />
      <Edge uid={uid} d="M 162 150 L 184 150 L 184 242 L 218 242" active={active === 'swin' || active === 'input'} dimmed={!branchOn('swin')} />

      {/* Fan-in Edges */}
      <Edge uid={uid} d="M 388 68 L 426 68 L 426 150 L 460 150" active={active === 'vgg16' || active === 'fusion'} dimmed={!branchOn('vgg16')} />
      <Edge uid={uid} d="M 388 126 L 426 126 L 426 150 L 460 150" active={active === 'resnet50' || active === 'fusion'} dimmed={!branchOn('resnet50')} />
      <Edge uid={uid} d="M 388 184 L 426 184 L 426 150 L 460 150" active={active === 'vit' || active === 'fusion'} dimmed={!branchOn('vit')} />
      <Edge uid={uid} d="M 388 242 L 426 242 L 426 150 L 460 150" active={active === 'swin' || active === 'fusion'} dimmed={!branchOn('swin')} />

      {/* Fusion -> MLP Edge */}
      <Edge uid={uid} d="M 588 150 L 622 150" active={Boolean(active)} dimmed={false} />
      <EdgePill x={426} y={102} w={56} text="concat" />

      {/* Input */}
      <NodeBox
        id="input"
        x={18}
        y={112}
        w={144}
        h={76}
        title="Leaf Input"
        sub="PlantVillage"
        meta="20,638 · 15 cls"
        activeId={active}
        related={true}
        onHover={setActive}
      />

      {/* 4 Backbones */}
      <NodeBox id="vgg16" x={220} y={44} w={168} h={48} title="VGG16" sub="Local lesion texture" activeId={active} related={branchOn('vgg16')} onHover={setActive} />
      <NodeBox id="resnet50" x={220} y={102} w={168} h={48} title="ResNet50" sub="Deep residual CNN" activeId={active} related={branchOn('resnet50')} onHover={setActive} />
      <NodeBox id="vit" x={220} y={160} w={168} h={48} title="ViT-Base" sub="Global self-attention" activeId={active} related={branchOn('vit')} onHover={setActive} />
      <NodeBox id="swin" x={220} y={218} w={168} h={48} title="Swin-T" sub="Shifted-window attn" activeId={active} related={branchOn('swin')} onHover={setActive} />

      {/* Fusion & MLP */}
      <NodeBox
        id="fusion"
        x={462}
        y={112}
        w={126}
        h={76}
        tone="muted"
        title="Fusion Gate"
        sub="Local + Global"
        meta="4,096-d vec"
        activeId={active}
        related={true}
        onHover={setActive}
      />
      <NodeBox
        id="mlp"
        x={624}
        y={112}
        w={120}
        h={76}
        tone="primary"
        title="3-Layer MLP"
        sub="15 Classes"
        meta="99.76% F1"
        activeId={active}
        related={true}
        onHover={setActive}
      />
    </svg>
  );
}

function DetailBetrayalnet({ uid, active, setActive }) {
  const isAll = !active || active === 'input' || active === 'fusion' || active === 'voting';
  const onBert = isAll || active === 'bert';
  const onGame = isAll || active === 'game';

  return (
    <svg viewBox="0 0 760 246" className="w-full min-w-[620px] h-auto block" role="img" aria-labelledby={`title-${uid}`}>
      <title id={`title-${uid}`}>BetrayalNet dual-branch NLP and game-theoretic deception detector blueprint</title>
      <ArrowDefs uid={uid} />

      <rect
        x="202"
        y="14"
        width="230"
        height="218"
        rx="14"
        fill="var(--bp-zone-bg)"
        stroke="var(--bp-hairline-strong)"
        strokeDasharray="4 4"
        strokeWidth="1.1"
      />
      <text x="216" y="34" fontFamily={MONO} fontSize="11.5" fill="var(--bp-ink-muted)">
        DUAL-BRANCH FEATURES
      </text>

      {/* Fork & Merge Edges */}
      <Edge uid={uid} d="M 164 124 L 186 124 L 186 78 L 214 78" active={active === 'bert' || active === 'input'} dimmed={!onBert} />
      <Edge uid={uid} d="M 164 124 L 186 124 L 186 176 L 214 176" active={active === 'game' || active === 'input'} dimmed={!onGame} />
      <Edge uid={uid} d="M 418 78 L 452 78 L 452 124 L 478 124" active={active === 'bert' || active === 'fusion'} dimmed={!onBert} />
      <Edge uid={uid} d="M 418 176 L 452 176 L 452 124 L 478 124" active={active === 'game' || active === 'fusion'} dimmed={!onGame} />
      <Edge uid={uid} d="M 578 124 L 606 124" active={Boolean(active)} dimmed={false} />

      <NodeBox
        id="input"
        x={18}
        y={86}
        w={146}
        h={76}
        title="Diplomacy Msg"
        sub="2,741 held-out"
        meta="20:1 skew (<5%)"
        activeId={active}
        related={true}
        onHover={setActive}
      />
      <NodeBox
        id="bert"
        x={216}
        y={46}
        w={202}
        h={66}
        title="Branch A · BERT"
        sub="Frozen contextual vectors"
        activeId={active}
        related={onBert}
        onHover={setActive}
      />
      <NodeBox
        id="game"
        x={216}
        y={142}
        w={202}
        h={74}
        title="Branch B · 7 Signals"
        sub="Bait · Incentive · Risk"
        meta="Hedging · Pronouns"
        activeId={active}
        related={onGame}
        onHover={setActive}
      />
      <NodeBox
        id="fusion"
        x={480}
        y={86}
        w={98}
        h={76}
        tone="muted"
        title="Fusion"
        sub="Semantic"
        meta="+ Board"
        activeId={active}
        related={true}
        onHover={setActive}
      />
      <NodeBox
        id="voting"
        x={608}
        y={86}
        w={136}
        h={76}
        tone="primary"
        title="10-Est. Voting"
        sub="Soft-Voting"
        meta="0.5847 F1"
        activeId={active}
        related={true}
        onHover={setActive}
      />
    </svg>
  );
}

function DetailSaferoad({ uid, active, setActive }) {
  const isAll = !active || active === 'opencv' || active === 'yolo' || active === 'dispatch';
  const onOla = isAll || active === 'ola';
  const onMjpeg = isAll || active === 'mjpeg';

  return (
    <svg viewBox="0 0 760 246" className="w-full min-w-[620px] h-auto block" role="img" aria-labelledby={`title-${uid}`}>
      <title id={`title-${uid}`}>Saferoad AI real-time YOLOv8 accident detection and OLA Maps dispatch blueprint</title>
      <ArrowDefs uid={uid} />

      <rect
        x="14"
        y="44"
        width="366"
        height="156"
        rx="14"
        fill="var(--bp-zone-bg)"
        stroke="var(--bp-hairline-strong)"
        strokeDasharray="4 4"
        strokeWidth="1.1"
      />
      <text x="28" y="64" fontFamily={MONO} fontSize="11.5" fill="var(--bp-ink-muted)">
        EDGE INFERENCE · 115+ FPS HEADROOM
      </text>

      <Edge uid={uid} d="M 164 126 L 204 126" active={active === 'opencv' || active === 'yolo'} dimmed={Boolean(active) && !isAll} />
      <Edge uid={uid} d="M 366 126 L 398 126 L 398 76 L 426 76" active={active === 'ola' || active === 'yolo'} dimmed={!onOla} />
      <Edge uid={uid} d="M 366 126 L 398 126 L 398 176 L 426 176" active={active === 'mjpeg' || active === 'yolo'} dimmed={!onMjpeg} />
      <Edge uid={uid} d="M 580 76 L 602 76 L 602 126 L 620 126" active={active === 'ola' || active === 'dispatch'} dimmed={!onOla} />
      <Edge uid={uid} d="M 580 176 L 602 176 L 602 126 L 620 126" active={active === 'mjpeg' || active === 'dispatch'} dimmed={!onMjpeg} />

      <NodeBox
        id="opencv"
        x={24}
        y={88}
        w={140}
        h={76}
        title="OpenCV Feed"
        sub="Live traffic CCTV"
        meta="Frame capture"
        activeId={active}
        related={true}
        onHover={setActive}
      />
      <NodeBox
        id="yolo"
        x={206}
        y={88}
        w={160}
        h={76}
        tone="muted"
        title="6.3 MB YOLOv8"
        sub="0.791 mAP@50"
        meta="8.5 ms/frame"
        activeId={active}
        related={true}
        onHover={setActive}
      />
      <NodeBox
        id="ola"
        x={428}
        y={42}
        w={152}
        h={68}
        title="OLA Maps API"
        sub="Nearest-ER route"
        activeId={active}
        related={onOla}
        onHover={setActive}
      />
      <NodeBox
        id="mjpeg"
        x={428}
        y={142}
        w={152}
        h={68}
        title="Flask MJPEG"
        sub="Annotated stream"
        activeId={active}
        related={onMjpeg}
        onHover={setActive}
      />
      <NodeBox
        id="dispatch"
        x={622}
        y={88}
        w={122}
        h={76}
        tone="primary"
        title="ER Dispatch"
        sub="Auto Alerting"
        meta="Docker · Flask"
        activeId={active}
        related={true}
        onHover={setActive}
      />
    </svg>
  );
}

function DetailSamAi({ uid, active, setActive }) {
  return (
    <svg viewBox="0 0 760 220" className="w-full min-w-[620px] h-auto block" role="img" aria-labelledby={`title-${uid}`}>
      <title id={`title-${uid}`}>SAM AI bidirectional live speech-to-text and TTS shopping loop blueprint</title>
      <ArrowDefs uid={uid} />

      <Edge uid={uid} d="M 168 82 L 204 82" active={active === 'stt' || active === 'llm'} dimmed={Boolean(active) && active !== 'stt' && active !== 'llm'} />
      <Edge uid={uid} d="M 364 82 L 400 82" active={active === 'llm' || active === 'fuzzy'} dimmed={Boolean(active) && active !== 'llm' && active !== 'fuzzy'} />
      <Edge uid={uid} d="M 560 82 L 596 82" active={active === 'fuzzy' || active === 'tts'} dimmed={Boolean(active) && active !== 'fuzzy' && active !== 'tts'} />

      {/* Closed Conversational Return Loop */}
      <Edge
        uid={uid}
        d="M 670 120 L 670 176 L 94 176 L 94 122"
        active={active === 'tts' || active === 'stt'}
        dimmed={Boolean(active) && active !== 'tts' && active !== 'stt'}
        dashed={true}
      />
      <EdgePill x={382} y={176} w={218} text="1-turn hands-free voice loop" />

      <NodeBox
        id="stt"
        x={20}
        y={44}
        w={148}
        h={76}
        title="Speech (STT)"
        sub="Live voice input"
        meta="Real-time audio"
        activeId={active}
        related={!active || active === 'stt' || active === 'llm' || active === 'tts'}
        onHover={setActive}
      />
      <NodeBox
        id="llm"
        x={206}
        y={44}
        w={158}
        h={76}
        title="LLM Slot Parser"
        sub="Category · budget"
        meta="Intent + attrs"
        activeId={active}
        related={!active || active === 'llm' || active === 'stt' || active === 'fuzzy'}
        onHover={setActive}
      />
      <NodeBox
        id="fuzzy"
        x={402}
        y={44}
        w={158}
        h={76}
        tone="muted"
        title="Fuzzy Catalog"
        sub="Typo-safe lookup"
        meta="SKU ranking"
        activeId={active}
        related={!active || active === 'fuzzy' || active === 'llm' || active === 'tts'}
        onHover={setActive}
      />
      <NodeBox
        id="tts"
        x={598}
        y={44}
        w={144}
        h={76}
        tone="primary"
        title="FastAPI + TTS"
        sub="Spoken reply"
        meta="Audio brevity"
        activeId={active}
        related={!active || active === 'tts' || active === 'fuzzy' || active === 'stt'}
        onHover={setActive}
      />
    </svg>
  );
}

function DetailCadence({ uid, active, setActive }) {
  const rel = (id) => !active || active === id;
  return (
    <svg viewBox="0 0 760 288" className="w-full min-w-[620px] h-auto block" role="img" aria-labelledby={`title-${uid}`}>
      <title id={`title-${uid}`}>Cadence 3-layer isolated GTK4, pure-Python core, and GStreamer playbin3 architecture</title>
      <ArrowDefs uid={uid} />

      {/* Connectors */}
      <Edge uid={uid} d="M 222 102 L 266 102" active={active === 'ui' || active === 'core'} dimmed={Boolean(active) && active !== 'ui' && active !== 'core'} />
      <Edge uid={uid} d="M 498 102 L 542 102" active={active === 'core' || active === 'audio'} dimmed={Boolean(active) && active !== 'core' && active !== 'audio'} />
      <Edge uid={uid} d="M 382 186 L 382 212" active={active === 'core' || active === 'security'} dimmed={Boolean(active) && active !== 'core' && active !== 'security'} dashed={true} arrow={false} />

      {/* Zone 1: cadence/ui */}
      <g
        className="blueprint-node cursor-pointer"
        tabIndex={0}
        role="button"
        opacity={rel('ui') || active === 'core' ? 1 : 0.42}
        onMouseEnter={() => setActive('ui')}
        onMouseLeave={() => setActive(null)}
        onFocus={() => setActive('ui')}
        onBlur={() => setActive(null)}
      >
        <rect
          x="16"
          y="16"
          width="206"
          height="170"
          rx="14"
          fill="var(--bp-surface)"
          stroke={active === 'ui' ? 'var(--bp-edge-active)' : 'var(--bp-hairline-strong)'}
          strokeWidth={active === 'ui' ? 2 : 1.25}
        />
        <text x="30" y="38" fontFamily={MONO} fontSize="12" fontWeight="600" fill="var(--bp-primary)">cadence/ui</text>
        <text x="30" y="55" fontFamily={SANS} fontSize="12" fill="var(--bp-ink-muted)">GTK4 + Libadwaita</text>
        <rect x="30" y="70" width="178" height="44" rx="8" fill="var(--bp-surface-muted)" />
        <text x="42" y="90" fontFamily={SANS} fontSize="12" fontWeight="600" fill="var(--bp-ink)">Dual OverlaySplitView</text>
        <text x="42" y="106" fontFamily={SANS} fontSize="11.5" fill="var(--bp-ink-muted)">Native Wayland / X11</text>
        <rect x="30" y="124" width="178" height="44" rx="8" fill="var(--bp-surface-muted)" />
        <text x="42" y="144" fontFamily={SANS} fontSize="12" fontWeight="600" fill="var(--bp-ink)">HiDPI Art + Lyrics</text>
        <text x="42" y="160" fontFamily={SANS} fontSize="11.5" fill="var(--bp-ink-muted)">Opt-in LRCLIB sync</text>
      </g>

      {/* Zone 2: cadence/core (Dashed Isolation Boundary) */}
      <g
        className="blueprint-node cursor-pointer"
        tabIndex={0}
        role="button"
        opacity={1}
        onMouseEnter={() => setActive('core')}
        onMouseLeave={() => setActive(null)}
        onFocus={() => setActive('core')}
        onBlur={() => setActive(null)}
      >
        <rect
          x="268"
          y="16"
          width="230"
          height="170"
          rx="14"
          fill="var(--bp-zone-bg)"
          stroke="var(--bp-primary)"
          strokeDasharray="5 4"
          strokeWidth={active === 'core' ? 2.2 : 1.5}
        />
        <text x="282" y="38" fontFamily={MONO} fontSize="12" fontWeight="600" fill="var(--bp-primary)">cadence/core (0 GTK)</text>
        <text x="282" y="55" fontFamily={SANS} fontSize="12" fill="var(--bp-ink-muted)">Headless CI-tested Python</text>
        <rect x="282" y="70" width="202" height="44" rx="8" fill="var(--bp-surface)" stroke="var(--bp-hairline)" />
        <text x="294" y="90" fontFamily={MONO} fontSize="12" fontWeight="600" fill="var(--bp-ink)">StreamResolver</text>
        <text x="294" y="106" fontFamily={SANS} fontSize="11.5" fill="var(--bp-ink-muted)">2-track prefetch · TTL cache</text>
        <rect x="282" y="124" width="202" height="44" rx="8" fill="var(--bp-surface)" stroke="var(--bp-hairline)" />
        <text x="294" y="144" fontFamily={MONO} fontSize="12" fontWeight="600" fill="var(--bp-ink)">ytmusicapi + SQLite</text>
        <text x="294" y="160" fontFamily={SANS} fontSize="11.5" fill="var(--bp-ink-muted)">LRU cache · req coalescing</text>
      </g>

      {/* Zone 3: cadence/audio */}
      <g
        className="blueprint-node cursor-pointer"
        tabIndex={0}
        role="button"
        opacity={rel('audio') || active === 'core' ? 1 : 0.42}
        onMouseEnter={() => setActive('audio')}
        onMouseLeave={() => setActive(null)}
        onFocus={() => setActive('audio')}
        onBlur={() => setActive(null)}
      >
        <rect
          x="544"
          y="16"
          width="200"
          height="170"
          rx="14"
          fill="var(--bp-surface)"
          stroke={active === 'audio' ? 'var(--bp-edge-active)' : 'var(--bp-hairline-strong)'}
          strokeWidth={active === 'audio' ? 2 : 1.25}
        />
        <text x="558" y="38" fontFamily={MONO} fontSize="12" fontWeight="600" fill="var(--bp-primary)">cadence/audio</text>
        <text x="558" y="55" fontFamily={SANS} fontSize="12" fill="var(--bp-ink-muted)">Playback &amp; OS Bridges</text>
        <rect x="558" y="70" width="172" height="46" rx="8" fill="var(--bp-primary)" />
        <text x="570" y="90" fontFamily={MONO} fontSize="12" fontWeight="600" fill="var(--bp-on-primary)">GStreamer playbin3</text>
        <text x="570" y="106" fontFamily={SANS} fontSize="11.5" fill="var(--bp-on-primary)" opacity="0.9">Gapless · 403 refresh</text>
        <rect x="558" y="124" width="172" height="44" rx="8" fill="var(--bp-surface-muted)" />
        <text x="570" y="144" fontFamily={MONO} fontSize="12" fontWeight="600" fill="var(--bp-ink)">MPRIS2 + Portal</text>
        <text x="570" y="160" fontFamily={SANS} fontSize="11.5" fill="var(--bp-ink-muted)">D-Bus · Background play</text>
      </g>

      {/* Bottom Foundation Bar */}
      <g
        className="blueprint-node cursor-pointer"
        tabIndex={0}
        role="button"
        opacity={rel('security') || active === 'core' ? 1 : 0.45}
        onMouseEnter={() => setActive('security')}
        onMouseLeave={() => setActive(null)}
        onFocus={() => setActive('security')}
        onBlur={() => setActive(null)}
      >
        <rect
          x="16"
          y="214"
          width="728"
          height="58"
          rx="12"
          fill="var(--bp-surface-muted)"
          stroke={active === 'security' ? 'var(--bp-edge-active)' : 'var(--bp-hairline)'}
          strokeWidth={active === 'security' ? 2 : 1}
        />
        <text x="32" y="237" fontFamily={MONO} fontSize="11.5" fontWeight="600" fill="var(--bp-ink)">
          AUTH, PRIVACY &amp; PACKAGING
        </text>
        <text x="32" y="257" fontFamily={SANS} fontSize="12" fill="var(--bp-ink-muted)">
          libsecret Keyring · 0700/0600 XDG · Secret Log Redaction · Flatpak &amp; AppImage (x86_64 + aarch64)
        </text>
      </g>
    </svg>
  );
}

function DetailTokengoblin({ uid, active, setActive }) {
  const isDaemonAll = !active || active === 'daemon';
  const rel = (id) => isDaemonAll || active === id;

  return (
    <svg viewBox="0 0 760 256" className="w-full min-w-[620px] h-auto block" role="img" aria-labelledby={`title-${uid}`}>
      <title id={`title-${uid}`}>TokenGoblin local loopback AI agent telemetry and GNOME Shell monitor blueprint</title>
      <ArrowDefs uid={uid} />

      {/* Local Loopback Boundary */}
      <rect
        x="236"
        y="14"
        width="284"
        height="228"
        rx="14"
        fill="var(--bp-zone-bg)"
        stroke="var(--bp-primary)"
        strokeDasharray="5 4"
        strokeWidth="1.35"
      />
      <text x="250" y="34" fontFamily={MONO} fontSize="11.5" fill="var(--bp-primary)">
        127.0.0.1:18432 LOOPBACK ONLY
      </text>

      {/* Edges */}
      <Edge uid={uid} d="M 192 80 L 218 80 L 218 104 L 252 104" active={active === 'watchers' || active === 'daemon'} dimmed={!rel('watchers')} />
      <Edge uid={uid} d="M 192 178 L 218 178 L 218 128 L 252 128" active={active === 'otlp' || active === 'daemon'} dimmed={!rel('otlp')} />
      <Edge uid={uid} d="M 378 148 L 378 170" active={active === 'wal' || active === 'daemon'} dimmed={!rel('wal')} />
      <Edge uid={uid} d="M 504 104 L 538 104 L 538 80 L 568 80" active={active === 'gnome' || active === 'daemon'} dimmed={!rel('gnome')} />
      <Edge uid={uid} d="M 504 128 L 538 128 L 538 178 L 568 178" active={active === 'web' || active === 'daemon'} dimmed={!rel('web')} />

      {/* Left Ingestion Sources */}
      <NodeBox
        id="watchers"
        x={18}
        y={48}
        w={174}
        h={64}
        title="Agent Watchers"
        sub="JSONL / SQLite tail"
        activeId={active}
        related={rel('watchers')}
        onHover={setActive}
      />
      <NodeBox
        id="otlp"
        x={18}
        y={146}
        w={174}
        h={64}
        title="OTLP &amp; Probes"
        sub="/v1/metrics · 5h limits"
        activeId={active}
        related={rel('otlp')}
        onHover={setActive}
      />

      {/* Center Loopback Daemon + WAL */}
      <NodeBox
        id="daemon"
        x={254}
        y={64}
        w={250}
        h={82}
        title="tokengoblind Daemon"
        sub="Python 3.10+ Stdlib HTTP API"
        meta="0 pip deps · systemd"
        activeId={active}
        related={true}
        onHover={setActive}
      />
      <NodeBox
        id="wal"
        x={254}
        y={172}
        w={250}
        h={56}
        tone="muted"
        title="SQLite WAL Store"
        sub="Counts only · zero prompts"
        activeId={active}
        related={rel('wal')}
        onHover={setActive}
      />

      {/* Right Clients */}
      <NodeBox
        id="gnome"
        x={570}
        y={48}
        w={174}
        h={64}
        tone="primary"
        title="GNOME Top Bar"
        sub="Soup 3.0 · GNOME 45–51"
        activeId={active}
        related={rel('gnome')}
        onHover={setActive}
      />
      <NodeBox
        id="web"
        x={570}
        y={146}
        w={174}
        h={64}
        title="Web Dashboard"
        sub="12-wk heatmap · calc"
        activeId={active}
        related={rel('web')}
        onHover={setActive}
      />
    </svg>
  );
}

/* ============================================================================
 * COMPACT MINI-SCHEMATICS (ProjectsPage Directory)
 * ========================================================================== */

function CompactSvg({ slug, uid }) {
  switch (slug) {
    case 'idoc':
      return (
        <svg viewBox="0 0 400 156" className="w-full h-auto block" role="img" aria-label="iDoc RAG compact architecture">
          <ArrowDefs uid={uid} />
          <rect x="6" y="8" width="248" height="60" rx="10" fill="var(--bp-zone-bg)" stroke="var(--bp-hairline-strong)" strokeDasharray="3 3" />
          <path d="M 118 38 L 136 38" fill="none" stroke="var(--bp-edge)" strokeWidth="1.3" markerEnd={`url(#arr-${uid})`} />
          <path d="M 194 60 L 194 90" fill="none" stroke="var(--bp-edge)" strokeWidth="1.3" markerEnd={`url(#arr-${uid})`} />
          <path d="M 118 118 L 136 118" fill="none" stroke="var(--bp-edge)" strokeWidth="1.3" markerEnd={`url(#arr-${uid})`} />
          <path d="M 250 118 L 274 118" fill="none" stroke="var(--bp-edge-active)" strokeWidth="1.5" markerEnd={`url(#arr-active-${uid})`} />

          <rect x="14" y="18" width="104" height="40" rx="7" fill="var(--bp-surface)" stroke="var(--bp-hairline-strong)" />
          <text x="24" y="36" fontFamily={MONO} fontSize="11.5" fontWeight="600" fill="var(--bp-ink)">4 Formats</text>
          <text x="24" y="51" fontFamily={SANS} fontSize="11" fill="var(--bp-ink-muted)">PDF/OCR/EML</text>

          <rect x="138" y="18" width="108" height="40" rx="7" fill="var(--bp-surface)" stroke="var(--bp-hairline-strong)" />
          <text x="148" y="36" fontFamily={MONO} fontSize="11.5" fontWeight="600" fill="var(--bp-ink)">512-tok</text>
          <text x="148" y="51" fontFamily={SANS} fontSize="11" fill="var(--bp-ink-muted)">384-d embed</text>

          <rect x="14" y="94" width="104" height="48" rx="7" fill="var(--bp-surface)" stroke="var(--bp-hairline-strong)" />
          <text x="24" y="114" fontFamily={MONO} fontSize="11.5" fontWeight="600" fill="var(--bp-ink)">FastAPI</text>
          <text x="24" y="131" fontFamily={SANS} fontSize="11" fill="var(--bp-ink-muted)">50+ req/s</text>

          <rect x="138" y="94" width="112" height="48" rx="7" fill="var(--bp-surface-muted)" stroke="var(--bp-hairline-strong)" />
          <text x="148" y="114" fontFamily={MONO} fontSize="11.5" fontWeight="600" fill="var(--bp-ink)">Pinecone</text>
          <text x="148" y="131" fontFamily={MONO} fontSize="11" fill="var(--bp-primary)">Top-3 cosine</text>

          <rect x="276" y="94" width="116" height="48" rx="7" fill="var(--bp-primary)" />
          <text x="286" y="114" fontFamily={MONO} fontSize="11.5" fontWeight="600" fill="var(--bp-on-primary)">Llama 3 8B</text>
          <text x="286" y="131" fontFamily={MONO} fontSize="11" fill="var(--bp-on-primary)" opacity="0.9">temp=0 · &lt;3s</text>
        </svg>
      );

    case 'haritax':
      return (
        <svg viewBox="0 0 400 156" className="w-full h-auto block" role="img" aria-label="HaritaX 4-backbone ensemble compact architecture">
          <ArrowDefs uid={uid} />
          <path d="M 122 24 L 148 24 L 148 78 L 174 78" fill="none" stroke="var(--bp-edge)" strokeWidth="1.25" />
          <path d="M 122 60 L 148 60 L 148 78 L 174 78" fill="none" stroke="var(--bp-edge)" strokeWidth="1.25" />
          <path d="M 122 96 L 148 96 L 148 78 L 174 78" fill="none" stroke="var(--bp-edge)" strokeWidth="1.25" />
          <path d="M 122 132 L 148 132 L 148 78 L 174 78" fill="none" stroke="var(--bp-edge)" strokeWidth="1.25" />
          <path d="M 268 78 L 290 78" fill="none" stroke="var(--bp-edge-active)" strokeWidth="1.5" markerEnd={`url(#arr-active-${uid})`} />

          {[
            { y: 10, name: 'VGG16' },
            { y: 46, name: 'ResNet50' },
            { y: 82, name: 'ViT-Base' },
            { y: 118, name: 'Swin-T' },
          ].map((b) => (
            <g key={b.name}>
              <rect x="8" y={b.y} width="114" height="28" rx="6" fill="var(--bp-surface)" stroke="var(--bp-hairline-strong)" />
              <text x="20" y={b.y + 18} fontFamily={MONO} fontSize="11.5" fill="var(--bp-ink)">{b.name}</text>
            </g>
          ))}

          <rect x="176" y="52" width="92" height="52" rx="8" fill="var(--bp-surface-muted)" stroke="var(--bp-hairline-strong)" />
          <text x="186" y="74" fontFamily={MONO} fontSize="11.5" fontWeight="600" fill="var(--bp-ink)">Fusion</text>
          <text x="186" y="92" fontFamily={MONO} fontSize="11" fill="var(--bp-primary)">4,096-d</text>

          <rect x="292" y="52" width="100" height="52" rx="8" fill="var(--bp-primary)" />
          <text x="303" y="74" fontFamily={MONO} fontSize="11.5" fontWeight="600" fill="var(--bp-on-primary)">3-L MLP</text>
          <text x="303" y="92" fontFamily={MONO} fontSize="11" fill="var(--bp-on-primary)" opacity="0.9">99.76% F1</text>
        </svg>
      );

    case 'betrayalnet':
      return (
        <svg viewBox="0 0 400 156" className="w-full h-auto block" role="img" aria-label="BetrayalNet dual-branch compact architecture">
          <ArrowDefs uid={uid} />
          <path d="M 164 42 L 194 42 L 194 78 L 222 78" fill="none" stroke="var(--bp-edge)" strokeWidth="1.35" />
          <path d="M 164 114 L 194 114 L 194 78 L 222 78" fill="none" stroke="var(--bp-edge)" strokeWidth="1.35" />
          <path d="M 222 78 L 266 78" fill="none" stroke="var(--bp-edge-active)" strokeWidth="1.5" markerEnd={`url(#arr-active-${uid})`} />

          <rect x="10" y="16" width="154" height="52" rx="8" fill="var(--bp-surface)" stroke="var(--bp-hairline-strong)" />
          <text x="22" y="38" fontFamily={MONO} fontSize="11.5" fontWeight="600" fill="var(--bp-ink)">Frozen BERT</text>
          <text x="22" y="55" fontFamily={SANS} fontSize="11" fill="var(--bp-ink-muted)">Message semantics</text>

          <rect x="10" y="88" width="154" height="52" rx="8" fill="var(--bp-surface)" stroke="var(--bp-hairline-strong)" />
          <text x="22" y="110" fontFamily={MONO} fontSize="11.5" fontWeight="600" fill="var(--bp-ink)">7 Game Signals</text>
          <text x="22" y="127" fontFamily={SANS} fontSize="11" fill="var(--bp-ink-muted)">Bait · risk · hedging</text>

          <rect x="200" y="65" width="46" height="26" rx="5" fill="var(--bp-surface-muted)" stroke="var(--bp-hairline)" />
          <text x="223" y="82" textAnchor="middle" fontFamily={MONO} fontSize="11" fill="var(--bp-primary)">fuse</text>

          <rect x="268" y="48" width="122" height="60" rx="8" fill="var(--bp-primary)" />
          <text x="280" y="72" fontFamily={MONO} fontSize="11.5" fontWeight="600" fill="var(--bp-on-primary)">10-Est. Vote</text>
          <text x="280" y="92" fontFamily={MONO} fontSize="11" fill="var(--bp-on-primary)" opacity="0.9">0.5847 F1</text>
        </svg>
      );

    case 'saferoad-ai':
      return (
        <svg viewBox="0 0 400 156" className="w-full h-auto block" role="img" aria-label="Saferoad AI edge dispatch compact architecture">
          <ArrowDefs uid={uid} />
          <path d="M 96 78 L 114 78" fill="none" stroke="var(--bp-edge)" strokeWidth="1.3" markerEnd={`url(#arr-${uid})`} />
          <path d="M 206 78 L 222 78 L 222 40 L 238 40" fill="none" stroke="var(--bp-edge)" strokeWidth="1.3" />
          <path d="M 206 78 L 222 78 L 222 116 L 238 116" fill="none" stroke="var(--bp-edge)" strokeWidth="1.3" />
          <path d="M 314 40 L 328 40 L 328 78" fill="none" stroke="var(--bp-edge-active)" strokeWidth="1.3" />
          <path d="M 314 116 L 328 116 L 328 78 L 334 78" fill="none" stroke="var(--bp-edge-active)" strokeWidth="1.3" />

          <rect x="8" y="52" width="88" height="52" rx="8" fill="var(--bp-surface)" stroke="var(--bp-hairline-strong)" />
          <text x="18" y="74" fontFamily={MONO} fontSize="11.5" fontWeight="600" fill="var(--bp-ink)">OpenCV</text>
          <text x="18" y="91" fontFamily={SANS} fontSize="11" fill="var(--bp-ink-muted)">CCTV</text>

          <rect x="116" y="52" width="90" height="52" rx="8" fill="var(--bp-surface-muted)" stroke="var(--bp-hairline-strong)" />
          <text x="125" y="74" fontFamily={MONO} fontSize="11.5" fontWeight="600" fill="var(--bp-ink)">YOLOv8</text>
          <text x="125" y="91" fontFamily={MONO} fontSize="11" fill="var(--bp-primary)">8.5 ms</text>

          <rect x="238" y="18" width="76" height="44" rx="7" fill="var(--bp-surface)" stroke="var(--bp-hairline-strong)" />
          <text x="247" y="38" fontFamily={MONO} fontSize="11" fontWeight="600" fill="var(--bp-ink)">OLA Map</text>
          <text x="247" y="53" fontFamily={SANS} fontSize="10.5" fill="var(--bp-ink-muted)">ER route</text>

          <rect x="238" y="94" width="76" height="44" rx="7" fill="var(--bp-surface)" stroke="var(--bp-hairline-strong)" />
          <text x="247" y="114" fontFamily={MONO} fontSize="11" fontWeight="600" fill="var(--bp-ink)">MJPEG</text>
          <text x="247" y="129" fontFamily={SANS} fontSize="10.5" fill="var(--bp-ink-muted)">Stream</text>

          <rect x="334" y="50" width="58" height="56" rx="8" fill="var(--bp-primary)" />
          <text x="363" y="74" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="600" fill="var(--bp-on-primary)">ER</text>
          <text x="363" y="91" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fill="var(--bp-on-primary)" opacity="0.9">Alert</text>
        </svg>
      );

    case 'sam-ai':
      return (
        <svg viewBox="0 0 400 156" className="w-full h-auto block" role="img" aria-label="SAM AI bidirectional voice shopping compact architecture">
          <ArrowDefs uid={uid} />
          <path d="M 94 58 L 108 58" fill="none" stroke="var(--bp-edge)" strokeWidth="1.3" markerEnd={`url(#arr-${uid})`} />
          <path d="M 196 58 L 210 58" fill="none" stroke="var(--bp-edge)" strokeWidth="1.3" markerEnd={`url(#arr-${uid})`} />
          <path d="M 298 58 L 312 58" fill="none" stroke="var(--bp-edge-active)" strokeWidth="1.4" markerEnd={`url(#arr-active-${uid})`} />
          <path d="M 353 86 L 353 128 L 51 128 L 51 88" fill="none" stroke="var(--bp-edge)" strokeWidth="1.3" strokeDasharray="4 3" markerEnd={`url(#arr-${uid})`} />

          <rect x="8" y="30" width="86" height="56" rx="8" fill="var(--bp-surface)" stroke="var(--bp-hairline-strong)" />
          <text x="18" y="54" fontFamily={MONO} fontSize="11.5" fontWeight="600" fill="var(--bp-ink)">STT</text>
          <text x="18" y="72" fontFamily={SANS} fontSize="11" fill="var(--bp-ink-muted)">Live voice</text>

          <rect x="110" y="30" width="86" height="56" rx="8" fill="var(--bp-surface)" stroke="var(--bp-hairline-strong)" />
          <text x="120" y="54" fontFamily={MONO} fontSize="11.5" fontWeight="600" fill="var(--bp-ink)">LLM</text>
          <text x="120" y="72" fontFamily={SANS} fontSize="11" fill="var(--bp-ink-muted)">Intent/slot</text>

          <rect x="212" y="30" width="86" height="56" rx="8" fill="var(--bp-surface-muted)" stroke="var(--bp-hairline-strong)" />
          <text x="222" y="54" fontFamily={MONO} fontSize="11.5" fontWeight="600" fill="var(--bp-ink)">Fuzzy</text>
          <text x="222" y="72" fontFamily={SANS} fontSize="11" fill="var(--bp-ink-muted)">SKU match</text>

          <rect x="314" y="30" width="78" height="56" rx="8" fill="var(--bp-primary)" />
          <text x="324" y="54" fontFamily={MONO} fontSize="11.5" fontWeight="600" fill="var(--bp-on-primary)">TTS</text>
          <text x="324" y="72" fontFamily={SANS} fontSize="11" fill="var(--bp-on-primary)" opacity="0.9">Spoken</text>

          <rect x="130" y="116" width="144" height="22" rx="4" fill="var(--bp-bg)" stroke="var(--bp-hairline)" />
          <text x="202" y="131" textAnchor="middle" fontFamily={MONO} fontSize="11" fill="var(--bp-primary)">1-turn voice loop</text>
        </svg>
      );

    case 'cadence':
      return (
        <svg viewBox="0 0 400 156" className="w-full h-auto block" role="img" aria-label="Cadence 3-layer isolated desktop compact architecture">
          <ArrowDefs uid={uid} />
          <path d="M 118 56 L 136 56" fill="none" stroke="var(--bp-edge-active)" strokeWidth="1.4" markerEnd={`url(#arr-active-${uid})`} />
          <path d="M 260 56 L 278 56" fill="none" stroke="var(--bp-edge-active)" strokeWidth="1.4" markerEnd={`url(#arr-active-${uid})`} />

          <rect x="8" y="18" width="110" height="76" rx="9" fill="var(--bp-surface)" stroke="var(--bp-hairline-strong)" />
          <text x="18" y="42" fontFamily={MONO} fontSize="11.5" fontWeight="600" fill="var(--bp-ink)">cadence/ui</text>
          <text x="18" y="60" fontFamily={SANS} fontSize="11" fill="var(--bp-ink-muted)">GTK4 + Adw</text>
          <text x="18" y="77" fontFamily={MONO} fontSize="10.5" fill="var(--bp-primary)">Wayland</text>

          <rect x="138" y="18" width="122" height="76" rx="9" fill="var(--bp-zone-bg)" stroke="var(--bp-primary)" strokeDasharray="4 3" strokeWidth="1.35" />
          <text x="148" y="42" fontFamily={MONO} fontSize="11.5" fontWeight="600" fill="var(--bp-primary)">core (0 GTK)</text>
          <text x="148" y="60" fontFamily={SANS} fontSize="11" fill="var(--bp-ink-muted)">StreamResolver</text>
          <text x="148" y="77" fontFamily={MONO} fontSize="10.5" fill="var(--bp-ink-muted)">2-trk prefetch</text>

          <rect x="280" y="18" width="112" height="76" rx="9" fill="var(--bp-primary)" />
          <text x="290" y="42" fontFamily={MONO} fontSize="11.5" fontWeight="600" fill="var(--bp-on-primary)">playbin3</text>
          <text x="290" y="60" fontFamily={SANS} fontSize="11" fill="var(--bp-on-primary)" opacity="0.9">Gapless audio</text>
          <text x="290" y="77" fontFamily={MONO} fontSize="10.5" fill="var(--bp-on-primary)" opacity="0.85">+ MPRIS2</text>

          <rect x="8" y="110" width="384" height="32" rx="7" fill="var(--bp-surface-muted)" stroke="var(--bp-hairline)" />
          <text x="200" y="130" textAnchor="middle" fontFamily={MONO} fontSize="11" fill="var(--bp-ink-muted)">
            libsecret Keyring · 0700 XDG · Flatpak &amp; AppImage
          </text>
        </svg>
      );

    case 'tokengoblin':
    default:
      return (
        <svg viewBox="0 0 400 156" className="w-full h-auto block" role="img" aria-label="TokenGoblin local loopback compact architecture">
          <ArrowDefs uid={uid} />
          <rect x="128" y="10" width="136" height="136" rx="10" fill="var(--bp-zone-bg)" stroke="var(--bp-primary)" strokeDasharray="4 3" strokeWidth="1.25" />
          <text x="196" y="27" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fill="var(--bp-primary)">127.0.0.1 ONLY</text>

          <path d="M 108 46 L 136 62" fill="none" stroke="var(--bp-edge)" strokeWidth="1.3" />
          <path d="M 108 112 L 136 82" fill="none" stroke="var(--bp-edge)" strokeWidth="1.3" />
          <path d="M 254 62 L 284 46" fill="none" stroke="var(--bp-edge-active)" strokeWidth="1.4" />
          <path d="M 254 82 L 284 112" fill="none" stroke="var(--bp-edge)" strokeWidth="1.3" />

          <rect x="8" y="22" width="100" height="46" rx="7" fill="var(--bp-surface)" stroke="var(--bp-hairline-strong)" />
          <text x="18" y="42" fontFamily={MONO} fontSize="11" fontWeight="600" fill="var(--bp-ink)">Watchers</text>
          <text x="18" y="58" fontFamily={SANS} fontSize="10.5" fill="var(--bp-ink-muted)">JSONL / DB</text>

          <rect x="8" y="88" width="100" height="46" rx="7" fill="var(--bp-surface)" stroke="var(--bp-hairline-strong)" />
          <text x="18" y="108" fontFamily={MONO} fontSize="11" fontWeight="600" fill="var(--bp-ink)">OTLP</text>
          <text x="18" y="124" fontFamily={SANS} fontSize="10.5" fill="var(--bp-ink-muted)">5h probes</text>

          <rect x="138" y="38" width="116" height="48" rx="7" fill="var(--bp-surface)" stroke="var(--bp-hairline-strong)" />
          <text x="148" y="58" fontFamily={MONO} fontSize="11" fontWeight="600" fill="var(--bp-ink)">tokengoblind</text>
          <text x="148" y="74" fontFamily={SANS} fontSize="10.5" fill="var(--bp-ink-muted)">Python stdlib</text>

          <rect x="138" y="96" width="116" height="38" rx="7" fill="var(--bp-surface-muted)" stroke="var(--bp-hairline)" />
          <text x="148" y="114" fontFamily={MONO} fontSize="11" fontWeight="600" fill="var(--bp-ink)">SQLite WAL</text>
          <text x="148" y="128" fontFamily={SANS} fontSize="10" fill="var(--bp-ink-muted)">Counts only</text>

          <rect x="284" y="22" width="108" height="46" rx="7" fill="var(--bp-primary)" />
          <text x="294" y="42" fontFamily={MONO} fontSize="11" fontWeight="600" fill="var(--bp-on-primary)">GNOME Bar</text>
          <text x="294" y="58" fontFamily={SANS} fontSize="10.5" fill="var(--bp-on-primary)" opacity="0.9">Top panel</text>

          <rect x="284" y="88" width="108" height="46" rx="7" fill="var(--bp-surface)" stroke="var(--bp-hairline-strong)" />
          <text x="294" y="108" fontFamily={MONO} fontSize="11" fontWeight="600" fill="var(--bp-ink)">Web UI</text>
          <text x="294" y="124" fontFamily={SANS} fontSize="10.5" fill="var(--bp-ink-muted)">Heatmap</text>
        </svg>
      );
  }
}

function renderDetailSvg(slug, props) {
  switch (slug) {
    case 'idoc':
      return <DetailIdoc {...props} />;
    case 'haritax':
      return <DetailHaritax {...props} />;
    case 'betrayalnet':
      return <DetailBetrayalnet {...props} />;
    case 'saferoad-ai':
      return <DetailSaferoad {...props} />;
    case 'sam-ai':
      return <DetailSamAi {...props} />;
    case 'cadence':
      return <DetailCadence {...props} />;
    case 'tokengoblin':
    default:
      return <DetailTokengoblin {...props} />;
  }
}

export default function ArchitectureBlueprint({ slug, variant = 'detail' }) {
  const uid = useId().replace(/:/g, '');
  const modalUid = `${uid}-modal`;
  const [activeNode, setActiveNode] = useState(null);
  const dialogRef = useRef(null);

  const meta = BLUEPRINT_META[slug] || BLUEPRINT_META.idoc;

  if (variant === 'compact') {
    return (
      <div className="blueprint-canvas rounded-lg border border-on-surface/[0.12] dark:border-dark-on-surface/[0.14] p-gutter-md flex flex-col gap-gutter-sm">
        <div className="flex items-center justify-between gap-gutter-xs text-label-sm font-mono">
          <span className="text-on-surface-variant dark:text-dark-on-surface-variant truncate">
            {meta.compactLabel}
          </span>
          <span className="text-primary dark:text-dark-primary shrink-0 tabular-nums">
            {meta.compactMetric}
          </span>
        </div>
        <CompactSvg slug={slug} uid={uid} />
      </div>
    );
  }

  const activeHint = activeNode && meta.hints[activeNode] ? meta.hints[activeNode] : meta.defaultHint;

  const openExpanded = () => {
    if (dialogRef.current && typeof dialogRef.current.showModal === 'function') {
      dialogRef.current.showModal();
    }
  };

  const closeExpanded = () => {
    if (dialogRef.current && dialogRef.current.open) {
      dialogRef.current.close();
    }
  };

  return (
    <section
      aria-label="System architecture blueprint"
      className="blueprint-canvas rounded-card sm:rounded-panel border border-on-surface/[0.12] dark:border-dark-on-surface/[0.14] p-gutter-md sm:p-gutter-lg flex flex-col gap-gutter-md"
    >
      {/* Top Blueprint Header */}
      <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
        <span className="font-mono text-label-sm text-on-surface-variant dark:text-dark-on-surface-variant tracking-wide">
          {meta.fig}
        </span>
        <div className="flex items-center gap-gutter-sm">
          <span className="font-mono text-label-sm tabular-nums text-primary dark:text-dark-primary">
            {meta.metric}
          </span>
          <button
            type="button"
            onClick={openExpanded}
            aria-label="Expand architecture blueprint"
            className="hidden sm:inline-flex items-center justify-center w-8 h-8 rounded-full bg-surface-container/80 dark:bg-dark-surface-container/80 text-on-surface-variant dark:text-dark-on-surface-variant hover:text-primary dark:hover:text-dark-primary hover:bg-primary-container/50 dark:hover:bg-dark-primary-container/50 transition-colors duration-state-change ease-state-change cursor-pointer"
            title="Expand blueprint"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="15 3 21 3 21 9" />
              <polyline points="9 21 3 21 3 15" />
              <line x1="21" y1="3" x2="14" y2="10" />
              <line x1="3" y1="21" x2="10" y2="14" />
            </svg>
          </button>
        </div>
      </div>

      {/* Main Responsive SVG Blueprint */}
      <div className="w-full overflow-x-auto pb-1">
        {renderDetailSvg(slug, { uid, active: activeNode, setActive: setActiveNode })}
      </div>

      {/* Interactive Technical Caption Strip */}
      <div className="pt-gutter-sm border-t border-on-surface/[0.10] dark:border-dark-on-surface/[0.12] flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-xs text-body-md">
        <p className="text-label-sm sm:text-body-md text-on-surface-variant dark:text-dark-on-surface-variant m-0 text-pretty min-h-[20px]">
          {activeHint}
        </p>
        <span className="font-mono text-label-sm text-on-surface-variant/80 dark:text-dark-on-surface-variant/80 shrink-0">
          {meta.stack}
        </span>
      </div>

      {/* Native Lightbox Dialog for Full-Scale Inspection */}
      <dialog
        ref={dialogRef}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeExpanded();
        }}
        className="blueprint-dialog w-[min(960px,94vw)] max-w-none rounded-panel border border-on-surface/[0.14] dark:border-dark-on-surface/[0.16] p-0 bg-surface-container-lowest dark:bg-dark-surface-container-lowest text-on-surface dark:text-dark-on-surface shadow-2xl"
      >
        <div className="blueprint-canvas p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-md">
            <div className="flex flex-col gap-0.5">
              <span className="font-mono text-label-sm text-on-surface-variant dark:text-dark-on-surface-variant">
                {meta.fig}
              </span>
              <span className="font-mono text-mono-metric text-primary dark:text-dark-primary">
                {meta.metric}
              </span>
            </div>
            <button
              type="button"
              onClick={closeExpanded}
              aria-label="Close expanded blueprint"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container dark:bg-dark-surface-container text-on-surface dark:text-dark-on-surface hover:bg-secondary-container dark:hover:bg-dark-secondary-container transition-colors cursor-pointer"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
          <div className="w-full overflow-x-auto">
            {renderDetailSvg(slug, { uid: modalUid, active: activeNode, setActive: setActiveNode })}
          </div>
          <p className="pt-gutter-sm border-t border-on-surface/[0.10] dark:border-dark-on-surface/[0.12] text-body-md text-on-surface-variant dark:text-dark-on-surface-variant m-0">
            {activeHint}
          </p>
        </div>
      </dialog>
    </section>
  );
}
