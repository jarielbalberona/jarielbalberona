export const siteMeta = {
  name: 'Jariel Balberona',
  title: 'Jariel Balberona | Staff-Level AI-Native Software Engineer',
  shortTitle: 'Staff-Level AI-Native Software Engineer',
  description:
    'Staff-level software engineer specializing in AI-native product development, agentic engineering systems, and governed autonomous software delivery.',
  url: 'https://jarielbalberona.dev',
  // PNG, not SVG: LinkedIn, X, Facebook, Slack and WhatsApp do not render SVG previews.
  ogImage: '/og-default.png',
  themeColor: '#1f282b',
  email: 'jarielbalb@gmail.com',
  linkedin: 'https://www.linkedin.com/in/jarielbalberona/',
  github: 'https://github.com/jarielbalberona',
  cvUrl: '/jariel-balberona-cv.pdf',
  country: 'Philippines',
  /** One plain sentence answer engines can quote for "who is Jariel Balberona". Facts from src/data/cv.json. */
  bio: 'Jariel Balberona is a staff-level software engineer based in the Philippines with 10+ years of experience, and the founder and CTO of Ordr.now, a hospitality POS and ordering platform.',
  knowsAbout: [
    'AI-native software engineering',
    'Agentic engineering',
    'TypeScript',
    'React',
    'Next.js',
    'Node.js',
    'PostgreSQL',
    'Multi-tenant SaaS',
    'Offline-first systems',
    'React Native',
    'AWS',
    'Azure',
  ],
  ordrNow: {
    name: 'Ordr.now',
    url: 'https://ordr.now',
    role: 'Founder & CTO',
  },
};

export const navItems = [
  { href: '/work/', label: 'Work', key: 'work' },
  { href: '/ai-native-engineering/', label: 'Approach', key: 'ai-native-engineering' },
  { href: '/notes/', label: 'Notes', key: 'notes' },
  { href: '/contact/', label: 'Contact', key: 'contact' },
] as const;

export const footerLinks = [
  { href: '/now/', label: 'Now' },
  { href: '/jariel-balberona-cv.pdf', label: 'CV' },
  { href: '/rss.xml', label: 'RSS' },
] as const;
