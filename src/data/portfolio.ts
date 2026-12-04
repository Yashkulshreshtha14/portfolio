/**
 * Central portfolio data, prepared from Yash Kulshreshtha's supplied resume.
 * Keep this file factual; update it as Yash's experience and projects grow.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Yash Kulshreshtha',
  displayName: 'Yash Kulshreshtha',
  firstName: 'YASH',
  seriesTag: 'THE SERIES',
  originalLabel: 'A YASH ORIGINAL',
  role: 'BCA (Data Science) Student | Aspiring IT Professional',
  tagline: ['BCA Data Science Student', 'Aspiring IT Professional', 'Web Technologies'],
  intro:
    'First-year BCA Data Science student at Amity University with a strong interest in software development, web technologies, artificial intelligence and data science. Enjoys learning by building practical projects, exploring APIs and working with digital tools. Seeking an opportunity to learn, contribute and grow through an internship or entry-level experience.',
  location: 'Uttar Pradesh, India',
  email: 'yashkulshreshtha@gmail.com',
  phone: '9997938738',
  links: {
    linkedin: 'https://linkedin.com/in/yashkulshreshtha14',
    github: 'https://github.com/Yashkulshreshtha14',
  },
  resumePdf: '/portfolio/assets/Yash_Kulshreshtha_Premium_IT_Resume.pdf',
  portrait: {
    src: '/portfolio/assets/portrait-720.webp',
    srcSet: '/portfolio/assets/portrait-420.webp 420w, /portfolio/assets/portrait-720.webp 720w, /portfolio/assets/portrait-1100.webp 1100w',
    alt: 'Portrait of Yash Kulshreshtha',
  },
  interests: ['Web Development', 'E-commerce Systems', 'Artificial Intelligence', 'Data Science', 'Cloud Technologies'],
};

export const education = [
  {
    school: 'Amity University',
    place: '',
    degree: 'Bachelor of Computer Applications (BCA) — Data Science',
    period: 'Currently pursuing · First Year',
    score: 'First Year',
  },
  {
    school: 'Uttar Pradesh Board (UP Board)',
    place: 'Uttar Pradesh',
    degree: 'Higher Secondary (Class 12)',
    period: 'Passed',
    score: 'Completed',
  },
];

export const experience: { company: string; role: string; place: string; period: string; points: string[] }[] = [];

export type Metric = { value: string; label: string };
export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  github?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const projects: Project[] = [
  {
    id: 'lavanshi-care-hygiene',
    title: 'Lavanshi Care Hygiene',
    year: 'Selected Project',
    genre: 'E-commerce • Product Catalogue',
    logline: 'An e-commerce and product catalogue experience for hygiene products.',
    stack: ['GitHub', 'Vercel', 'Cloudflare'],
    build: [
      'Contributed to planning and building an e-commerce and product-catalogue experience for hygiene products.',
      'Worked on product categories, product listings, customer registration and login, cart, and order-management features.',
      'Explored online payment integration and deployment workflows using GitHub, Vercel, and Cloudflare.',
    ],
    features: ['Product categories and listings', 'Customer registration and login', 'Cart and order management', 'Explored online payment integration', 'Deployment workflow exploration'],
    metrics: [],
    palette: { from: '#10201a', via: '#206b50', to: '#070b09', accent: '#46e3a8' },
    motif: 'tenants',
  },
  {
    id: 'personal-ai-voice-assistant',
    title: 'Personal AI Voice Assistant',
    year: 'Selected Project',
    genre: 'Python • Voice • Google APIs',
    logline: 'A Python-based personal voice-assistant project using Google APIs.',
    stack: ['Python (Basic)', 'Google APIs'],
    build: [
      'Built a Python-based personal voice-assistant project using Google APIs.',
      'Explored voice interaction, API-based functionality, and automation between everyday devices.',
    ],
    features: ['Voice interaction', 'Google API-based functionality', 'Everyday-device automation exploration'],
    metrics: [],
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'flow',
  },
  {
    id: 'wow-taste',
    title: 'Wow Taste',
    year: 'Selected Project',
    genre: 'E-commerce • Online Snacks Store',
    logline: 'An online snacks-store project with product listings, cart, and Cash on Delivery flow.',
    stack: [],
    build: [
      'Worked on an online snacks-store project with product listings, cart, and Cash on Delivery flow.',
      'Explored admin-side product and order-management features.',
    ],
    features: ['Product listings', 'Shopping cart', 'Cash on Delivery flow', 'Admin-side product and order management exploration'],
    metrics: [],
    palette: { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' },
    motif: 'shield',
  },
];

export type Achievement = { id: string; title: string; org: string; detail: string; laurel: string; link?: string };
export const achievements: Achievement[] = [
  { id: 'self-learning', title: 'Self-learning', org: 'Core strength', detail: 'Enjoys learning through practical projects and exploring digital tools.', laurel: 'Learning mindset' },
  { id: 'problem-solving', title: 'Problem-solving', org: 'Core strength', detail: 'Brings a problem-solving mindset to project work.', laurel: 'Creative thinking' },
  { id: 'adaptability', title: 'Adaptability', org: 'Core strength', detail: 'Values adaptability, project coordination, and willingness to learn.', laurel: 'Team projects' },
];

export type Certification = { issuer: string; name: string; link: string };
export const certifications: Certification[] = [];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };
export const skillCategories: SkillCategory[] = [
  { id: 'programming', title: 'Programming', subtitle: 'Building with Python', skills: [{ name: 'Python (Basic)', mono: 'Py', note: 'Basic' }] },
  { id: 'development', title: 'Development & Tools', subtitle: 'Learning web workflows', skills: [{ name: 'GitHub (Basic)', mono: 'Gt' }, { name: 'API integration concepts', mono: 'API' }, { name: 'Website deployment fundamentals', mono: 'Web' }] },
  { id: 'productivity', title: 'Productivity', subtitle: 'Everyday digital tools', skills: [{ name: 'MS Word', mono: 'W' }] },
  { id: 'interests', title: 'Areas of Interest', subtitle: 'Fields Yash is exploring', skills: [{ name: 'Web Development', mono: 'Web' }, { name: 'E-commerce Systems', mono: 'E' }, { name: 'Artificial Intelligence', mono: 'AI' }, { name: 'Data Science', mono: 'DS' }, { name: 'Cloud Technologies', mono: 'Cl' }] },
];

export const skillEvidence: Record<string, string[]> = {
  'Python (Basic)': ['Personal AI Voice Assistant'],
  'GitHub (Basic)': ['Lavanshi Care Hygiene'],
  'API integration concepts': ['Personal AI Voice Assistant', 'Lavanshi Care Hygiene'],
  'Website deployment fundamentals': ['Lavanshi Care Hygiene'],
  'Web Development': ['Lavanshi Care Hygiene', 'Wow Taste'],
  'E-commerce Systems': ['Lavanshi Care Hygiene', 'Wow Taste'],
  'Artificial Intelligence': ['Personal AI Voice Assistant'],
  'Data Science': ['BCA Data Science'],
  'Cloud Technologies': ['Lavanshi Care Hygiene'],
};

export type Episode = { code: string; title: string; description: string; tags: string[]; runtime: string; palette: Palette };
export type Season = { number: number; title: string; period: string; synopsis: string; episodes: Episode[] };
export const seasons: Season[] = [
  {
    number: 1,
    title: 'The Foundation',
    period: 'Class 12 · Completed',
    synopsis: 'Completed Higher Secondary (Class 12) under the Uttar Pradesh Board.',
    episodes: [{ code: 'S01 E01', title: 'Class 12', description: 'Higher Secondary education under the Uttar Pradesh Board (UP Board).', tags: ['Class 12', 'UP Board'], runtime: 'Completed', palette: amber }],
  },
  {
    number: 2,
    title: 'The Data Science Arc',
    period: 'Currently pursuing',
    synopsis: 'First-year BCA Data Science student at Amity University, exploring software and web technologies.',
    episodes: [
      { code: 'S02 E01', title: 'The Student', description: 'Currently pursuing a Bachelor of Computer Applications (BCA) in Data Science at Amity University.', tags: ['BCA', 'Data Science'], runtime: 'First Year', palette: violet },
      { code: 'S02 E02', title: 'Learning by Building', description: 'Learning through practical projects, API exploration, and e-commerce workflows.', tags: ['Projects', 'APIs', 'E-commerce'], runtime: 'Ongoing', palette: ocean },
    ],
  },
  {
    number: 3,
    title: 'Building & Exploring',
    period: 'Selected projects',
    synopsis: 'Project work across e-commerce, product catalogues, and a Python voice assistant.',
    episodes: [
      { code: 'S03 E01', title: 'The Storefronts', description: 'Contributed to Lavanshi Care Hygiene and Wow Taste e-commerce projects.', tags: ['E-commerce', 'Product Catalogues'], runtime: 'Selected projects', palette: jade },
      { code: 'S03 E02', title: 'The Voice Assistant', description: 'Built a Python-based personal voice assistant using Google APIs.', tags: ['Python', 'Google APIs'], runtime: 'Selected project', palette: crimson },
    ],
  },
  {
    number: 4,
    title: 'What’s Next',
    period: 'Now exploring',
    synopsis: 'The next chapter is focused on learning, practical experience, and contributing to IT projects.',
    episodes: [{ code: 'S04 E01', title: 'The Next Chapter', description: 'Seeking an internship or entry-level opportunity to learn, contribute, and grow.', tags: ['Internship', 'Entry-level'], runtime: 'In progress', palette: violet }],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };
export const topPicks: TopPick[] = [
  { label: 'Current studies', title: 'BCA Data Science', detail: 'Amity University · First Year', palette: violet },
  { label: 'E-commerce project', title: 'Lavanshi Care', detail: 'Catalogue, cart & order management', palette: jade },
  { label: 'Python project', title: 'AI Voice Assistant', detail: 'Google APIs · Voice interaction', palette: ocean },
  { label: 'E-commerce project', title: 'Wow Taste', detail: 'Online snacks store · Cash on Delivery', palette: amber },
  { label: 'Current goal', title: 'Learn & Grow', detail: 'Seeking internship or entry-level experience', palette: crimson },
];

export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };
export const introSlides: IntroSlide[] = [
  { kicker: 'Education', title: 'BCA · Data Science', lines: ['Amity University', 'Currently pursuing · First Year'], chips: ['Data Science'] },
  { kicker: 'Skills', title: 'Learning by building.', lines: ['Python (Basic) · GitHub (Basic)', 'API integration concepts · Website deployment fundamentals'], chips: ['Python', 'GitHub', 'APIs', 'Web'] },
  { kicker: 'Projects', title: 'Three projects', lines: ['Lavanshi Care Hygiene — e-commerce and product catalogue', 'Personal AI Voice Assistant — Python and Google APIs', 'Wow Taste — online snacks store'],
  },
  { kicker: 'Current mission', title: 'Ready to contribute', lines: ['Seeking an internship or entry-level opportunity', 'Interested in web development, AI, data science and cloud technologies'] },
];

export type ProfileId = 'main' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';
export const viewerProfiles: { id: ProfileId; name: string; blurb: string; color: string; order: SectionId[] }[] = [
  { id: 'main', name: 'Yash', blurb: 'The full series, in order', color: '#e5132b', order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'] },
  { id: 'recruiter', name: 'Recruiter', blurb: 'Projects, skills & resume first', color: '#4cc9ff', order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'] },
  { id: 'developer', name: 'Developer', blurb: 'Projects & tools first', color: '#46e3a8', order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'] },
  { id: 'creative', name: 'Creative', blurb: 'The story arc & highlights first', color: '#ffb547', order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'] },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot · Education & interests', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons · ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: 'Projects', card: 'My Projects', meta: `${projects.length} Selected Projects`, palette: crimson },
  picks: { nav: 'Highlights', card: 'Top Picks', meta: 'Highlights from the resume', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Strengths', card: 'Core Strengths', meta: `${achievements.length} Core Strengths`, palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume · View & download', palette: violet },
};
