export const profile = {
  initials: 'AC',
  name: 'Aayush Chauhan',
  domain: 'aayushchauhan.tech',
  eyebrowDesktop: "NEW DELHI, INDIA, B.TECH ECE + AI/ML MINOR (DU '27)",
  eyebrowMobile: "NEW DELHI, B.TECH ECE + AI/ML (DU '27)",
  headline:
    'Building ML models, AI backends, and software that ships and runs fast.',
  avatar: '/img/aayush_avatar.webp',
  contact: {
    email: 'aayushchauhan019@gmail.com',
    phone: '+91 99581 06338',
    phoneHref: 'tel:+919958106338',
    location: 'New Delhi, India',
    github: 'https://github.com/aayush010904',
    githubDisplay: 'github.com/aayush010904',
    linkedin: 'https://www.linkedin.com/in/aayushchauhan019',
    linkedinDisplay: 'linkedin.com/in/aayushchauhan019',
    resumeUrl: '/docs/resume-aayush.pdf',
  },
  heroMeta: {
    nowDesktop: 'Building Cadence & TokenGoblin · Open to ML / AI Engineering roles',
    nowMobile: 'Building Cadence & TokenGoblin · Open to ML / AI roles',
    trackRecordDesktop:
      "Indian Navy WDB (−50% RCS) · Team India ISG '26 · IEEE & De Gruyter · 2× Hackathon 1st",
    trackRecordMobile:
      "Indian Navy WDB · Team India ISG '26 · 2 Papers · 2× 1st Place",
  },
};

export const projectFilters = [
  { id: 'all', label: 'All (7)' },
  { id: 'genai', label: 'GenAI & RAG' },
  { id: 'cv', label: 'Computer Vision' },
  { id: 'nlp', label: 'NLP' },
  { id: 'mlops', label: 'MLOps & Backend' },
  { id: 'systems', label: 'Systems & Desktop' },
];

export const projects = [
  {
    id: 'prj-rag',
    slug: 'idoc',
    shortTitle: 'Intelligent Document Q&A',
    title: 'Intelligent Document Q&A System',
    directoryTitle: 'Intelligent Document Q&A System (RAG)',
    mobileDirectoryTitle: 'Intelligent Document Q&A System (RAG)',
    category: 'GenAI & RAG',
    directoryCategory: 'GenAI & RAG, FastAPI + Docker',
    mobileCategory: 'GenAI & RAG, MLOps',
    caseStudyBadge: 'GenAI & RAG Systems',
    tags: ['genai', 'mlops'],
    homeMetric: '<3s latency, 50+ req/s',
    homeMetricMobile: '<3s, 50+ req/s',
    homeSummary:
      'Async 4-format RAG pipeline that indexes 384-dim embeddings in Pinecone and answers queries with Groq Llama 3 behind FastAPI.',
    homeSummaryMobile:
      'Async 4-format RAG pipeline indexing 384-d embeddings in Pinecone with Groq Llama 3.',
    homeStack: 'FastAPI, LangChain, Pinecone, Docker',
    homeStackMobile: 'FastAPI, LangChain, Pinecone',
    roleTimeline: 'ML Systems Engineer, 2025',
    featuredHome: true,
    architectureFlowTitle: 'ARCHITECTURE FLOW',
    directoryFlowSteps: [
      { label: 'PDF / DOCX / EML', emphasis: 'container' },
      { label: '512-tok Chunks', emphasis: 'container' },
      { label: 'Pinecone (384-d)', emphasis: 'container' },
      { label: 'Groq Llama 3 (8B)', emphasis: 'primary' },
    ],
    mobileFlowText: 'PDF/DOCX/EML to 512-tok Chunks to Pinecone (384-d) to Groq Llama 3',
    directoryStats: [
      { value: '<3s Latency', label: 'End-to-end' },
      { value: '50+ Concurrent', label: 'FastAPI + Gunicorn' },
      { value: 'Top-3 Cosine', label: '384-d Pinecone' },
    ],
    mobileStats: [
      { value: '<3s Latency', label: 'End-to-end RAG' },
      { value: '50+ Req/s', label: 'Async FastAPI' },
    ],
    directoryBullets: [
      'Parses PDF, DOCX, EML, and MSG asynchronously with OCR fallback and 50-token overlap chunking.',
      'Runs behind bearer-token auth and Pydantic validation with deterministic temp=0 Groq Llama 3 synthesis.',
    ],
    caseStudy: {
      subtitle:
        'Async multi-format RAG backend that answers document queries in under 3 seconds at 50+ concurrent requests using Pinecone and Groq Llama 3.',
      diagramTitle: 'SYSTEM ARCHITECTURE FLOW',
      diagramTopRowCols: 3,
      diagramTopRow: [
        { title: '1. Ingestion', detail: 'PDF, DOCX, EML, MSG + OCR Fallback', emphasis: 'container' },
        { title: '2. Chunk & Embed', detail: '512 tokens (50 overlap) to 384-d vector', emphasis: 'container' },
        { title: '3. Pinecone DB', detail: 'Top-3 Cosine Similarity Retrieval', emphasis: 'container' },
      ],
      diagramBottomRowCols: 2,
      diagramBottomRow: [
        { title: '4. Groq Llama 3 (8B, temp=0)', detail: 'Deterministic Grounded Synthesis', emphasis: 'primary' },
        { title: '5. FastAPI + Gunicorn', detail: 'Bearer Auth, Pydantic, Docker', emphasis: 'surface' },
      ],
      mobileDiagramSteps: [
        { label: '1. Multi-Format Parser (PDF / DOCX / EML / MSG)', emphasis: 'container' },
        { label: '2. 512-Token Chunking (50-tok overlap)', emphasis: 'container' },
        { label: '3. Pinecone Cosine Index (384-d, Top-3)', emphasis: 'container' },
        { label: '4. Groq Llama 3 Synthesis + FastAPI', emphasis: 'primary' },
      ],
      problem:
        'Document repositories usually mix native PDFs, scanned attachments, Word files, and email threads (.eml and .msg). Synchronous parsing blocks worker threads under traffic, and naive text splitting cuts across paragraphs and pushes response times past 3 seconds.',
      methodology: [
        {
          lead: 'Multi-format async ingestion:',
          text: 'Wrote separate extractors for PDF, DOCX, EML, and MSG with OCR fallback for scanned pages, then split text into 512-token chunks with 50 tokens of overlap.',
        },
        {
          lead: 'Dense vector indexing:',
          text: 'Encoded chunks into 384-dimensional SentenceTransformer vectors and stored them in Pinecone for top-3 cosine similarity lookup.',
        },
        {
          lead: 'Containerized inference API:',
          text: 'Served Groq Llama 3 (8B, temperature 0) behind async FastAPI and Gunicorn workers with bearer-token auth and Pydantic request validation.',
        },
      ],
      benchmarks: {
        columns: ['Metric / Component', 'Specification'],
        rows: [
          { cells: ['Query Latency', '< 3.0s'], highlightCols: [1] },
          { cells: ['Concurrency', '50+ simultaneous requests'] },
          { cells: ['Embedding Dimension', '384-d SentenceTransformers'] },
          { cells: ['Chunking Strategy', '512 tokens / 50 overlap'] },
          { cells: ['Retrieval', 'Top-3 Cosine Similarity'] },
          { cells: ['Auth & Validation', 'Bearer Token + Pydantic'] },
        ],
      },
      takeaways: [
        'Using 384-d embeddings with top-3 retrieval keeps prompt context compact, which lowers time to first token under concurrent load.',
        'Locking Groq Llama 3 to temperature 0 stops citation drift on compliance and policy questions.',
      ],
      keyMetrics: [
        { value: '<3s', label: 'Query Latency', mobileLabel: 'Latency' },
        { value: '50+', label: 'Concurrent Requests', mobileLabel: 'Req / sec' },
        { value: '4 Formats', label: 'PDF, DOCX, EML, MSG + OCR', mobileLabel: 'Formats' },
      ],
      techStack: [
        'Python',
        'FastAPI',
        'LangChain',
        'Pinecone',
        'Sentence Transformers',
        'Groq Llama 3',
        'Pydantic',
        'Docker',
        'Gunicorn',
      ],
    },
    links: {
      github: 'https://github.com/aayush010904/rag-document-qa',
    },
  },
  {
    id: 'prj-haritax',
    slug: 'haritax',
    shortTitle: 'HaritaX',
    title: 'HaritaX: Hybrid CNN-Transformer Plant Disease Classifier',
    directoryTitle: 'HaritaX: Hybrid CNN-Transformer Classifier',
    mobileDirectoryTitle: 'HaritaX: Hybrid CNN-Transformer',
    category: 'Computer Vision',
    directoryCategory: 'Computer Vision, Ensemble',
    mobileCategory: 'Computer Vision',
    caseStudyBadge: 'Computer Vision, Ensemble Learning',
    tags: ['cv'],
    homeMetric: '99.76% accuracy',
    homeMetricMobile: '99.76% accuracy',
    homeSummary:
      '4-backbone CNN and Transformer ensemble combining VGG16, ResNet50, ViT-Base, and Swin Transformer across 20,638 leaf images.',
    homeSummaryMobile:
      '4-backbone CNN and Transformer ensemble across 20,638 PlantVillage leaf images.',
    homeStack: 'PyTorch, ViT, Swin, TensorFlow',
    homeStackMobile: 'PyTorch, ViT, Swin',
    roleTimeline: 'Computer Vision Researcher, 2025',
    featuredHome: true,
    architectureFlowTitle: 'ARCHITECTURE FLOW',
    directoryFlowSteps: [
      { label: '4 Backbones (VGG16, ResNet50, ViT, Swin)', emphasis: 'container' },
      { label: '4,096-d Feature Fusion', emphasis: 'container' },
      { label: '3-Layer MLP Head (15 Classes)', emphasis: 'primary' },
    ],
    mobileFlowText: '4 Backbones (VGG16, ResNet50, ViT, Swin) to 4,096-d Fusion to 3-Layer MLP',
    directoryStats: [
      { value: '99.76% Acc', label: '99.76% F1-Score' },
      { value: '-76% Error', label: 'vs Best Single' },
      { value: '20,638 Images', label: 'PlantVillage 15-cls' },
    ],
    mobileStats: [
      { value: '99.76% Acc', label: '20,638 images' },
      { value: '-76% Error', label: 'vs best single model' },
    ],
    directoryBullets: [
      'Pairs convolutional locality (VGG16, ResNet50) with global attention (ViT-Base, Swin Transformer).',
      'Cuts test error to 0.24% compared to 1.01% on ResNet50 alone using 4,096-dim feature fusion.',
    ],
    caseStudy: {
      subtitle:
        '4-backbone CNN and Vision Transformer ensemble reaching 99.76% accuracy and cutting test error by 76% across 20,638 PlantVillage images.',
      diagramTitle: 'ENSEMBLE ARCHITECTURE FLOW',
      diagramTopRowCols: 2,
      diagramTopRow: [
        { title: 'Input Image (15 Classes)', detail: '20,638 PlantVillage Leaf Samples', emphasis: 'container' },
        { title: 'Parallel Feature Extractors', detail: 'VGG16, ResNet50, ViT-Base, Swin via timm', emphasis: 'container' },
      ],
      diagramBottomRowCols: 2,
      diagramBottomRow: [
        { title: '4,096-dim Feature Fusion', detail: 'Concatenated Local + Global Embeddings', emphasis: 'container' },
        { title: '3-Layer MLP Head', detail: '99.76% Test Accuracy & F1', emphasis: 'primary' },
      ],
      mobileDiagramSteps: [
        { label: '1. PlantVillage Leaf Input (20,638 images, 15 classes)', emphasis: 'container' },
        { label: '2. Parallel Extractors (VGG16, ResNet50, ViT, Swin)', emphasis: 'container' },
        { label: '3. 4,096-dim Feature Fusion', emphasis: 'container' },
        { label: '4. 3-Layer MLP Head (99.76% F1)', emphasis: 'primary' },
      ],
      problem:
        'Single CNNs pick up local lesion textures well, while pure vision transformers capture global leaf structure but overfit more easily on mid-sized datasets. Combining both families was necessary to cut down mistakes across 15 visually similar crop diseases.',
      methodology: [
        {
          lead: 'Hybrid 4-backbone extraction:',
          text: 'Extracted features in parallel from VGG16, ResNet50, ViT-Base, and Swin Transformer using PyTorch, TensorFlow, and timm.',
        },
        {
          lead: '4,096-d vector fusion:',
          text: 'Projected and concatenated the four backbone embeddings into a single 4,096-dimensional representation.',
        },
        {
          lead: '3-layer MLP head:',
          text: 'Trained a regularized 3-layer MLP classifier on the fused vector, dropping error by 76% relative to ResNet50 alone.',
        },
      ],
      benchmarks: {
        columns: ['Model', 'Test Accuracy', 'Error Rate'],
        rows: [
          { cells: ['VGG16', '96.53%', '3.47%'] },
          { cells: ['ResNet50 (Best Single)', '98.99%', '1.01%'] },
          {
            cells: ['HaritaX 4-Backbone Ensemble', '99.76% (99.76% F1)', '0.24% (-76%)'],
            highlightCols: [1, 2],
            boldFirst: true,
          },
        ],
      },
      takeaways: [
        'Combining convolutional features with shifted-window attention fixes edge-case misclassifications on early blight lesions.',
        'Fusing embeddings before a small MLP head beat logit averaging across the four architectures.',
      ],
      keyMetrics: [
        { value: '99.76%', label: 'Test Accuracy & F1', mobileLabel: 'Acc & F1' },
        { value: '-76%', label: 'Error vs Best Single Model', mobileLabel: 'Error Drop' },
        { value: '20,638', label: 'PlantVillage Images, 15 Classes', mobileLabel: 'Images' },
      ],
      techStack: [
        'PyTorch',
        'TensorFlow',
        'ViT-Base',
        'Swin Transformer',
        'ResNet50',
        'VGG16',
        'timm',
      ],
    },
    links: {
      github: 'https://github.com/aayush010904/HaritaX',
    },
  },
  {
    id: 'prj-betrayalnet',
    slug: 'betrayalnet',
    shortTitle: 'BetrayalNet',
    title: 'BetrayalNet: Deception Detection in Diplomacy',
    directoryTitle: 'BetrayalNet: Deception Detection in Diplomacy',
    mobileDirectoryTitle: 'BetrayalNet: Deception Detection',
    category: 'NLP',
    directoryCategory: 'NLP, Game Theory',
    mobileCategory: 'NLP, Game Theory',
    caseStudyBadge: 'NLP & Game Theory',
    tags: ['nlp'],
    homeMetric: '0.5847 Macro F1',
    homeMetricMobile: '0.5847 Macro F1',
    homeSummary:
      'Dual-branch deception detector pairing frozen BERT embeddings with 7 game-theoretic features for rare betrayals in Diplomacy.',
    homeSummaryMobile:
      'Dual-branch NLP detector pairing frozen BERT with 7 game-theoretic features.',
    homeStack: 'PyTorch, BERT, Scikit-learn',
    homeStackMobile: 'PyTorch, BERT, Scikit-learn',
    roleTimeline: 'ML & NLP Engineer, 2025',
    featuredHome: true,
    architectureFlowTitle: 'ARCHITECTURE FLOW',
    directoryFlowSteps: [
      { label: 'Frozen BERT Embeddings', emphasis: 'container', noArrowAfter: true },
      { label: '+ 7 Game-Theoretic Features', emphasis: 'container' },
      { label: '10-Estimator Soft-Voting', emphasis: 'primary' },
    ],
    mobileFlowText: 'Frozen BERT + 7 Game-Theoretic Features to 10-Estimator Soft-Voting',
    directoryStats: [
      { value: '0.5847 F1', label: 'Macro F1 Score' },
      { value: '<0.01 ms', label: 'Per sample' },
      { value: '20:1 Split', label: 'Imbalance Solved' },
    ],
    mobileStats: [
      { value: '0.5847 F1', label: '20:1 imbalance' },
      { value: '<0.01 ms', label: 'Per-sample inference' },
    ],
    directoryBullets: [
      'Combines frozen BERT semantics with bait score, edge incentive, switch risk, hedging, and pronoun distancing.',
      'Beats CTRL-D (0.38) and TF-IDF with logistic regression (0.39) on 2,741 held-out Diplomacy messages.',
    ],
    caseStudy: {
      subtitle:
        'Dual-branch NLP model combining frozen BERT embeddings with 7 game-theoretic features to spot rare betrayals (<5% base rate).',
      diagramTitle: 'DUAL-BRANCH ARCHITECTURE FLOW',
      diagramTopRowCols: 2,
      diagramTopRow: [
        { title: 'Branch A: Frozen BERT', detail: 'Contextual Message Embeddings', emphasis: 'container' },
        {
          title: 'Branch B: 7 Game Features',
          detail: 'Bait Score, Edge Incentive, Switch Risk, Hedging, Pronoun Distancing',
          emphasis: 'container',
        },
      ],
      diagramBottomRowCols: 1,
      diagramBottomRow: [
        {
          title: 'Feature Fusion + 10-Estimator Soft-Voting Ensemble',
          detail: '0.5847 Macro F1 on 2,741 held-out messages at <0.01 ms/sample',
          emphasis: 'primary',
        },
      ],
      mobileDiagramSteps: [
        { label: 'Branch A: Frozen BERT Embeddings', emphasis: 'container' },
        { label: 'Branch B: 7 Game-Theoretic Features', emphasis: 'container' },
        { label: '10-Estimator Soft-Voting (0.5847 F1)', emphasis: 'primary' },
      ],
      problem:
        'In Diplomacy, deceptive messages make up less than 5% of game dialogue (a 20:1 class split). Lexical models miss board incentives, and fine-tuning a full transformer directly tends to memorize majority-class phrasing.',
      methodology: [
        {
          lead: 'Frozen BERT semantics:',
          text: 'Extracted contextual message embeddings from frozen BERT weights to avoid overfitting on the small set of positive labels.',
        },
        {
          lead: 'Game-theoretic feature engineering:',
          text: 'Built 7 domain signals covering bait score, edge incentive, switch risk, linguistic hedging, and pronoun distancing.',
        },
        {
          lead: '10-estimator soft-voting ensemble:',
          text: 'Handled the 20:1 class skew with calibrated soft voting across 10 estimators, keeping inference under 0.01 ms per sample.',
        },
      ],
      benchmarks: {
        columns: ['Model (2,741 Held-Out Messages)', 'Macro F1'],
        rows: [
          { cells: ['CTRL-D Baseline', '0.3800'] },
          { cells: ['TF-IDF + Logistic Regression', '0.3900'] },
          {
            cells: ['BetrayalNet Ensemble', '0.5847 (<0.01 ms/sample)'],
            highlightCols: [1],
            boldFirst: true,
          },
        ],
      },
      takeaways: [
        'Adding explicit strategic incentive features lifted Macro F1 by +0.19 over text-only baselines under 20:1 skew.',
        'Keeping BERT frozen keeps ensemble inference fast on CPU while preserving message context.',
      ],
      keyMetrics: [
        { value: '0.5847', label: 'Macro F1 Score', mobileLabel: 'Macro F1' },
        { value: '<0.01 ms', label: 'Inference per Sample', mobileLabel: 'Latency' },
        { value: '20:1', label: 'Class Imbalance Resolved', mobileLabel: 'Imbalance' },
      ],
      techStack: [
        'PyTorch',
        'BERT',
        'Scikit-learn',
        'NLP',
        'Feature Engineering',
        'Soft-Voting Ensemble',
      ],
    },
    links: {
      github: 'https://github.com/aayush010904/BetrayalNet',
    },
  },
  {
    id: 'prj-saferoad',
    slug: 'saferoad-ai',
    shortTitle: 'Saferoad AI',
    title: 'Saferoad AI: Real-Time Accident Detection & Emergency Dispatch',
    directoryTitle: 'Saferoad AI: Real-Time Accident Dispatch',
    mobileDirectoryTitle: 'Saferoad AI: Accident Dispatch',
    category: 'Real-Time CV',
    directoryCategory: 'Real-Time CV, MLOps',
    mobileCategory: 'Real-Time CV, MLOps',
    caseStudyBadge: 'Real-Time Computer Vision, 1st Place D3 Hackathon',
    tags: ['cv', 'mlops'],
    homeMetric: '8.5 ms/frame',
    homeMetricMobile: '8.5 ms/frame',
    homeSummary:
      '1st Place D3 Hackathon crash detection and hospital dispatch pipeline running a 6.3 MB YOLOv8 model with OLA Maps routing.',
    homeSummaryMobile:
      '1st Place D3 Hackathon crash detection and hospital dispatch using 6.3 MB YOLOv8.',
    homeStack: 'YOLOv8, OpenCV, Flask, Docker',
    homeStackMobile: 'YOLOv8, OpenCV, Flask',
    roleTimeline: 'Computer Vision & Backend Engineer, 2024',
    featuredHome: true,
    architectureFlowTitle: 'ARCHITECTURE FLOW',
    directoryFlowSteps: [
      { label: 'OpenCV Stream', emphasis: 'container' },
      { label: '6.3MB YOLOv8 (75 ep)', emphasis: 'container' },
      { label: 'OLA Maps Routing', emphasis: 'container' },
      { label: 'Hospital Alert', emphasis: 'primary' },
    ],
    mobileFlowText: 'OpenCV Stream to 6.3MB YOLOv8 to OLA Maps Routing to Hospital Alert',
    directoryStats: [
      { value: '0.791 mAP@50', label: '82.7% Precision' },
      { value: '8.5 ms/frame', label: '6.3 MB YOLOv8' },
      { value: '1st Place', label: 'D3 Hackathon' },
    ],
    mobileStats: [
      { value: '0.791 mAP@50', label: '1st Place D3' },
      { value: '8.5 ms/frame', label: '6.3 MB YOLOv8' },
    ],
    directoryBullets: [
      'Fine-tuned a 6.3 MB YOLOv8 model in PyTorch and validated it across 371 crash frames.',
      'Packaged the 4-stage dispatch flow with Flask MJPEG streaming, Docker, and Gunicorn.',
    ],
    caseStudy: {
      subtitle:
        '6.3 MB YOLOv8 detector running at 8.5 ms/frame, connected to an OLA Maps nearest-hospital dispatch service.',
      diagramTitle: 'DISPATCH PIPELINE FLOW',
      diagramTopRowCols: 2,
      diagramTopRow: [
        { title: '1. OpenCV Video Capture', detail: 'Live Traffic Stream Ingestion', emphasis: 'container' },
        { title: '2. 6.3 MB YOLOv8 (75 Epochs)', detail: '0.791 mAP@50 at 8.5 ms/frame', emphasis: 'container' },
      ],
      diagramBottomRowCols: 2,
      diagramBottomRow: [
        { title: '3. OLA Maps Routing', detail: 'Nearest-Hospital Dispatch', emphasis: 'container' },
        { title: '4. Flask MJPEG + Docker', detail: 'Automated Emergency Alerting', emphasis: 'primary' },
      ],
      mobileDiagramSteps: [
        { label: '1. OpenCV Live Traffic Stream', emphasis: 'container' },
        { label: '2. 6.3 MB YOLOv8 (0.791 mAP@50, 8.5 ms/frame)', emphasis: 'container' },
        { label: '3. OLA Maps Nearest-Hospital Routing', emphasis: 'container' },
        { label: '4. Flask MJPEG + Docker Alerting', emphasis: 'primary' },
      ],
      problem:
        'Roadside CCTV cameras run on constrained edge hardware and need fast local inference that turns a crash detection straight into hospital dispatch coordinates.',
      methodology: [
        {
          lead: 'Lightweight detection:',
          text: 'Fine-tuned a 6.3 MB YOLOv8 model in PyTorch for 75 epochs, reaching 0.791 mAP@50 and 82.7% precision at 8.5 ms per frame.',
        },
        {
          lead: '4-stage automated dispatch:',
          text: 'Wired OpenCV frame capture and image encoding directly to the OLA Maps API to compute the shortest route to the nearest hospital.',
        },
        {
          lead: 'Streaming service:',
          text: 'Served annotated video over Flask MJPEG inside a Docker container with Gunicorn.',
        },
      ],
      benchmarks: {
        columns: ['Validation Metric (371 Frames)', 'Result'],
        rows: [
          { cells: ['Model Size', '6.3 MB'] },
          { cells: ['Detection Accuracy', '0.791 mAP@50'], highlightCols: [1] },
          { cells: ['Precision', '82.7%'] },
          { cells: ['Inference Speed', '8.5 ms/frame'], highlightCols: [1] },
          { cells: ['Deployment', 'Flask MJPEG + Docker + Gunicorn'] },
        ],
      },
      takeaways: [
        'Keeping model weights at 6.3 MB leaves 115+ FPS headroom, with compute to spare for routing and alerting.',
        'Closing the loop from raw CCTV detection to hospital routing won 1st Place at D3 Hackathon.',
      ],
      keyMetrics: [
        { value: '0.791', label: 'mAP@50, 82.7% Precision', mobileLabel: 'mAP@50' },
        { value: '8.5 ms', label: 'Inference per Frame', mobileLabel: 'Latency' },
        { value: '6.3 MB', label: 'Lightweight YOLOv8 Footprint', mobileLabel: 'Size' },
      ],
      techStack: [
        'YOLOv8',
        'PyTorch',
        'OpenCV',
        'Flask',
        'OLA Maps API',
        'Docker',
        'Gunicorn',
      ],
    },
    links: {
      github: 'https://github.com/aayush010904/SaferoadAI',
    },
  },
  {
    id: 'prj-sam-ai',
    slug: 'sam-ai',
    shortTitle: 'SAM AI',
    title: 'SAM AI: Voice Shopping Assistant',
    directoryTitle: 'SAM AI: Conversational Voice Shopping Assistant',
    mobileDirectoryTitle: 'SAM AI: Voice Shopping Assistant',
    category: 'GenAI & Voice',
    directoryCategory: 'GenAI & NLP, FastAPI',
    mobileCategory: 'GenAI & NLP, Voice',
    caseStudyBadge: 'GenAI & NLP, Conversational Voice AI',
    tags: ['genai', 'nlp', 'mlops'],
    homeMetric: 'Live STT + TTS',
    homeMetricMobile: 'Live STT + TTS',
    homeSummary:
      'Voice shopping assistant combining live speech-to-text, LLM intent parsing, fuzzy catalog search, and spoken replies.',
    homeSummaryMobile:
      'Voice shopping assistant with live STT/TTS, LLM intent parsing, and fuzzy lookup.',
    homeStack: 'FastAPI, LLM, TTS/STT, Fuzzy Matching',
    homeStackMobile: 'FastAPI, LLM, TTS/STT',
    roleTimeline: 'AI & Backend Engineer, 2025',
    featuredHome: false,
    architectureFlowTitle: 'ARCHITECTURE FLOW',
    directoryFlowSteps: [
      { label: 'Live Speech Input (STT)', emphasis: 'container' },
      { label: 'LLM Intent & Slot Parsing', emphasis: 'container' },
      { label: 'Fuzzy Catalog Matching', emphasis: 'container' },
      { label: 'Spoken Response (TTS)', emphasis: 'primary' },
    ],
    mobileFlowText: 'Speech (STT) to LLM Intent Parsing to Fuzzy Catalog Match to TTS',
    directoryStats: [
      { value: 'Hands-Free', label: 'Live STT + TTS' },
      { value: 'LLM Slots', label: 'Intent Parsing' },
      { value: 'Typo-Safe', label: 'Fuzzy Matching' },
    ],
    mobileStats: [
      { value: 'Live STT/TTS', label: 'Voice Pipeline' },
      { value: 'Fuzzy Match', label: 'Catalog Lookup' },
    ],
    directoryBullets: [
      'Built a FastAPI backend for live speech-to-text, LLM intent classification, and attribute extraction.',
      'Added typo-tolerant fuzzy catalog search and spoken TTS product recommendations in a single turn.',
    ],
    caseStudy: {
      subtitle:
        'Voice shopping assistant for natural-language catalog search with live speech input, LLM intent parsing, and spoken recommendations.',
      diagramTitle: 'VOICE PIPELINE FLOW',
      diagramTopRowCols: 2,
      diagramTopRow: [
        { title: '1. Speech Capture (STT)', detail: 'Real-Time Voice Transcription', emphasis: 'container' },
        { title: '2. LLM Intent & Slots', detail: 'Category, Budget & Attribute Extraction', emphasis: 'container' },
      ],
      diagramBottomRowCols: 2,
      diagramBottomRow: [
        { title: '3. Fuzzy Catalog Engine', detail: 'Typo-Tolerant Product Ranking', emphasis: 'container' },
        { title: '4. FastAPI + TTS Output', detail: 'Spoken Recommendations Loop', emphasis: 'primary' },
      ],
      mobileDiagramSteps: [
        { label: '1. Real-Time Speech-to-Text Capture', emphasis: 'container' },
        { label: '2. LLM Intent & Slot Extraction', emphasis: 'container' },
        { label: '3. Fuzzy Catalog Lookup & Ranking', emphasis: 'container' },
        { label: '4. FastAPI Spoken Response (TTS)', emphasis: 'primary' },
      ],
      problem:
        'Filtering large retail catalogs takes too many taps and exact keywords, especially on mobile or when shopping hands-free.',
      methodology: [
        {
          lead: 'Live voice loop:',
          text: 'Connected real-time speech-to-text capture with low-latency text-to-speech playback for hands-free product discovery.',
        },
        {
          lead: 'LLM intent and slot filling:',
          text: 'Parsed spoken requests into structured attributes including category, price limit, brand, and features.',
        },
        {
          lead: 'Typo-tolerant fuzzy lookup:',
          text: 'Matched parsed slots against the product catalog with fuzzy string matching so transcription quirks still return the right items.',
        },
      ],
      benchmarks: {
        columns: ['Component', 'Implementation'],
        rows: [
          { cells: ['Interaction Mode', 'Hands-free Live STT + TTS'], highlightCols: [1] },
          { cells: ['Query Understanding', 'LLM Intent Classification & Slot Filling'] },
          { cells: ['Catalog Retrieval', 'Fuzzy Matching (Typo-Tolerant)'], highlightCols: [1] },
          { cells: ['Backend API', 'Python + FastAPI REST Service'] },
        ],
      },
      takeaways: [
        'Pairing LLM slot extraction with deterministic fuzzy lookup keeps product answers tied to real SKUs.',
        'Formatting replies for spoken brevity works far better over audio than reading full product cards aloud.',
      ],
      keyMetrics: [
        { value: 'STT+TTS', label: 'Live Bidirectional Voice', mobileLabel: 'Voice' },
        { value: '1-Turn', label: 'Conversational Product Match', mobileLabel: 'Flow' },
        { value: 'FastAPI', label: 'Async Backend Service', mobileLabel: 'API' },
      ],
      techStack: [
        'Python',
        'FastAPI',
        'LLM',
        'NLP',
        'TTS/STT',
        'Fuzzy Matching',
      ],
    },
    links: {
      github: 'https://github.com/codeitnav/Optium',
    },
  },
  {
    id: 'prj-cadence',
    slug: 'cadence',
    shortTitle: 'Cadence',
    title: 'Cadence: Native YouTube Music Client for Linux',
    directoryTitle: 'Cadence: Native GTK4 + GStreamer YouTube Music Client',
    mobileDirectoryTitle: 'Cadence: Native Linux YT Music',
    category: 'Systems & Desktop',
    directoryCategory: 'Systems & Desktop, GTK4 + GStreamer',
    mobileCategory: 'Systems & Desktop',
    caseStudyBadge: 'Systems & Desktop, GTK4 / Libadwaita',
    tags: ['systems'],
    homeMetric: '0 Electron, 16+ stars',
    homeMetricMobile: 'GTK4, 16+ stars',
    homeSummary:
      'Native Linux desktop client for YouTube Music built with GTK4, Libadwaita, and GStreamer playbin3, with gapless prefetch and MPRIS2.',
    homeSummaryMobile:
      'Native GTK4, Libadwaita, and GStreamer YouTube Music client with no Electron overhead.',
    homeStack: 'Python, GTK4, Libadwaita, GStreamer',
    homeStackMobile: 'Python, GTK4, GStreamer',
    roleTimeline: 'Creator & Maintainer, 2026',
    featuredHome: true,
    architectureFlowTitle: 'ARCHITECTURE FLOW',
    directoryFlowSteps: [
      { label: 'GTK4 / Libadwaita UI (cadence/ui)', emphasis: 'container' },
      { label: 'Pure-Python Core (ytmusicapi + SQLite)', emphasis: 'container' },
      { label: 'StreamResolver (2-Track Prefetch + TTL)', emphasis: 'container' },
      { label: 'GStreamer playbin3 + MPRIS2', emphasis: 'primary' },
    ],
    mobileFlowText: 'GTK4 UI to Pure-Python Core to 2-Track Prefetch to GStreamer playbin3',
    directoryStats: [
      { value: 'Zero Electron', label: 'Native GTK4 + Adw' },
      { value: '2-Track Prefetch', label: 'Gapless playbin3' },
      { value: '16+ Stars', label: 'GitHub, GPL-3.0' },
    ],
    mobileStats: [
      { value: 'Zero Electron', label: 'Native GTK4' },
      { value: '16+ Stars', label: 'GitHub, GPL-3.0' },
    ],
    directoryBullets: [
      'Keeps cadence/core free of GTK imports, with sub-ms cached stream lookup, request coalescing, and HTTP 403 auto-recovery.',
      'Ships as Flatpak and AppImage (x86_64 and aarch64) with MPRIS2, XDG Background Portal, libsecret keyring storage, and opt-in LRCLIB lyrics.',
    ],
    caseStudy: {
      subtitle:
        'Native Linux desktop client for YouTube Music built with GTK4, Libadwaita, and GStreamer playbin3, with zero Electron or WebKitGTK overhead.',
      diagramTitle: 'MODULAR SYSTEM ARCHITECTURE',
      diagramTopRowCols: 3,
      diagramTopRow: [
        {
          title: '1. cadence/ui',
          detail: 'GTK4 + Libadwaita, Dual OverlaySplitView, HiDPI Artwork',
          emphasis: 'container',
        },
        {
          title: '2. cadence/core',
          detail: 'Pure Python: ytmusicapi, StreamResolver, SQLite LRU Cache',
          emphasis: 'container',
        },
        {
          title: '3. Auth & Privacy',
          detail: 'libsecret Keyring, 0700/0600 XDG, Secret Log Redaction',
          emphasis: 'container',
        },
      ],
      diagramBottomRowCols: 2,
      diagramBottomRow: [
        {
          title: '4. GStreamer playbin3',
          detail: '2-Track Lookahead Prefetch, Gapless Transitions, 403 Refresh',
          emphasis: 'primary',
        },
        {
          title: '5. Desktop Integration',
          detail: 'MPRIS2 D-Bus, XDG Background Portal, Flatpak & AppImage',
          emphasis: 'surface',
        },
      ],
      mobileDiagramSteps: [
        { label: '1. GTK4 / Libadwaita Adaptive UI', emphasis: 'container' },
        { label: '2. Pure-Python Core (ytmusicapi + SQLite Cache)', emphasis: 'container' },
        { label: '3. StreamResolver (TTL Cache + Request Coalescing)', emphasis: 'container' },
        { label: '4. GStreamer playbin3 + MPRIS2 D-Bus', emphasis: 'primary' },
      ],
      problem:
        'Most Linux clients for YouTube Music wrap a web view in Electron or WebKitGTK. They consume hundreds of megabytes of RAM, clash with native Wayland themes, and skip gapless audio prefetching.',
      methodology: [
        {
          lead: 'Three-layer isolation:',
          text: 'Split pure-Python core logic (cadence/core) from GTK4/Libadwaita views (cadence/ui) and GStreamer/D-Bus playback (cadence/audio), checked by automated import-isolation tests.',
        },
        {
          lead: 'Gapless audio engine:',
          text: 'Built a GStreamer playbin3 pipeline with sub-millisecond cached stream lookup, in-flight request deduplication, 2-track lookahead prefetch, and HTTP 403 stream refresh with position restore.',
        },
        {
          lead: 'Privacy and native packaging:',
          text: 'Stored credentials in GNOME Keyring or KWallet via libsecret with 0700/0600 XDG permissions, log secret redaction, opt-in LRCLIB lyrics and ListenBrainz scrobbling, and Flatpak plus AppImage builds for x86_64 and aarch64.',
        },
      ],
      benchmarks: {
        columns: ['Subsystem', 'Specification'],
        rows: [
          { cells: ['UI Toolkit', 'GTK4 + Libadwaita (Zero Electron / WebKitGTK)'], highlightCols: [1] },
          { cells: ['Audio Engine', 'GStreamer playbin3 + 2-Track Prefetch + Gapless'] },
          { cells: ['Offline Storage', 'SQLite Metadata + Pinned Downloads + LRU Cache'] },
          { cells: ['Security & Privacy', 'libsecret Keyring, 0700/0600 XDG, Zero Telemetry'], highlightCols: [1] },
          { cells: ['Desktop Standards', 'MPRIS2 D-Bus, XDG Background Portal, Wayland & X11'] },
          { cells: ['Distribution', 'Flatpak & AppImage (x86_64 + aarch64)'] },
        ],
      },
      takeaways: [
        'Keeping GTK imports out of cadence/core lets unit, security, and stream-resolver tests run headless in CI.',
        'Pairing TTL stream caching with request coalescing and 2-track prefetch stops playback stalls when googlevideo URLs expire.',
      ],
      keyMetrics: [
        { value: '0 MB', label: 'Electron / WebKitGTK Overhead', mobileLabel: 'Electron' },
        { value: '2-Track', label: 'Gapless Lookahead Prefetch', mobileLabel: 'Prefetch' },
        { value: '16+', label: 'GitHub Stars (GPL-3.0)', mobileLabel: 'Stars', icon: 'star' },
      ],
      techStack: [
        'Python 3.11+',
        'GTK4',
        'Libadwaita',
        'GStreamer',
        'SQLite',
        'MPRIS2 / D-Bus',
        'libsecret',
        'Flatpak',
      ],
    },
    links: {
      github: 'https://github.com/aayush010904/cadence',
      website: 'https://aayush010904.github.io/cadence/',
    },
  },
  {
    id: 'prj-tokengoblin',
    slug: 'tokengoblin',
    shortTitle: 'TokenGoblin',
    title: 'TokenGoblin: Local AI Agent Token & Quota Dashboard',
    directoryTitle: 'TokenGoblin: GNOME Shell AI Token, Cost & Quota Monitor',
    mobileDirectoryTitle: 'TokenGoblin: AI Quota Monitor',
    category: 'Systems & GenAI',
    directoryCategory: 'Systems & GenAI, GNOME Shell + Python',
    mobileCategory: 'Systems & GenAI',
    caseStudyBadge: 'Systems & GenAI, GNOME Shell 45 to 51',
    tags: ['systems', 'genai', 'mlops'],
    homeMetric: '100% Local, 0 Deps',
    homeMetricMobile: '100% Local',
    homeSummary:
      'GNOME 45 to 51 top-bar token, cost, cache-savings, and 5h/weekly quota monitor for AI coding agents on a zero-dependency Python stdlib daemon.',
    homeSummaryMobile:
      'GNOME top-bar token, cost, cache, and quota monitor for AI coding agents.',
    homeStack: 'Python Stdlib, GNOME Shell, SQLite WAL, OTLP',
    homeStackMobile: 'Python, GNOME Shell, SQLite',
    roleTimeline: 'Creator & Maintainer, 2026',
    featuredHome: true,
    architectureFlowTitle: 'ARCHITECTURE FLOW',
    directoryFlowSteps: [
      { label: 'Agent Watchers (JSONL / SQLite / OTLP)', emphasis: 'container' },
      { label: 'tokengoblind (Python Stdlib + WAL)', emphasis: 'container' },
      { label: 'Loopback API (127.0.0.1:18432)', emphasis: 'container' },
      { label: 'GNOME Top Bar + Web Dashboard', emphasis: 'primary' },
    ],
    mobileFlowText: 'Agent Watchers to Python Stdlib Daemon (WAL) to 127.0.0.1 API to GNOME Top Bar',
    directoryStats: [
      { value: 'Zero Pip Deps', label: 'Python 3.10+ Stdlib' },
      { value: '127.0.0.1', label: '100% Local Loopback' },
      { value: '8+ Agents', label: 'Watchers + OTLP' },
    ],
    mobileStats: [
      { value: 'Zero Deps', label: 'Python Stdlib' },
      { value: '100% Local', label: 'GNOME 45 to 51' },
    ],
    directoryBullets: [
      'Tails local logs for Antigravity, Claude Code, Codex, Gemini CLI, VS Code, and OTLP/HTTP into SQLite WAL with live 5-hour and weekly quota probes.',
      'Renders live quota bars in the GNOME top bar (Blur My Shell compatible) plus a local web dashboard with a 12-week heatmap and cost calculator.',
    ],
    caseStudy: {
      subtitle:
        'Local GNOME Shell 45 to 51 top-bar monitor and web dashboard tracking AI coding agent token usage, prompt-cache savings, API spend, and live subscription limits.',
      diagramTitle: 'LOCAL TELEMETRY PIPELINE',
      diagramTopRowCols: 3,
      diagramTopRow: [
        {
          title: '1. Local Watchers',
          detail: 'Antigravity, Claude Code, Codex, Gemini CLI, VS Code',
          emphasis: 'container',
        },
        {
          title: '2. OTLP & Probes',
          detail: '/v1/metrics, /v1/logs, Live 5h/Weekly Limit Probes',
          emphasis: 'container',
        },
        {
          title: '3. SQLite WAL Store',
          detail: 'Deduplicated Numeric Counts Only (Zero Prompts)',
          emphasis: 'container',
        },
      ],
      diagramBottomRowCols: 2,
      diagramBottomRow: [
        {
          title: '4. GNOME Shell Extension',
          detail: 'Soup 3.0 Top-Bar Pill, Dynamic Quota Bars, Libadwaita Prefs',
          emphasis: 'primary',
        },
        {
          title: '5. Web Dashboard & CLI',
          detail: '12-Week Heatmap, Hourly Charts, Offline Cost Calculator',
          emphasis: 'surface',
        },
      ],
      mobileDiagramSteps: [
        { label: '1. File / SQLite Watchers & OTLP Receiver', emphasis: 'container' },
        { label: '2. tokengoblind Daemon (Python Stdlib + SQLite WAL)', emphasis: 'container' },
        { label: '3. Loopback HTTP API (127.0.0.1:18432)', emphasis: 'container' },
        { label: '4. GNOME Top Bar Extension & Local Dashboard', emphasis: 'primary' },
      ],
      problem:
        'Running multiple AI coding agents splits usage across separate apps, CLI logs, and rolling 5-hour or weekly subscription windows. That makes it easy to hit a rate limit or overspend on API calls without noticing.',
      methodology: [
        {
          lead: 'Zero-dependency local daemon:',
          text: 'Wrote tokengoblind on Python 3.10+ stdlib bound to 127.0.0.1:18432, tailing JSONL logs and read-only SQLite databases into a deduplicated SQLite WAL store.',
        },
        {
          lead: 'Background limit probes and OTLP:',
          text: 'Polled live subscription limit sources on a background thread so API reads stay fast, and added OpenTelemetry OTLP/HTTP endpoints (/v1/metrics, /v1/logs) plus drop-in adapters.',
        },
        {
          lead: 'GNOME Shell and web UI:',
          text: 'Built a GNOME Shell 45 to 51 extension (Soup 3.0, Libadwaita prefs, Blur My Shell compatible) alongside a vanilla JS dashboard with a 12-week heatmap, hourly charts, and an offline USD/INR/EUR cost calculator.',
        },
      ],
      benchmarks: {
        columns: ['Component', 'Specification'],
        rows: [
          { cells: ['Daemon Runtime', 'Python 3.10+ Stdlib (Zero pip dependencies)'], highlightCols: [1] },
          { cells: ['Network Binding', '127.0.0.1:18432 (Strictly Local, Zero Telemetry)'], highlightCols: [1] },
          { cells: ['Storage Engine', 'SQLite WAL (Counts, Timestamps & Model Names Only)'] },
          { cells: ['Desktop Integration', 'GNOME Shell 45 to 51 + Libadwaita Prefs + systemd'] },
          { cells: ['Ingestion Protocols', 'File/SQLite Watchers, OTLP/HTTP, Custom Plugins'] },
        ],
      },
      takeaways: [
        'Storing only numeric counts, model names, and timestamps in SQLite WAL keeps usage tracking local and avoids reading prompts, code, or API keys.',
        'Sticking to Python stdlib and vanilla JS keeps the daemon, CLI, and dashboard easy to install with no package drift.',
      ],
      keyMetrics: [
        { value: '0 Deps', label: 'Python 3.10+ Stdlib Daemon', mobileLabel: 'Deps' },
        { value: '127.0.0.1', label: '100% Local, Zero Telemetry', mobileLabel: 'Local' },
        { value: 'GNOME 45-51', label: 'Native Top-Bar & Dashboard', mobileLabel: 'GNOME' },
      ],
      techStack: [
        'Python Stdlib',
        'GNOME Shell',
        'Libadwaita',
        'SQLite WAL',
        'Soup 3.0',
        'OpenTelemetry (OTLP)',
        'systemd',
        'Vanilla JS',
      ],
    },
    links: {
      github: 'https://github.com/aayush010904/tokengoblin',
    },
  },
];

export const experienceData = [
  {
    id: 'exp-wdb',
    organization: 'Warship Design Bureau (WDB), Indian Navy',
    shortOrg: 'Warship Design Bureau, Indian Navy',
    role: 'Machine Learning Intern, Electromagnetic Signature Prediction',
    homeRoleLine: 'Machine Learning Intern, Summer 2026',
    periodBadge: 'Summer 2026, Delhi, India',
    homeSummary:
      'Built a 3-stage CadQuery 3D pipeline and trained PyTorch surrogate models that cut Radar Cross Section (RCS) prediction time by 50%.',
    homeSummaryMobile:
      'Built CadQuery 3D dataset pipelines and PyTorch RCS surrogate models cutting EM prediction time by 50%.',
    bullets: [
      'Built a 3-stage Python pipeline (CadQuery 3D modeling, simulation, NumPy) that replaced manual RCS extraction.',
      'Trained PyTorch deep learning surrogate models that cut Radar Cross Section (RCS) prediction time by 50% and brought experiment runs down from days to hours.',
      'Plotted convergence and error metrics across PyTorch architectures in Pandas and Matplotlib to help senior researchers pick the final model.',
    ],
  },
  {
    id: 'exp-isg',
    organization: 'International Space Games (ISG) 2026, Team India',
    shortOrg: 'International Space Games 2026, Team India',
    role: 'Crew Member, Simulated International Mars Expedition',
    homeRoleLine: 'Crew Member, Mars Expedition, Moscow (Oct to Nov 2026)',
    homeRoleLineMobile: 'Crew Member, Mars Expedition, Moscow',
    periodBadge: 'Oct to Nov 2026, Moscow, Russia',
    homeSummary:
      'Worked with multinational engineering teams as an Indian delegate designing simulated Mars settlement systems and analyzing mission telemetry.',
    homeSummaryMobile:
      'Worked on simulated Mars settlement engineering and mission telemetry workflows.',
    bullets: [
      'Represented the University of Delhi and India on multinational engineering teams designing and testing simulated Mars settlement systems.',
      'Operated mission communication links, ran engineering experiments, and wrote telemetry reports for mission research.',
    ],
  },
];

export const publications = [
  {
    id: 'pub-1',
    venue: 'De Gruyter Brill, 2026',
    title: 'Deep Learning for Malware Analysis and Classification',
    url: 'https://doi.org/10.1515/9783112212158-005',
  },
  {
    id: 'pub-2',
    venue: 'IEEE SMART, 2025',
    title: 'Cracking the Code of Spotify Hits',
    url: 'https://doi.org/10.1109/SMART66937.2025.11389732',
  },
];

export const leadershipHonors = [
  {
    icon: 'groups',
    title: 'IEEE Student Branch Chair',
    subtitle: 'Faculty of Technology, University of Delhi',
  },
  {
    icon: 'emoji_events',
    title: '1st Place, D3 Hackathon',
    subtitle: 'Amity University, Noida',
  },
  {
    icon: 'emoji_events',
    title: '1st Place, HackLLM',
    subtitle: 'IIIT Delhi',
  },
  {
    icon: 'workspace_premium',
    title: 'NITORI Scholarship Recipient',
    subtitle: 'University of Delhi (2024 to 2025)',
  },
];

export const education = {
  institution: 'University of Delhi, Faculty of Technology',
  degree: 'B.Tech in Electronics & Communication Engineering; Minor in AI & ML',
  badge: 'CGPA 8.10 / 10, Expected May 2027',
  coursework: 'Deep Learning, Signal & Image Processing, Data Analytics, Probability & Statistics',
};

export const certifications = [
  'Machine Learning Specialization, Stanford University',
  'Computer Vision, IBM',
];

export const skillProofs = [
  {
    id: 'wdb',
    name: 'Indian Navy WDB',
    metric: '−50% RCS time',
    note: 'Built 3-stage CadQuery 3D dataset pipeline & trained PyTorch EM surrogate models.',
    href: '#exp-wdb',
  },
  {
    id: 'haritax',
    name: 'HaritaX',
    metric: '99.76% F1',
    note: '4-backbone CNN + ViT/Swin ensemble across 20,638 PlantVillage leaf images.',
    to: '/projects/haritax',
  },
  {
    id: 'idoc',
    name: 'iDoc RAG',
    metric: '<3s · 50+ req/s',
    note: 'Async 4-format RAG pipeline with 384-d Pinecone retrieval & Groq Llama 3.',
    to: '/projects/idoc',
  },
  {
    id: 'betrayalnet',
    name: 'BetrayalNet',
    metric: '0.5847 F1',
    note: 'Frozen BERT + 7 game-theoretic features resolving 20:1 skew at <0.01 ms/sample.',
    to: '/projects/betrayalnet',
  },
  {
    id: 'saferoad',
    name: 'Saferoad AI',
    metric: '8.5 ms/frame',
    note: '1st Place D3 Hackathon: 6.3 MB YOLOv8 crash detector + OLA Maps dispatch in Docker.',
    to: '/projects/saferoad-ai',
  },
  {
    id: 'sam',
    name: 'SAM AI',
    metric: 'Live STT + TTS',
    note: 'Conversational voice shopping assistant with LLM slot extraction behind FastAPI.',
    to: '/projects/sam-ai',
  },
  {
    id: 'cadence',
    name: 'Cadence',
    metric: '0 Electron · 16+ ★',
    note: 'Native GTK4, Libadwaita & GStreamer playbin3 Linux client with 2-track prefetch.',
    to: '/projects/cadence',
  },
  {
    id: 'tokengoblin',
    name: 'TokenGoblin',
    metric: '0 Deps · Local',
    note: 'Python stdlib daemon, SQLite WAL, OTLP/HTTP & GNOME Shell 45–51 quota monitor.',
    to: '/projects/tokengoblin',
  },
  {
    id: 'pubs',
    name: 'IEEE & De Gruyter',
    metric: '2 Papers',
    note: 'Peer-reviewed ML publications on malware analysis (2026) and Spotify hits (2025).',
    href: '#publications',
  },
];

export const skillsMatrix = [
  {
    id: 'languages-systems',
    category: 'Languages & Systems',
    skills: [
      {
        name: 'Python',
        core: true,
        proofs: ['wdb', 'haritax', 'idoc', 'betrayalnet', 'saferoad', 'sam', 'cadence', 'tokengoblin', 'pubs'],
      },
      { name: 'SQL & SQLite WAL', core: true, proofs: ['cadence', 'tokengoblin'] },
      { name: 'Linux & systemd', core: true, proofs: ['cadence', 'tokengoblin', 'idoc'] },
      { name: 'C++', core: false, proofs: ['wdb'] },
      { name: 'C', core: false, proofs: ['cadence'] },
      { name: 'GTK4 & Libadwaita', core: false, proofs: ['cadence', 'tokengoblin'] },
      { name: 'GStreamer & D-Bus', core: false, proofs: ['cadence'] },
      { name: 'CadQuery (3D CAD)', core: false, proofs: ['wdb'] },
    ],
  },
  {
    id: 'ml-dl',
    category: 'ML & Deep Learning',
    skills: [
      { name: 'PyTorch', core: true, proofs: ['wdb', 'haritax', 'betrayalnet', 'saferoad', 'pubs'] },
      { name: 'YOLOv8', core: true, proofs: ['saferoad'] },
      { name: 'OpenCV', core: true, proofs: ['saferoad', 'haritax'] },
      { name: 'ViT & Swin', core: true, proofs: ['haritax'] },
      { name: 'BERT', core: true, proofs: ['betrayalnet'] },
      { name: 'Scikit-learn', core: true, proofs: ['betrayalnet', 'pubs'] },
      { name: 'TensorFlow', core: false, proofs: ['haritax', 'pubs'] },
      { name: 'CNNs & timm', core: false, proofs: ['haritax', 'pubs'] },
    ],
  },
  {
    id: 'genai-nlp',
    category: 'GenAI, RAG & Voice',
    skills: [
      { name: 'RAG Pipelines', core: true, proofs: ['idoc'] },
      { name: 'LangChain', core: true, proofs: ['idoc'] },
      { name: 'Groq Llama 3 / LLMs', core: true, proofs: ['idoc', 'sam'] },
      { name: 'Pinecone', core: true, proofs: ['idoc'] },
      { name: 'Sentence Transformers', core: false, proofs: ['idoc'] },
      { name: 'Prompt Engineering', core: false, proofs: ['idoc', 'sam'] },
      { name: 'OCR', core: false, proofs: ['idoc'] },
      { name: 'Live STT / TTS', core: false, proofs: ['sam'] },
    ],
  },
  {
    id: 'data-mlops',
    category: 'Data, Backend & MLOps',
    skills: [
      { name: 'FastAPI', core: true, proofs: ['idoc', 'sam'] },
      { name: 'Docker', core: true, proofs: ['idoc', 'saferoad'] },
      { name: 'NumPy & Pandas', core: true, proofs: ['wdb', 'haritax', 'betrayalnet', 'pubs'] },
      { name: 'Pydantic & REST', core: true, proofs: ['idoc', 'sam'] },
      { name: 'Flask & Gunicorn', core: false, proofs: ['idoc', 'saferoad'] },
      { name: 'Matplotlib', core: false, proofs: ['wdb', 'pubs'] },
      { name: 'Streamlit', core: false, proofs: ['sam'] },
      { name: 'OpenTelemetry (OTLP)', core: false, proofs: ['tokengoblin'] },
      { name: 'Git, Flatpak & GCP', core: false, proofs: ['cadence', 'idoc', 'saferoad'] },
    ],
  },
];

export const homeSkills = [
  {
    category: 'Languages',
    items: [
      { name: 'Python', core: true },
      { name: 'C++', core: false },
      { name: 'C', core: false },
      { name: 'SQL', core: false },
    ],
  },
  {
    category: 'ML & Vision',
    items: [
      { name: 'PyTorch', core: true },
      { name: 'YOLOv8', core: true },
      { name: 'OpenCV', core: true },
      { name: 'ViT & Swin', core: false },
      { name: 'BERT', core: false },
      { name: 'TensorFlow', core: false },
      { name: 'Scikit-learn', core: false },
    ],
  },
  {
    category: 'GenAI & RAG',
    items: [
      { name: 'RAG Pipelines', core: true },
      { name: 'LangChain', core: true },
      { name: 'Groq / LLMs', core: true },
      { name: 'Pinecone', core: false },
      { name: 'Sentence Transformers', core: false },
      { name: 'OCR', core: false },
    ],
  },
  {
    category: 'Backend & Systems',
    items: [
      { name: 'FastAPI', core: true },
      { name: 'Docker', core: true },
      { name: 'Linux', core: true },
      { name: 'GTK4 & GStreamer', core: false },
      { name: 'SQLite WAL', core: false },
      { name: 'Git & GCP', core: false },
    ],
  },
];
