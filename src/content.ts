// Everything you see on the site lives in this file. Edit and redeploy.
// Anything in [SQUARE BRACKETS] is a placeholder waiting for real content.

export const theme = {
  accent: '#2F6FEB', // also good: #5E5CE6, #E8730C, #1E8E4E
  wallpaper: 'dusk' as 'dusk' | 'dawn' | 'blueprint',
};

export const profile = {
  shortName: 'Wilson Tan',
  fullName: 'Wilson Tan',
  initials: 'WT',
  // Summary widget on the desktop
  headline: 'Software Architect · Engineering Leader',
  summary:
    "A decade building payments, order-management and supply-chain software in Kuala Lumpur. Today I lead applied AI in production: an AI-powered order platform handling 170k+ orders a month. Hands-on across full-stack and DevOps, with teams of up to 10 engineers. Electrical engineer by training (MEng, First Class Honours, Nottingham).",
  topSkills: ['Applied AI', 'Node.js', 'Go', 'TypeScript', 'React / React Native', 'AWS'],
  // About Me window
  title: 'Head of Engineering · Software Architect',
  locationLine: 'Kuala Lumpur, Malaysia · He/Him',
  about:
    'I design order-management and payments systems that scale, and I build the teams that run them. At ZOLO I lead 8–10 engineers across product, platform and AI, building an AI-powered order-management platform that processes 170k+ sales orders a month. Before that I worked at Xendit and Revenue Monster. I trained as an electrical engineer (MEng, First Class Honours, University of Nottingham) and have spent the last decade writing software.',
};

export const highlights = [
  { value: '10 yrs', label: 'in software, 6 companies' },
  { value: '170k+', label: 'orders / month on systems I architected' },
  { value: '8–10', label: 'engineers led' },
];

export const aboutStats = [
  { value: '170k+', label: 'orders / month' },
  { value: '5×', label: 'paying customers' },
  { value: '−70%', label: 'latency' },
  { value: '8–10', label: 'engineers led' },
];

// Drop your PDF into /public and put its file name in `url` (e.g. 'Wilson_Tan_Resume.pdf').
// While `url` is empty the download buttons are hidden.
export const resume = {
  url: '',
  fileName: 'Wilson_Tan_Resume.pdf',
  meta: '2 pages · updated [MONTH YEAR]',
};

export interface Role {
  company: string;
  years: string;
  title: string;
  period: string;
  place: string;
  bullets: string[];
  stack: string[];
}

export const roles: Role[] = [
  {
    company: 'ZOLO',
    years: '2024 – now',
    title: 'Head of Engineering',
    period: 'Jun 2024 – Present · Tech Lead → Head of Engineering',
    place: 'Kuala Lumpur · Remote',
    bullets: [
      'Joined part-time as Tech Lead, Full-Stack, and became Head of Engineering in Jul 2025, now leading a team of 8–10 software, AI and platform engineers.',
      'Architected the AI-powered order-management platform now processing 170k+ sales orders a month, supporting 3× order volume and 2× active clients within 12 months.',
      'Hands-on feature development and technical direction behind 5× growth in paying customers.',
      'Cut system latency by 70% by reworking data retrieval and adding Server-Sent Events for real-time updates.',
      'Migrated the backend from Next.js to Express.js and hosting from Vercel to AWS ECS, with CI/CD pipelines to AWS.',
      'Put applied AI into production: led the migration from an all-TypeScript codebase to Python AI microservices, so AI engineers ship production code directly.',
      'Introduced an AI-assisted delivery pipeline with automated test generation and AI code review.',
      'Introduced MCP servers that let non-technical teams query customer data and log traces through ChatGPT and Claude, giving them direct visibility into customer data and system behaviour.',
      'Act as the bridge between business and engineering, turning ambiguous client requests into requirements, solution proposals and roadmaps.',
    ],
    stack: ['Applied AI', 'MCP', 'TypeScript', 'Node.js', 'Python', 'Express.js', 'Next.js', 'Microservices', 'AWS ECS', 'SSE', 'CI/CD', 'AI tooling'],
  },
  {
    company: 'Xendit',
    years: '2022 – 2025',
    title: 'Senior Software Engineer',
    period: 'May 2022 – Jul 2025',
    place: 'Kuala Lumpur',
    bullets: [
      'Led one of the vertical products and shaped its roadmap with business stakeholders.',
      'Designed and built web apps and microservices in Go and React behind a KrakenD gateway.',
      'Owned CI/CD, AWS infrastructure, testing and code review.',
    ],
    stack: [
      'Go',
      'React',
      'AWS',
      'PostgreSQL',
      'KrakenD',
      'RabbitMQ',
      'Redis',
      'Docker',
    ],
  },
  {
    company: 'Revenue Monster',
    years: '2020 – 2022',
    title: 'Team Lead, Full-Stack',
    period: 'Aug 2020 – May 2022 · DevOps → Senior SE → Team Lead',
    place: 'Kuala Lumpur',
    bullets: [
      'Went from DevOps Engineer to Team Lead within a year, leading and mentoring 3–4 engineers.',
      'Built web apps, mobile apps and microservices in Go, Vue, React and TypeScript.',
      'Ran containerised workloads on Kubernetes across GCP and Alibaba Cloud with GitLab CI and CircleCI.',
    ],
    stack: [
      'Go',
      'Vue.js',
      'React',
      'Kubernetes',
      'MongoDB',
      'MySQL',
      'Elasticsearch',
      'GCP',
    ],
  },
  {
    company: 'Octafa Consulting',
    years: '2020',
    title: 'Senior PHP Developer',
    period: 'Jan 2020 – Jul 2020',
    place: 'Kuala Lumpur',
    bullets: [
      'Designed, built and tested web applications in PHP, working with business analysts to turn requirements into code.',
    ],
    stack: ['PHP', 'Yii2'],
  },
  {
    company: 'Quintiq (Dassault Systèmes)',
    years: '2016 – 2019',
    title: 'Application Consultant',
    period: 'Aug 2016 – Dec 2019',
    place: 'Kuala Lumpur',
    bullets: [
      'Designed and built supply-chain planning and optimisation applications.',
      'Translated real-world business problems into object-oriented models.',
      'Ran load and performance testing and tuned the software.',
    ],
    stack: ['Quill', 'OO modelling', 'Optimisation', 'Performance testing'],
  },
  {
    company: 'Traitquest Innovation',
    years: '2016 – 2019',
    title: 'Web Developer',
    period: 'Sep 2016 – Jun 2019 · Part-time',
    place: 'Kuala Lumpur',
    bullets: [
      'Built a gamified HR performance-management web app from scratch, through MVP, to a commercial and funded product.',
    ],
    stack: ['PHP', 'Laravel', 'JavaScript'],
  },
  {
    company: 'Electrical Engineering',
    years: '2014 – 2016',
    title: 'Electrical Engineer',
    period: 'Jul 2014 – Jul 2016',
    place: 'SSP (E&M) · G&P M&E',
    bullets: [
      'Designed LV and ELV systems for malls, office towers, hotels, residences and a convention centre.',
      'Coordinated M&E design with architects, consultants and local authorities.',
    ],
    stack: ['LV / ELV design', 'Tender documentation'],
  },
];

export interface Project {
  kind: string;
  name: string;
  tagline: string;
  bullets: string[];
  stack: string[];
  // Screenshots: put images in /public/screenshots and set `src` to e.g. 'screenshots/rig-1.png'.
  // A shot with an empty `src` renders as a dashed placeholder box (16:10, 1600 × 1000 recommended).
  shots: { label: string; src: string }[];
  link?: string; // live site URL; button hidden while empty
  repo?: string; // GitHub URL; button hidden while empty
  writeup?: string; // blog post URL; button hidden while empty
}

export const projectsIntro =
  'Things I build on evenings and weekends, from an insurance aggregator to web and mobile apps.';

export const projects: Project[] = [
  {
    kind: 'Insurtech platform · 2025 – 2026',
    name: 'Insurlah',
    tagline:
      'A multi-tenanted, white-label car insurance aggregator: compare quotes from Malaysian insurers and renew car insurance and road tax online.',
    bullets: [
      'Multi-tenant and white-label: one platform serves several brands, such as insurlah.com and Coverro for Carro.',
      'Customers enter their vehicle details once and get comparable quotes from multiple insurers and takaful operators.',
      'Built as a TypeScript monorepo, with Playwright.',
    ],
    stack: ['TypeScript', 'Monorepo', 'Playwright', 'Multi-tenancy'],
    shots: [
      { label: 'insurlah.com: get an instant quote', src: 'screenshots/insurlah-home.png' },
      { label: 'Quotation result on a white-label tenant (Coverro, powered by Carro)', src: 'screenshots/insurlah-quote.png' },
      { label: 'Comparing insurers by price and coverage', src: 'screenshots/insurlah-compare.png' },
    ],
    link: 'https://insurlah.com',
    repo: '',
    writeup: '',
  },
  // Earlier projects, carried over from the previous version of this site.
  {
    kind: 'Web & mobile app · 2022',
    name: 'Carlink',
    tagline:
      'Vehicle inspection mobile app and web application that lets Carlink, a second-hand car dealer, manage its vehicles and carry out vehicle inspections.',
    bullets: [],
    stack: ['React Native', 'React.js', 'TypeScript', 'Next.js'],
    shots: [
      { label: 'Carlink mobile app, screen 1', src: 'screenshots/carlink-1.webp' },
      { label: 'Carlink mobile app, screen 2', src: 'screenshots/carlink-2.webp' },
    ],
  },
  {
    kind: 'Web app · 2021',
    name: 'My Roadtax Store',
    tagline:
      'Runner management system that lets the vendor allocate runners for road-tax renewal orders received from Touch ’n Go, Shopee, Allianz Insurance and others.',
    bullets: [],
    stack: ['Go', 'Docker', 'Alibaba Cloud'],
    shots: [
      { label: 'My Roadtax Store, screen 1', src: 'screenshots/myroadtax-1.png' },
      { label: 'My Roadtax Store, screen 2', src: 'screenshots/myroadtax-2.png' },
    ],
    link: 'https://renew.myroadtax.store/',
  },
  {
    kind: 'Web app · 2020',
    name: 'Financial News Web Crawler',
    tagline: 'Malaysia finance news aggregator: a web crawler site for local and international financial news.',
    bullets: [],
    stack: ['Go', 'Vue.js'],
    shots: [{ label: 'Financial news aggregator', src: 'screenshots/news-crawler-1.png' }],
  },
  {
    kind: 'Web app · 2020',
    name: 'Real Time Chat',
    tagline: 'A real-time chat application that lets users chat in private or in a group.',
    bullets: [],
    stack: ['Vue.js', 'Firebase'],
    shots: [{ label: 'Real Time Chat', src: 'screenshots/realtimechat-1.png' }],
    link: 'https://real-time-chat-wt.web.app/',
  },
  {
    kind: 'Landing page · 2018',
    name: 'www.mskin.com.my',
    tagline:
      'A landing page promoting a bio-cellulose mask and its benefits, with a contact form for enquiries.',
    bullets: [],
    stack: ['PHP'],
    shots: [
      { label: 'mskin landing page, screen 1', src: 'screenshots/mskin-1.png' },
      { label: 'mskin landing page, screen 2', src: 'screenshots/mskin-2.png' },
      { label: 'mskin landing page, screen 3', src: 'screenshots/mskin-3.png' },
    ],
  },
  {
    kind: 'Landing page · 2017',
    name: 'bookcar.asia',
    tagline:
      'An interest-registration page for a ride-hailing platform in Malaysia that lets drivers drive whenever they want.',
    bullets: [],
    stack: ['PHP', 'Laravel'],
    shots: [
      { label: 'bookcar.asia, screen 1', src: 'screenshots/bookcar-1.jpg' },
      { label: 'bookcar.asia, screen 2', src: 'screenshots/bookcar-2.png' },
    ],
  },
  {
    kind: 'Android game · 2017',
    name: '3 Blocks',
    tagline:
      'A maths puzzle game where players swap tiles, match-three style, while doing mental arithmetic at the same time.',
    bullets: [],
    stack: ['C#', 'Unity'],
    shots: [{ label: '3 Blocks gameplay', src: 'screenshots/3blocks-1.png' }],
  },
  // Template for the next one — uncomment and fill in:
  // {
  //   kind: '[CATEGORY]',
  //   name: '[Your next project]',
  //   tagline: '[One-line description of the project and the problem it solves.]',
  //   bullets: ['[What it does]', '[What is technically interesting]', '[Result or status]'],
  //   stack: ['[Tech]', '[Tech]'],
  //   shots: [{ label: '[Caption 1]', src: '' }],
  //   repo: '',
  //   writeup: '',
  // },
];

export const skills = [
  {
    name: 'Languages',
    items: ['TypeScript', 'JavaScript', 'Go', 'Python', 'PHP'],
  },
  {
    name: 'Frontend & mobile',
    items: ['React.js', 'React Native', 'Next.js', 'Vue.js'],
  },
  {
    name: 'Backend & data',
    items: [
      'Node.js',
      'Express.js',
      'Microservices',
      'KrakenD',
      'RabbitMQ',
      'Redis',
      'PostgreSQL',
      'MongoDB',
      'MySQL',
      'Elasticsearch',
      'Server-Sent Events',
    ],
  },
  {
    name: 'Cloud & DevOps',
    items: [
      'AWS (ECS, Lambda, API Gateway)',
      'GCP',
      'Alibaba Cloud',
      'Docker',
      'Kubernetes',
      'GitHub Actions',
      'GitLab CI',
      'CircleCI',
    ],
  },
  {
    name: 'Leadership',
    items: [
      'Scaling teams of 8–10',
      'Architecture migrations',
      'AI-assisted delivery',
      'Turning business needs into roadmaps',
      'Coaching & mentoring',
    ],
  },
];

export const terminal = {
  title: 'wilson — zsh',
  user: 'wilson@kl',
  lines: [
    { cmd: 'whoami', out: 'Wilson Tan, Head of Engineering @ ZOLO' },
    {
      cmd: 'cat stack.txt',
      out: 'TypeScript · Go · Python · Node.js · React · React Native · AWS',
    },
    {
      cmd: 'ls ~/side-projects',
      out: 'insurlah/   carlink/   my-roadtax-store/   real-time-chat/',
    },
    {
      cmd: 'uptime',
      out: '10 years in software, 2 in electrical engineering before that',
    },
  ],
};

export const contact = {
  heading: 'Let’s talk',
  blurb:
    'Open to conversations about engineering leadership, architecture and interesting problems.',
  // Email and GitHub were carried over from the previous version of this site.
  links: [
    {
      icon: 'linkedin',
      color: '#0A66C2',
      label: 'LinkedIn',
      value: 'in/wilson-wei-ming-tan',
      href: 'https://www.linkedin.com/in/wilson-wei-ming-tan/',
    },
    {
      icon: 'contact',
      color: '#1E8E4E',
      label: 'Email',
      value: 'wilson.tanwm@gmail.com',
      href: 'mailto:wilson.tanwm@gmail.com',
    },
    {
      icon: 'phone',
      color: '#E8730C',
      label: 'Phone',
      value: '+60 16-981 2683',
      href: 'tel:+60169812683',
    },
    {
      icon: 'github',
      color: '#1C1E23',
      label: 'GitHub',
      value: 'wilsontwm',
      href: 'https://github.com/wilsontwm',
    },
  ] as {
    icon: string;
    color: string;
    label: string;
    value: string;
    href: string;
  }[],
};
