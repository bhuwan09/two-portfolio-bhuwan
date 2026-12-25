export const projects = [
  {
    id: 'telecom', title: 'Telecom customer behaviour', featured: true,
    tagline: 'Can a predicted probability be trusted?',
    stack: ['Python', 'XGBoost', 'SHAP'],
    description: 'I compared three models on two telecom datasets. Alongside prediction quality, I tested how well probabilities matched observed outcomes and whether explanations stayed consistent.',
    github: 'https://github.com/bhuwan09/telecom-customer-behaviour-analysis',
  },
  {
    id: 'portfolio', title: 'Two Worlds', featured: true,
    tagline: 'One portfolio for code and music',
    stack: ['React', 'TypeScript', 'Vite'],
    description: 'React Context keeps track of which world you’re visiting. Framer Motion handles the switch, and GitHub Actions builds the site for Pages.',
    github: 'https://github.com/bhuwan09/two-portfolio-bhuwan',
  },
]

export const skills = [
  { name: 'Java', category: 'Jakarta EE · REST APIs' },
  { name: 'SQL', category: 'PostgreSQL · MyBatis' },
  { name: 'Python', category: 'scikit-learn · XGBoost' },
  { name: 'TypeScript', category: 'React · Vite' },
]

export const experience = [
  { role: 'Telecom research', company: 'University of the West of Scotland', period: 'MSc project',
    highlights: ['Compared logistic regression, random forest and XGBoost across six class imbalance strategies.', 'Used repeated nested cross-validation and evaluated the selected models on held-out data.'] },
  { role: 'Backend development', company: 'Java and PostgreSQL', period: 'Selected work',
    highlights: ['Worked on messaging services with inboxes, sent messages and attachments.', 'Used MyBatis to map SQL queries to Java objects.'] },
]

export const certifications = [
  { name: 'MSc Information Technology with Data Analytics', issuer: 'University of the West of Scotland', year: 'Postgraduate studies' },
  { name: 'BSc (Hons) Information Technology', issuer: 'University of Wolverhampton · Herald College Nepal', year: '2020' },
]
