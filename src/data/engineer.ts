export const projects = [
  {
    id: 'neural-flow',
    title: 'NeuralFlow',
    tagline: 'Generative AI pipeline orchestration',
    stack: ['Python', 'TypeScript', 'Kubernetes'],
    description:
      'End-to-end ML workflow platform with real-time model versioning, A/B inference routing, and observability dashboards.',
    github: '#',
    live: '#',
    featured: true,
  },
  {
    id: 'pulse-api',
    title: 'PulseAPI',
    tagline: 'High-throughput event streaming gateway',
    stack: ['Java', 'Kafka', 'Redis'],
    description:
      'Distributed API layer processing 50K+ events/sec with circuit breakers, schema validation, and zero-downtime deploys.',
    github: '#',
    live: '#',
    featured: true,
  },
  {
    id: 'lumen-ui',
    title: 'Lumen UI',
    tagline: 'Design system & component library',
    stack: ['React', 'TypeScript', 'Storybook'],
    description:
      'Accessible, themeable component library adopted across three product teams with automated visual regression testing.',
    github: '#',
    live: '#',
    featured: false,
  },
  {
    id: 'vault-sync',
    title: 'VaultSync',
    tagline: 'Encrypted cross-device sync',
    stack: ['Node.js', 'PostgreSQL', 'WebCrypto'],
    description:
      'Zero-knowledge sync engine with conflict-free replicated data types and end-to-end encryption.',
    github: '#',
    live: null,
    featured: false,
  },
]

export const skills = [
  { name: 'Java', category: 'Languages', level: 92, icon: '☕' },
  { name: 'React', category: 'Frontend', level: 95, icon: '⚛️' },
  { name: 'TypeScript', category: 'Frontend', level: 94, icon: '📘' },
  { name: 'Node.js', category: 'Backend', level: 90, icon: '🟢' },
  { name: 'Python', category: 'Languages', level: 88, icon: '🐍' },
  { name: 'AI / ML', category: 'Intelligence', level: 85, icon: '🧠' },
  { name: 'Cloud', category: 'Infrastructure', level: 87, icon: '☁️' },
  { name: 'Databases', category: 'Data', level: 89, icon: '🗄️' },
  { name: 'APIs', category: 'Architecture', level: 93, icon: '🔌' },
  { name: 'System Design', category: 'Architecture', level: 91, icon: '🏗️' },
]

export const experience = [
  {
    role: 'Senior Software Engineer',
    company: 'Tech Innovations Inc.',
    period: '2022 — Present',
    highlights: [
      'Led migration to microservices, reducing deploy time by 70%',
      'Architected AI-powered analytics platform serving 2M+ users',
      'Mentored team of 6 engineers on system design & code quality',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'Digital Solutions Co.',
    period: '2019 — 2022',
    highlights: [
      'Built real-time collaboration features with WebSockets & CRDTs',
      'Optimized database queries, improving API latency by 45%',
      'Shipped React Native mobile app to 100K+ downloads',
    ],
  },
  {
    role: 'Junior Developer',
    company: 'StartUp Labs',
    period: '2017 — 2019',
    highlights: [
      'Full-stack development across React, Node, and PostgreSQL',
      'Implemented CI/CD pipelines with GitHub Actions',
    ],
  },
]

export const certifications = [
  { name: 'AWS Solutions Architect', issuer: 'Amazon Web Services', year: '2024' },
  { name: 'Google Cloud Professional', issuer: 'Google', year: '2023' },
  { name: 'Kubernetes Administrator', issuer: 'CNCF', year: '2023' },
  { name: 'Meta Frontend Developer', issuer: 'Meta', year: '2022' },
]
