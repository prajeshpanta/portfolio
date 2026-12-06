// All portfolio content lives here — edit text/links in this one file.

export const person = {
  fullName: 'Er. Prajesh Bilash Panta',
  heroNameLines: ['Er. Prajesh Bilash Panta'],
  email: 'prajeshpanta8@gmail.com',
  phone: '9845788569',
  location: 'Dhapakhel, Lalitpur, Nepal',
  github: 'https://github.com/prajeshpanta',
  linkedin: 'https://linkedin.com/in/prajeshpanta',
  twitter: 'https://twitter.com/prajeshpanta',
  tagline:
    'Crafting intelligent systems at the intersection of AI/ML research and modern web development. From voice cloning to neural image captioning — I build things that matter.',
};

export const roles = [
  'Computer Engineer',
  'AI/ML Developer',
  'Deep Learning Researcher',
  'PHP & WordPress Developer',
];

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

// sections watched by the nav's active-link highlighter
export const sectionIds = ['hero', 'about', 'experience', 'projects', 'skills', 'education', 'contact'];

export const aboutParagraphs = [
  "I'm a Computer Engineering graduate from Kantipur Engineering College (Tribhuvan University), deeply passionate about building AI systems that solve real-world problems. My work spans neural network architectures, deep learning pipelines, and full-stack web development.",
  "Whether it's synthesizing speech from text using FastSpeech2 or captioning images in Nepali with CNN-Transformer pipelines — I thrive at the cutting edge of technology, constantly pushing what's possible.",
];

export const highlights = [
  { icon: 'brain',   title: 'AI & ML Specializations', sub: 'Deep Learning, NLP, Computer Vision, Voice AI', delay: 1 },
  { icon: 'layers',  title: 'Frameworks & Libraries',  sub: 'PyTorch, TensorFlow, Scikit-learn, FastAPI',   delay: 2 },
  { icon: 'code-2',  title: 'Programming & Backend',   sub: 'Python, PHP, WordPress, MySQL, REST APIs',      delay: 3 },
  { icon: 'map-pin', title: 'Based in Nepal',          sub: 'Dhapakhel, Lalitpur',                           delay: 4 },
];

export const experience = [
  {
    title: 'WordPress Developer',
    company: 'Devsign Technologies',
    period: 'September 2026 — Present',
    location: 'Bharatpur, Nepal',
    workType: 'Full-time · On-site',
    stages: [
      { label: 'WordPress Developer', icon: 'trending-up', current: true },
    ],
    points: [
      'Developing WordPress websites and implementing responsive, user-focused features.',
      'Working on-site at Devsign Technologies in Bharatpur, Nepal.',
    ],
  },
  {
    title: 'Junior Web Developer',
    company: 'ThemeGrill Pvt. Ltd.',
    period: 'March 2026 — July 2026',
    location: 'Kathmandu, Nepal',
    stages: [
      { label: 'Web Developer Intern (3 mo)', icon: 'graduation-cap', current: false },
      { label: 'Junior Web Developer (3 mo)', icon: 'trending-up', current: true },
    ],
    points: [
      'Joined as a Web Developer Intern for the first 3 months, working on website development, debugging, and front-end implementation while getting hands-on with modern web dev tools.',
      'Promoted to Junior Web Developer after 3 months based on performance, taking on greater responsibility from there on.',
      'Developed and maintained web applications — building new features, fixing bugs, and improving front-end implementation.',
      'Collaborated closely with the development team on assigned tasks, ensuring timely and reliable delivery.',
      'Completed a full 6-month tenure, growing from intern to junior developer with demonstrated dedication and professionalism.',
    ],
    certLabel: 'View Internship Completion Certificate',
  },
];

export const projects = [
  {
    title: 'Voice Cloning System',
    badge: { icon: 'star', label: 'Major Project', className: 'badge-major' },
    desc: 'End-to-end neural voice cloning pipeline using FastSpeech2 for non-autoregressive TTS and ECAPA-TDNN for robust speaker embedding extraction. Achieves high-fidelity speech synthesis with minimal speaker samples.',
    tech: ['FastSpeech2', 'ECAPA-TDNN', 'PyTorch', 'Python', 'TTS'],
    link: 'https://github.com/prajeshpanta/Voice_cloning_system_using_Fastspeech2-ECAPA-TDNN',
    delay: 0,
  },
  {
    title: 'Image Captioning in Nepali',
    badge: { icon: 'zap', label: 'Minor Project', className: 'badge-minor' },
    desc: 'Multimodal deep learning system that generates descriptive captions in the Nepali language. Combines CNN-based visual feature extraction with a Transformer decoder, bridging computer vision and NLP for low-resource languages.',
    tech: ['CNN', 'Transformer', 'TensorFlow', 'NLP', 'Nepali'],
    link: 'https://github.com/prajeshpanta/Image-Captioning_in_Nepali-using-CNN-Transformer',
    delay: 1,
  },
  {
    title: 'Todo App',
    badge: {
      icon: 'check-square',
      label: 'Side Project',
      style: { background: 'rgba(0,229,255,.1)', color: 'var(--accent-cyan)', border: '1px solid rgba(0,229,255,.2)' },
    },
    desc: 'A clean and responsive full-stack Todo application featuring task creation, editing, deletion, and status tracking. Built with a focus on intuitive UX, persistent data storage, and a minimal modern interface.',
    tech: ['JavaScript', 'HTML/CSS', 'PHP', 'MySQL', 'CRUD'],
    link: 'https://github.com/prajeshpanta/Todo-App-',
    delay: 2,
  },
  {
    title: 'Splitwise-WP',
    badge: { icon: 'split', label: 'Side Project', className: 'badge-major' },
    desc: "A WordPress plugin that replicates Splitwise's group expense-splitting functionality. Built with clean MVC-style architecture, custom database tables, shortcodes, and admin pages — featuring group management, expense tracking, and balance calculation.",
    tech: ['WordPress', 'PHP', 'MySQL', 'Shortcodes', 'Custom DB Tables'],
    link: 'https://github.com/prajeshpanta/splitwise-wp',
    delay: 4,
  },
  {
    title: 'Personal Portfolio',
    badge: {
      icon: 'layout',
      label: 'Portfolio',
      style: { background: 'rgba(244,114,182,.1)', color: 'var(--accent-pink)', border: '1px solid rgba(244,114,182,.2)' },
    },
    desc: 'This very portfolio website — a fully custom-built, responsive personal site showcasing projects, skills, and education. Designed with smooth animations, dark/light mode, and a modern glassmorphism aesthetic using pure HTML, CSS, and JavaScript.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Animations', 'Responsive'],
    link: 'https://github.com/prajeshpanta/personal-portfolio',
    delay: 3,
  },
];

// dot: omitted = default accent-blue
export const skillCategories = [
  {
    title: 'AI & ML Specializations',
    delay: 0,
    skills: [
      { name: 'Deep Learning', dot: 'purple' },
      { name: 'NLP & Transformers', dot: 'cyan' },
      { name: 'Computer Vision', dot: 'pink' },
      { name: 'Voice AI / TTS' },
      { name: 'Machine Learning', dot: 'cyan' },
    ],
  },
  {
    title: 'Frameworks & Libraries',
    delay: 1,
    skills: [
      { name: 'PyTorch' },
      { name: 'TensorFlow / Keras' },
      { name: 'Scikit-learn', dot: 'cyan' },
      { name: 'Hugging Face', dot: 'purple' },
      { name: 'NumPy / Pandas' },
      { name: 'Matplotlib', dot: 'cyan' },
      { name: 'FastAPI', dot: 'pink' },
    ],
  },
  {
    title: 'Programming Languages',
    delay: 2,
    skills: [
      { name: 'Python' },
      { name: 'PHP', dot: 'purple' },
      { name: 'JavaScript', dot: 'cyan' },
      { name: 'C/C++' },
      { name: 'SQL', dot: 'pink' },
      { name: 'Bash' },
    ],
  },
  {
    title: 'Web / Backend',
    delay: 3,
    skills: [
      { name: 'WordPress', dot: 'purple' },
      { name: 'REST APIs', dot: 'cyan' },
      { name: 'MySQL', dot: 'pink' },
      { name: 'Git & GitHub' },
      { name: 'Linux', dot: 'purple' },
      { name: 'Docker' },
    ],
  },
];

export const education = [
  {
    year: '2022 — 2026',
    degree: 'Bachelor of Computer Engineering',
    school: 'Kantipur Engineering College, Tribhuvan University',
    desc: 'Computer Engineering graduate passionate about AI/ML, deep learning, and software engineering, with projects in Voice Cloning and Neural Image Captioning.',
    badge: 'Graduated',
    accent: null,
    delay: 0,
  },
  {
    year: '2020 — 2022',
    degree: 'Higher Secondary Education (+2 Science)',
    school: 'Aroma College of Science',
    desc: 'Completed Higher Secondary in Science stream with Physics, Chemistry, and Mathematics as major subjects, building a strong analytical foundation.',
    badge: 'Completed',
    accent: 'purple',
    delay: 1,
  },
  {
    year: '2007 — 2019',
    degree: 'Primary & Secondary Education',
    school: 'Greenland Public School',
    desc: 'Completed schooling from primary through secondary (SEE), developing curiosity for science and technology from an early age.',
    badge: 'Completed',
    accent: 'pink',
    delay: 2,
  },
];

export const footerCopy = '© 2025 Er. Prajesh Bilash Panta. Built with passion in Nepal 🇳🇵';
