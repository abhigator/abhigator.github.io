export const contact = {
  emails: ['abhishek.mtp@gmail.com', 'ms23114@iisermohali.ac.in'],
  github: { handle: 'abhigator', url: 'https://github.com/abhigator' },
}

export const currentProjects = [
  {
    ket: 'NIMHANS',
    title: 'Manifold-Based Analysis of Psychedelic Datasets',
    place: 'NIMHANS, Bengaluru · Dr. Rahul Venugopal',
    field: 'Neuroscience × Geometry',
    note: 'Applying manifold-based approaches to a psychedelic dataset to uncover the low-dimensional geometry hidden in high-dimensional brain data.',
  },
  {
    ket: 'IITB',
    title: 'Quantum Algorithms for Quantum Chemistry',
    place: 'IIT Bombay · Dr. Rahul Maitra',
    field: 'Quantum × Chemistry',
    note: 'Hybrid quantum-classical electronic structure workflows with DMET and Sample-based Quantum Diagonalization.',
  },
  {
    ket: 'INST',
    title: 'Magnetotransport in Quantum Materials',
    place: 'INST Mohali · Prof. Suvankar Chakraverty',
    field: 'Physics × Materials',
    note: 'Exfoliating ultra-thin layered materials and probing magnetoresistance at low temperatures.',
  },
]

export const research = [
  {
    title: 'Manifold-Based Analysis of Psychedelic Datasets',
    mentor: 'Dr. Rahul Venugopal',
    place: 'NIMHANS, Bengaluru',
    when: 'Present',
    tag: 'NEURO',
    points: [
      'Applying manifold-based approaches to a psychedelic dataset to uncover the low-dimensional geometry hidden in high-dimensional brain data.',
    ],
  },
  {
    title: 'Quantum Algorithms for Quantum Chemistry',
    mentor: 'Dr. Rahul Maitra',
    place: 'Indian Institute of Technology, Bombay',
    when: 'Jun 2026 — Present',
    tag: 'QUANTUM',
    points: [
      'Developed and implemented hybrid quantum-classical workflows for electronic structure calculations using Density Matrix Embedding Theory (DMET) and Sample-based Quantum Diagonalization (SQD).',
      'Studied quantum algorithms for strongly correlated molecular systems within quantum-centric supercomputing frameworks.',
      'Explored scalable quantum chemistry techniques for near-term quantum computing platforms.',
    ],
  },
  {
    title: 'Magnetotransport Studies in Quantum Materials',
    mentor: 'Prof. Suvankar Chakraverty',
    place: 'Institute of Nano Science and Technology (INST), Mohali',
    when: 'Nov 2025 — Present',
    tag: 'MATTER',
    points: [
      'Prepared ultra-thin layered quantum materials using mechanical exfoliation for magnetotransport investigations.',
      'Learning device fabrication and material transfer processes to obtain high-quality flakes for low-temperature studies.',
      'Studying magnetoresistance and related transport effects to understand intrinsic properties of exfoliated materials.',
    ],
  },
  {
    title: 'Tracing Light Near Supermassive Black Holes',
    mentor: 'Prof. Mousumi Das',
    place: 'Indian Institute of Astrophysics, Bangalore',
    when: 'May 2025 — Jul 2025',
    tag: 'GRAVITY',
    points: [
      'Studied galaxy morphologies, including barred spirals, and their role in fueling central black holes.',
      'Performed ray-tracing simulations of photon trajectories and light bending near SMBHs in M31, M32 and NGC 4395.',
      'Visualized photon rings, lensing arcs and accretion disk features; compared results with Event Horizon Telescope observations.',
    ],
  },
  {
    title: 'Protoplanetary Disk Evolution & Planet Formation',
    mentor: 'Prof. Mayukh Pahari',
    place: 'Indian Institute of Technology, Hyderabad',
    when: 'Jun 2025 — Jul 2025',
    tag: 'COSMOS',
    points: [
      'Studied gas giant and terrestrial planet formation: core accretion, direct collapse and pairwise accretion.',
      'Analyzed circumstellar disks using spectral energy distributions, dust opacity and infrared excess diagnostics.',
      'Implemented DustPy simulations of dust growth, migration and fragmentation in protoplanetary disks.',
    ],
  },
  {
    title: 'Solar Burst Detection & Classification',
    mentor: 'Dr. Abhishek Johri',
    place: 'Remote',
    when: 'Dec 2024 — Apr 2025',
    tag: 'STAR + AI',
    points: [
      'Built a solar burst detection and classification system using OpenAI CLIP for feature extraction.',
      'Integrated PyTorch and CLIP with transfer learning to improve accuracy.',
      'Preprocessed large solar image datasets and optimized the pipeline for real-time classification.',
      'Analyzed solar burst activity and model performance, and wrote up the results in reports.',
    ],
  },
]

export type Course = { name: string; symbol: string; kind: 'phys' | 'lab' | 'math' }

export const courses: Course[] = [
  { name: 'Classical Mechanics', symbol: 'Cm', kind: 'phys' },
  { name: 'Electrodynamics', symbol: 'Ed', kind: 'phys' },
  { name: 'Waves and Optics', symbol: 'Wo', kind: 'phys' },
  { name: 'Mathematical Methods for Physicists', symbol: 'Mm', kind: 'phys' },
  { name: 'Quantum Physics', symbol: 'Qp', kind: 'phys' },
  { name: 'Thermodynamics', symbol: 'Th', kind: 'phys' },
  { name: 'Introduction to Astronomy', symbol: 'As', kind: 'phys' },
  { name: 'Statistical Mechanics', symbol: 'Sm', kind: 'phys' },
  { name: 'Atoms and Molecules', symbol: 'Am', kind: 'phys' },
  { name: 'Particle Physics', symbol: 'Pp', kind: 'phys' },
  { name: 'Solid States', symbol: 'Ss', kind: 'phys' },
  { name: 'Quantum Computation & Information', symbol: 'Qc', kind: 'phys' },
  { name: 'Mechanics Lab', symbol: 'Ml', kind: 'lab' },
  { name: 'Electrodynamics Lab', symbol: 'El', kind: 'lab' },
  { name: 'Waves and Optics Lab', symbol: 'Wl', kind: 'lab' },
  { name: 'Modern Physics Lab', symbol: 'Mp', kind: 'lab' },
  { name: 'Advanced Optics Lab', symbol: 'Ao', kind: 'lab' },
  { name: 'Advanced Electronics & Instrumentation Lab', symbol: 'Ae', kind: 'lab' },
  { name: 'Nuclear Physics Lab', symbol: 'Nl', kind: 'lab' },
  { name: 'Linear Algebra', symbol: 'La', kind: 'math' },
  { name: 'Statistics and Probability', symbol: 'Sp', kind: 'math' },
  { name: 'Calculus', symbol: 'Ca', kind: 'math' },
  { name: 'Sequences and Series', symbol: 'Se', kind: 'math' },
  { name: 'Number Theory', symbol: 'Nt', kind: 'math' },
  { name: 'Ordinary Differential Equations', symbol: 'Od', kind: 'math' },
  { name: 'Analysis in One Variable', symbol: 'An', kind: 'math' },
  { name: 'Symmetry and Basic Group Theory', symbol: 'Gt', kind: 'math' },
]

export const competitions = [
  {
    name: 'VIGIL AI',
    sub: 'Edge AI for Crowd Safety',
    year: '2026',
    award: '3rd Prize — SabkaAI: AI for Inclusion, Official Pre-Summit Event of the AI Impact Summit 2026',
    points: [
      'Led a team building an edge-AI system for real-time crowd and stampede detection on a Raspberry Pi camera with an ONNX inference pipeline.',
      'Implemented Farnebäck optical flow to analyze crowd motion and flag abnormal movement patterns.',
      'Optimized the vision pipeline for lightweight edge inference — real-time monitoring with no cloud dependency.',
    ],
  },
  {
    name: 'HELIX',
    sub: 'AI Healthcare Assistant',
    year: 'BIOTHON 2026',
    award: 'Grand Finale Finalist — BIOTHON 2026, Marwadi University',
    points: [
      'Led development of an AI healthcare assistant for accessible medical triage and doctor coordination via voice and SMS.',
      'Integrated conversational AI, symptom intake, emergency red-flag detection, doctor availability and automated patient reports.',
      'Designed for patients on basic mobile phones, with workflows coordinated through an AI-driven backend.',
    ],
  },
]

export const conferences = [
  {
    name: 'PRAGYA QMD 2026',
    full: '1st International Conference on Quantum Materials & Devices',
    where: 'INST Mohali',
    when: 'Mar 2026',
    points: [
      'Participated in the inaugural international conference on Quantum Materials and Devices under India’s National Quantum Mission.',
      'Attended plenary lectures and technical sessions on quantum materials, quantum devices, superconductivity, spintronics and emerging quantum technologies.',
      'Discussed current advances and future directions in quantum materials research with researchers and industry experts.',
    ],
  },
  {
    name: 'NUPC',
    full: 'National Undergraduate Physics Conference',
    where: 'IISER Tirupati',
    when: 'Dec 2025',
    points: [
      'Presented a research poster at a conference dedicated to undergraduate physics research.',
      'Discussed research findings with faculty, researchers and undergraduate physicists from across the country.',
      'Attended invited talks on emerging areas of physics and interdisciplinary applications.',
    ],
  },
  {
    name: 'Summer School in Astronomy',
    full: 'IISER Mohali',
    where: 'IISER Mohali',
    when: 'May 2024',
    points: [
      'Studied key astronomical concepts, including stellar spectroscopy and the three-body problem.',
      'Explored different telescope filters and their use in observations.',
      'Studied mathematical and computational techniques used in celestial mechanics and astrophysics.',
      'Joined interactive lectures and discussions on observational and theoretical astronomy.',
    ],
  },
]

export const skills = {
  inner: ['Python', 'NumPy', 'Pandas', 'PyTorch'],
  outer: ['OpenCV', 'TensorFlow', 'Scikit-learn', 'Matplotlib', 'CNNs', 'ORB Detector', 'Feature Eng.', 'Data Prep'],
}

export const languages = ['English', 'Hindi', 'Tamil', 'Telugu', 'Malayalam']

export const interests = [
  'Football',
  'Art',
  'Neural Networks',
  'Spider-Man',
  'Iron Man',
  'Moon Knight',
  'Loki',
  'Trekking',
  'Travelling',
  'Writing',
  'Music',
  'Photography',
  'New Tech',
  'Tasty Food',
]
