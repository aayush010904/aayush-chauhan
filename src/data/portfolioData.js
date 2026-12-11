export const profile = {
  name: 'Aayush Chauhan',
  role: 'Undergraduate Engineer, AI/ML and Backend',
  greeting: 'Hello, I am',
  location: 'Delhi, India',
  summary:
    'I love making machines do the job for me.',
  bio: `I am an engineer who has always been fond of machines. Growing up around computers and electronics gadgets made me fascinated about how machines, in this case, computers work. And here I am, diving into the sea of codes and circuits, finding my way towards the end of the iceberg. Hit me up to join me in!`,
  education: [
    {
      institution: 'Faculty of Technology, University of Delhi',
      degree: 'B.Tech in Electronics and Communication Engineering',
      duration: '2023 - 2027',
      highlights: 'Minor in AI/ML, 8.10/10 CGPA. Coursework in Deep Learning, Signal & Image Processing, and Data Analytics.',
    },
  ],
  experience: [
    {
      company: 'International Space Games (ISG) 2026, Team India',
      mark: 'ISG',
      logo: '/img/isg.svg',
      role: 'Crew Member, Indian Team',
      location: 'Moscow, Russia',
      duration: 'Oct-Nov 2026',
      startDate: '2026-10-01',
      impact: 'Represented India and the University of Delhi in a multinational simulated Mars mission, working on engineering problems for an off-world habitat.',
      highlights: [
        'Worked with multinational teams on engineering problems for sustaining a simulated Mars settlement.',
        'Operated mission communication systems, ran engineering model experiments, analyzed results, and wrote technical reports for mission research.',
      ],
      gallery: [
        { src: '/img/ISG1.jpeg', alt: 'Team India crew members at the International Space Games' },
        { src: '/img/ISG2.jpeg', alt: 'Team India members with certificates at the International Space Games 2026' },
        { src: '/img/ISG3.jpeg', alt: 'Team India crew members at the Mars simulation site' },
      ],
    },
    {
      company: 'Warship Design Bureau (WDB), Indian Navy',
      mark: 'WDB',
      logo: '/img/navy.png',
      role: 'Summer Intern',
      location: 'Delhi, India',
      duration: 'Summer 2026',
      startDate: '2026-05-01',
      impact: 'Built an automated electromagnetic simulation and RCS prediction workflow that cut signature prediction time in half and shortened experiment runs from days to hours.',
      highlights: [
        'Built an automated electromagnetic simulation pipeline with Python, NumPy, and CadQuery over 3D geometries to generate synthetic training data without manual extraction.',
        'Trained Radar Cross Section (RCS) prediction models in PyTorch, cutting prediction time by 50% and bringing experiment runs down from days to hours.',
        "Plotted convergence across multi-architecture training logs with Matplotlib and Pandas to help senior researchers pick the final model.",
      ],
    },
    {
      company: 'Vectura Fertin Pharma',
      mark: 'VF',
      logo: '/img/vectura.jpg',
      role: 'Sales & Marketing Executive',
      location: 'India',
      duration: 'Summer 2024',
      startDate: '2024-06-01',
      impact: 'Raised market penetration by 15% and customer engagement by 30% by analyzing user feedback and shaping outreach for the "Tobacco-Free India" campaign.',
    },
  ],
  skills: [
    'Machine Learning',
    'Deep Learning',
    'Natural Language Processing',
    'Computer Vision',
    'Python',
    'PyTorch',
    'TensorFlow',
  ],
  skillCategories: {
    'Languages': [
      { name: 'Python', value: 92 },
      { name: 'C++', value: 65 },
      { name: 'SQL', value: 72 },
      { name: 'HTML/CSS', value: 80 },
      { name: 'LaTeX', value: 70 },
    ],
    'ML / DL': [
      { name: 'PyTorch', value: 88 },
      { name: 'TensorFlow', value: 80 },
      { name: 'Scikit-learn', value: 85 },
      { name: 'OpenCV', value: 78 },
      { name: 'HF Transformers', value: 82 },
    ],
    'Data Science': [
      { name: 'Pandas', value: 88 },
      { name: 'NumPy', value: 90 },
      { name: 'Matplotlib', value: 85 },
      { name: 'Seaborn', value: 78 },
    ],
    'Tools': [
      { name: 'Git', value: 82 },
      { name: 'Docker', value: 70 },
      { name: 'Flask', value: 72 },
      { name: 'FastAPI', value: 78 },
      { name: 'Streamlit', value: 75 },
      { name: 'Google Cloud', value: 65 },
    ],
  },
  timeline: [
    { year: '2023', title: 'Started at University of Delhi', description: 'Began B.Tech in Electronics and Communication Engineering, building foundations in circuits and software.' },
    { year: '2024', title: 'ML foundations and hackathons', description: 'Completed the Stanford ML Specialization, interned at Vectura Fertin Pharma, and won D3 Hackathon and HackLLM.' },
    { year: '2025', title: 'Published research and deep learning', description: 'Published IEEE ML research, built deep learning systems, and received the NITORI Scholarship.' },
    { year: '2026', title: 'Indian Navy internship and Moscow', description: 'Built electromagnetic signature prediction models at the Warship Design Bureau, then joined Team India at the International Space Games in Moscow.' },
  ],
  proficiency: [
    { name: 'Machine Learning', value: 88 },
    { name: 'Deep Learning', value: 85 },
    { name: 'Computer Vision', value: 80 },
    { name: 'NLP', value: 82 },
    { name: 'Data Analytics', value: 86 },
    { name: 'Backend Development', value: 72 },
  ],
  stats: [
    { label: 'Projects Built', value: '5' },
    { label: 'Hackathons Won', value: '2' },
    { label: 'CGPA', value: '8.10' },
  ],
  contact: {
    email: 'aayushchauhan019@gmail.com',
    phone: '+91 99581 06338',
    linkedin: 'https://www.linkedin.com/in/aayushchauhan019',
    github: 'https://github.com/aayush010904',
    resumeUrl: '/docs/resume-aayush.pdf',
  },
};

export const projects = [
  {
    id: 'prj-1',
    slug: 'betrayalnet',
    title: 'BetrayalNet',
    subtitle: 'Deception Detection in Diplomacy',
    year: 2025,
    featured: true,
    tech: ['PyTorch', 'Transformers', 'NLP', 'Game Theory'],
    cover: '/img/covers/betrayalnet.jpg',
    overview:
      'A hybrid neural model that spots lies in Diplomacy game dialogue by combining intent embeddings, board power balance, and message context.',
    problem:
      'Spotting deception in plain text is hard, especially in strategy games where players deliberately write convincing bluffs to gain ground.',
    solution:
      'Combined a fine-tuned BERT encoder with board power features and a game-theoretic intent classifier, trained on the DIPLOMACY dataset using multi-task learning.',
    impact:
      'Reached 0.5847 Macro F1 on the DIPLOMACY benchmark with sub-second inference.',
    achievements: [
      '0.5847 Macro F1 on the DIPLOMACY benchmark',
      'Sub-second inference for live message scoring',
      'Multi-task training with joint intent and deception heads',
    ],
    links: {
      github: 'https://github.com/aayush010904/BetrayalNet',
    },
    gallery: [],
  },
  {
    id: 'prj-2',
    slug: 'sam-ai',
    title: 'SAM AI',
    subtitle: 'Voice Shopping Assistant',
    year: 2025,
    featured: true,
    tech: ['Python', 'FastAPI', 'LLM', 'NLP', 'TTS/STT', 'Fuzzy Matching'],
    cover: '/img/covers/sam-ai.jpg',
    overview:
      'A voice shopping assistant with live speech input, natural language product search, and spoken recommendations.',
    problem:
      'Browsing large online catalogs takes too many filters and clicks, so shoppers often give up before finding the right product.',
    solution:
      'Built a FastAPI backend with LLM intent parsing, fuzzy product matching, and live speech-to-text and text-to-speech for hands-free catalog search.',
    impact:
      'Lets shoppers ask for items out loud and get matched product picks back in a single conversation.',
    achievements: [
      'Hands-free voice search with live TTS and STT',
      'LLM intent classification and slot filling',
      'Fuzzy matching for typo-tolerant catalog lookup',
    ],
    links: {
      github: 'https://github.com/codeitnav/Optium',
    },
    gallery: [],
  },
  {
    id: 'prj-3',
    slug: 'haritax',
    title: 'HaritaX',
    subtitle: 'Plant Disease Classifier',
    year: 2025,
    featured: true,
    tech: ['PyTorch', 'TensorFlow', 'CNN', 'Vision Transformer'],
    cover: '/img/covers/haritax.jpg',
    overview:
      'A CNN and Vision Transformer ensemble that identifies plant diseases from leaf photos.',
    problem:
      'Farmers rarely have quick access to plant pathologists. Catching leaf diseases early prevents crop loss, while checking plants manually is slow and error prone.',
    solution:
      'Trained an ensemble of VGG16, ResNet50, ViT, and Swin Transformer on the PlantVillage dataset with data augmentation and weighted voting.',
    impact:
      'Reached 99.76% classification accuracy on PlantVillage with an inference pipeline built for field use.',
    achievements: [
      '99.76% accuracy on the PlantVillage dataset',
      'Weighted ensemble of VGG16, ResNet50, ViT, and Swin',
      'Lightweight inference pipeline ready for edge devices',
    ],
    links: {
      github: 'https://github.com/aayush010904/HaritaX',
    },
    gallery: [],
  },
  {
    id: 'prj-4',
    slug: 'saferoad-ai',
    title: 'Saferoad AI',
    subtitle: 'Live Road Accident Detection',
    year: 2024,
    featured: true,
    tech: ['YOLOv8', 'OpenCV', 'Computer Vision', 'OLA Maps API'],
    cover: '/img/covers/saferoad-ai.jpg',
    overview:
      'A live crash detection pipeline that watches CCTV feeds with YOLOv8 and sends location-tagged alerts through the OLA Maps API.',
    problem:
      'Accidents on quieter stretches of road often go unnoticed for several minutes, delaying emergency responders when response time matters most.',
    solution:
      'Built a video analysis pipeline using YOLOv8 to flag crash frames from CCTV streams and trigger location alerts through the OLA Maps API.',
    impact:
      'Flags crashes in under a second on live CCTV footage so emergency teams receive exact coordinates right away.',
    achievements: [
      'Sub-second crash detection on live CCTV streams',
      'Automated location alerts via the OLA Maps API',
      'Tuned YOLOv8 inference for low-latency video feeds',
    ],
    links: {
      github: 'https://github.com/aayush010904/SaferoadAI',
    },
    gallery: [],
  },
  {
    id: 'prj-5',
    slug: 'idoc',
    title: 'iDoc',
    subtitle: 'Document Q&A System',
    year: 2025,
    featured: true,
    tech: ['FastAPI', 'Groq', 'Llama 3', 'Pinecone', 'SentenceTransformers'],
    cover: '/img/covers/idoc.jpg',
    overview:
      'A document Q&A backend that reads PDF, Word, and email files, retrieves relevant passages by semantic search, and answers questions from the source text.',
    problem:
      'Pulling specific answers out of long insurance, legal, HR, and compliance files is slow when records sit across different document formats.',
    solution:
      'Built an async FastAPI pipeline for downloading files, extracting text by format, chunking, and indexing 384-dimensional embeddings in Pinecone. Groq-hosted Llama 3 answers questions from retrieved passages behind bearer-token auth.',
    impact:
      'Handles PDF, DOC/DOCX, and EML/MSG files through one authenticated API with concurrent question processing.',
    achievements: [
      'Format-specific extraction for PDF, Word, and email files',
      'Semantic search using 384-dim SentenceTransformers and Pinecone',
      'Async FastAPI endpoint with concurrent Q&A and token auth',
    ],
    links: {
      github: 'https://github.com/aayush010904/rag-document-qa',
    },
    gallery: [],
  },
];

export const research = [
  {
    id: 'res-1',
    slug: 'spotify-hits-prediction',
    title: 'Cracking the Code of Spotify Hits',
    year: 2025,
    featured: true,
    domain: ['AI', 'ML', 'Data Science'],
    cover: '/img/covers/spotify-hits.jpg',
    abstract:
      'Analyzed over 40,000 Spotify tracks using PCA audio features and ensemble classifiers to predict whether a song will chart.',
    methodology:
      'Pulled audio features from the Spotify API, reduced dimensions with PCA, and compared Random Forest, Gradient Boosting, and SVM classifiers.',
    results:
      'Random Forest reached 83.17% accuracy and surfaced the audio feature combinations most closely tied to hit tracks.',
    publication: 'IEEE Xplore, SMART Conference, 2025',
    links: {
      paper: 'https://doi.org/10.1109/SMART66937.2025.11389732',
      code: 'https://github.com/aayush010904/spotify_hits_predictor',
    },
  },
  {
    id: 'res-2',
    slug: 'deep-learning-malware-analysis',
    title: 'Deep Learning for Malware Analysis and Classification',
    year: 2026,
    featured: true,
    domain: ['AI', 'Deep Learning', 'Cybersecurity'],
    cover: '/img/covers/malware-dl.jpg',
    abstract:
      'A book chapter covering deep learning approaches for malware detection and classification across CNN, RNN, and hybrid models.',
    methodology:
      'Reviewed and compared deep learning architectures for static and dynamic malware analysis, including features from PE headers, API call sequences, and opcode graphs.',
    results:
      'Organized deep learning malware classifiers into a practical taxonomy and mapped open gaps in adversarial defense.',
    publication: 'Book Chapter, Cybersecurity of Information Systems, 2026',
    links: {
      paper: 'https://doi.org/10.1515/9783112212158-005',
    },
  },
];

export const tracks = [
  {
    id: 'trk-1',
    title: 'Latest Single',
    description: 'My newest release — give it a spin.',
    spotifyUri: 'https://open.spotify.com/embed/track/41pIXZxFAghGAwunrizgky?utm_source=generator&theme=0',
    type: 'track',
  },
  {
    id: 'trk-2',
    title: 'Latest EP',
    description: 'My latest album / EP — a full body of work.',
    spotifyUri: 'https://open.spotify.com/embed/album/5Tj54ncAzhxNDgMy43J7zU?utm_source=generator&theme=0',
    type: 'album',
  },
];

export const artistProfile = {
  name: 'Aayush Chauhan',
  spotifyUri: 'https://open.spotify.com/embed/artist/3TSz0LrqCB4Ly60OdtRslG?utm_source=generator&theme=0',
  profileUrl: 'https://open.spotify.com/artist/3TSz0LrqCB4Ly60OdtRslG',
};

export const topSuggestions = [
  { label: 'All', to: '/home' },
  { label: 'Projects', to: '/projects' },
  { label: 'Experience', to: '/experience' },
  { label: 'Research', to: '/research' },
  { label: 'Contact', to: '/contact' },
  { label: 'Something More', to: '/other-side', accent: true },
];

/** Returns 4 random pinned items from all projects + research (shuffled per call). */
export function getPinnedLibrary() {
  const allItems = [
    ...projects.map((p) => ({
      id: `pin-prj-${p.id}`,
      title: p.title,
      subtitle: `Project · ${p.tech.slice(0, 2).join(' / ')}`,
      to: `/projects/${p.slug}`,
      cover: p.cover,
    })),
    ...research.map((r) => ({
      id: `pin-res-${r.id}`,
      title: r.title,
      subtitle: `Research · ${r.domain.slice(0, 2).join(' / ')}`,
      to: `/research/${r.slug}`,
      cover: r.cover,
    })),
  ];

  // Fisher-Yates shuffle
  for (let i = allItems.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [allItems[i], allItems[j]] = [allItems[j], allItems[i]];
  }

  return allItems.slice(0, 4);
}
