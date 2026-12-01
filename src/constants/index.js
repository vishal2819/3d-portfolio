import yoomImage from '../assets/yoom.png';
import jobitImage from '../assets/jobit.png';
import carrentImage from '../assets/carrent.png';
import tripguideImage from '../assets/tripguide.png';

export const RESUME_URL = '/vishal-resume-2026.pdf';

export const profile = {
  name: 'Vishal Ramteke',
  role: 'Senior Full-Stack AI Engineer',
  location: 'Bhilai, Chhattisgarh, India',
  email: 'vishalramteke99@gmail.com',
  phone: '+91 96916 91135',
  phoneHref: 'tel:+919691691135',
  linkedin: 'https://linkedin.com/in/vishal-ramteke95',
  github: 'https://github.com/vishal2819',
  summary:
    'Senior Full-Stack AI Engineer with 5+ years of experience building production-grade systems using React, Node.js, TypeScript, and AWS. Specialized in AI/ML integration, cloud infrastructure, microservices architecture, and scalable full-stack applications.',
};

export const heroStats = [
  { label: 'Years Experience', value: '5+', unit: 'years' },
  { label: 'Monthly Requests', value: '50,000+', unit: 'requests' },
  { label: 'Uptime', value: '99.9%', unit: '%' },
  { label: 'Active Users', value: '10,000+', unit: 'users' },
];

export const navLinks = [
  { id: 'about',      label: 'About',     number: '01' },
  { id: 'experience', label: 'Experience',number: '04' },
  { id: 'expertise',  label: 'Expertise', number: '03' },
  { id: 'work',       label: 'Work',      number: '02' },
  { id: 'approach',   label: 'Approach',  number: '05' },
  { id: 'contact',    label: 'Contact',   number: '06' },
];

export const experiences = [
  {
    role: 'Senior Software Engineer',
    company: 'Flyweis Technology',
    dates: 'Jan 2026 – Mar 2026',
    location: 'Remote',
    summary: 'Senior Software Engineer focusing on backend systems and AI integration.',
  },
  {
    role: 'Senior Software Engineer',
    company: 'Akula Quantum Imperial Private Limited',
    dates: 'Apr 2025 – Jan 2026',
    location: 'Remote',
    summary:
      'Orchestrated full-stack mobile application development using React Native and Node.js, architecting scalable solutions from concept to production deployment.',
  },
  {
    role: 'Backend Software Engineer',
    company: 'Riverhouse Technologies',
    dates: 'Apr 2024 – Nov 2024',
    location: 'Remote',
    summary:
      'Crafted intelligent server-side applications using Node.js, Express.js, and OpenAI API integration, handling 50k+ monthly requests with 99.9% uptime.',
  },
  {
    role: 'Freelance Developer',
    company: 'Independent',
    dates: 'Aug 2023 – Apr 2024',
    location: 'Remote',
    summary: 'Full-stack freelance development for startups, focusing on React.js, TypeScript, and cloud deployment.',
  },
  {
    role: 'Full Stack Developer',
    company: 'Simpact Online Services',
    dates: 'Jun 2023 – Mar 2024',
    location: 'Remote',
    summary:
      'Created AI-enhanced responsive web applications using React.js, TypeScript, and Bootstrap with ChatGPT-assisted development, serving 10k+ active users.',
  },
];

export const earlierExperience = [
  {
    role: 'Internship Trainee Developer',
    company: 'Skill-Lync',
    dates: 'Jan 2022 – Apr 2023',
    location: 'Remote',
    summary:
      'Assembled AI-integrated blogging platform using Node.js, Express.js, and MongoDB with intelligent content suggestions.',
  },
];

export const capabilities = [
  {
    id: 'backend',
    title: 'Backend & APIs',
    description: 'Node.js, Express, TypeScript, REST, GraphQL, microservices',
    span: 2,
  },
  {
    id: 'frontend',
    title: 'Frontend',
    description: 'React, Next.js, TypeScript, Tailwind, state management',
    span: 2,
  },
  {
    id: 'ai',
    title: 'AI & ML',
    description: 'OpenAI API, LangChain, vector search, RAG, LLMs',
    span: 1,
  },
  {
    id: 'cloud',
    title: 'Cloud & DevOps',
    description: 'AWS, Docker, CI/CD, Kubernetes, serverless',
    span: 1,
  },
  {
    id: 'data',
    title: 'Data & Messaging',
    description: 'MongoDB, PostgreSQL, Redis, RabbitMQ, Kafka',
    span: 1,
  },
];

export const education = [
  {
    degree: 'Bachelor of Technology',
    field: 'Computer Science',
    institution: 'Chhattisgarh Institute of Technology',
    dates: '2018 – 2022',
  },
];

export const certifications = [
  { name: 'AWS Certified Solutions Architect', issuer: 'Amazon Web Services', year: 2023 },
  { name: 'Google Cloud Professional Developer', issuer: 'Google Cloud', year: 2023 },
  { name: 'React Developer Certification', issuer: 'Meta', year: 2022 },
];

export const engineeringApproach = [
  {
    title: 'Evidence-first engineering',
    description:
      'Every technical decision is backed by data, not assumptions. I measure before optimizing and document trade-offs before committing to an architecture.',
    tag: 'data-driven',
  },
  {
    title: 'Reliability by design',
    description:
      '99.9% uptime targets, graceful degradation under load, and fallback strategies so model outages never take the product down.',
    tag: 'resilience',
  },
  {
    title: 'Zero-downtime delivery',
    description:
      'CI/CD pipelines, blue-green deployments, and infrastructure-as-code ensure releases ship safely and roll back instantly when needed.',
    tag: 'delivery',
  },
];

export const projects = [
  {
    id: 'yoom',
    name: 'Yoom',
    role: 'Product Engineer',
    status: 'Featured',
    description:
      'Intelligent video conferencing platform using Next.js, TypeScript, and OpenAI integration. Real-time transcription, smart meeting summaries, and AI-driven features for 100+ concurrent participants.',
    stack: ['Next.js', 'TypeScript', 'OpenAI', 'Tailwind'],
    image: yoomImage,
    link: 'https://github.com/vishal2819/vs-zoom_clone',
  },
  {
    id: 'keeper',
    name: 'Keeper App',
    role: 'Full Stack Developer',
    status: 'Archived',
    description:
      'Note management tool with React.js and intelligent search, featuring smart categorization and responsive design for 200+ daily active users.',
    stack: ['React.js', 'Node.js', 'MongoDB'],
    image: jobitImage,
    link: 'https://github.com/vishal2819',
  },
  {
    id: 'audio-steganography',
    name: 'Audio Steganography',
    role: 'Full Stack Developer',
    status: 'Archived',
    description:
      'Secure data embedding in audio files using steganography techniques. Data hidden in audio signals with extraction capabilities for authorized users only.',
    stack: ['Python', 'JavaScript', 'Node.js'],
    image: tripguideImage,
    link: 'https://github.com/vishal2819',
  },
  {
    id: 'swag-india',
    name: 'Swag of India',
    role: 'Frontend Developer',
    status: 'Archived',
    description:
      'E-commerce platform for Indian merchandise. Built with React and TypeScript, featuring product catalog, cart, and checkout flow.',
    stack: ['React', 'TypeScript', 'Tailwind'],
    image: carrentImage,
    link: 'https://github.com/vishal2819',
  },
];

export const technologies = capabilities;

export const testimonials = [
  {
    testimonial:
      "Vishal's AI-powered development approach increased our team productivity by 150% and code quality by 40%. His expertise in modern technologies is exceptional.",
    name: "Development Team",
    designation: "Engineering Team",
    company: "Akula Quantum Imperial",
    image: "https://randomuser.me/api/portraits/men/1.jpg",
  },
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Vishal proved me wrong with his innovative approach.",
    name: "Ambarish Sharma",
    designation: "Backend Developer",
    company: "Simpact Online Services",
    image: "https://randomuser.me/api/portraits/men/2.jpg",
  },
  {
    testimonial:
      "Vishal's microservices architecture and AWS optimization reduced our infrastructure costs by 20% while improving performance by 30%.",
    name: "Tech Lead",
    designation: "Senior Engineer",
    company: "Riverhouse Technologies",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
];

export const contactLinks = [
  { label: 'Email', value: 'vishalramteke99@gmail.com', href: 'mailto:vishalramteke99@gmail.com' },
  { label: 'Phone', value: '+91 96916 91135', href: 'tel:+919691691135' },
  { label: 'LinkedIn', value: 'linkedin.com/in/vishal-ramteke95', href: 'https://linkedin.com/in/vishal-ramteke95' },
  { label: 'GitHub', value: 'github.com/vishal2819', href: 'https://github.com/vishal2819' },
];