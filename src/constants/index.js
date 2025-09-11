import {
  backend,
  carrent,
  creator,
  css,
  jobit,
  mobile,
  simpact,
  skillync,
  tripguide,
  vishal_studio,
  web,
  yoom,
} from '../assets/media';

// Import local tech icons
import html5Icon from '../assets/tech/HTML5.svg';
import css3Icon from '../assets/tech/CSS3.svg';
import jsIcon from '../assets/tech/JavaScript.svg';
import tsIcon from '../assets/tech/TypeScript.svg';
import reactIcon from '../assets/tech/React.svg';
import reduxIcon from '../assets/tech/Redux.svg';
import tailwindIcon from '../assets/tech/tailwind.png';
import dockerIcon from '../assets/tech/docker.png';
import figmaIcon from '../assets/tech/figma.png';
import gitIcon from '../assets/tech/git.png';
import threejsIcon from '../assets/tech/threejs.svg';
import mongodbIcon from '../assets/tech/mongodb.png';
import nodejsIcon from '../assets/tech/nodejs.png';
import awsIcon from '../assets/tech/aws.svg';
import openaiIcon from '../assets/tech/openai.svg';
import pythonIcon from '../assets/tech/python.svg';

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Full Stack Developer",
    icon: web,
  },
  {
    title: "React Native Developer",
    icon: mobile,
  },
  {
    title: "AI/ML Engineer",
    icon: backend,
  },
  {
    title: "CTO & Platform Engineer",
    icon: creator,
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html5Icon,
  },
  {
    name: "CSS 3",
    icon: css3Icon,
  },
  {
    name: "JavaScript",
    icon: jsIcon,
  },
  {
    name: "TypeScript",
    icon: tsIcon,
  },
  {
    name: "React JS",
    icon: reactIcon,
  },
  {
    name: "Redux Toolkit",
    icon: reduxIcon,
  },
  {
    name: "Tailwind CSS",
    icon: tailwindIcon,
  },
  {
    name: "Node JS",
    icon: nodejsIcon,
  },
  {
    name: "MongoDB",
    icon: mongodbIcon,
  },
  {
    name: "Three JS",
    icon: threejsIcon,
  },
  {
    name: "Git",
    icon: gitIcon,
  },
  {
    name: "Figma",
    icon: figmaIcon,
  },
  {
    name: "Docker",
    icon: dockerIcon,
  },
  {
    name: "AWS",
    icon: awsIcon,
  },
  {
    name: "OpenAI",
    icon: openaiIcon,
  },
  {
    name: "Python",
    icon: pythonIcon,
  },
];

const experiences = [
  {
    title: "Chief Technology Officer (CTO)",
    company_name: "Akula Quantum Imperial Private Limited",
    icon: "https://img.icons8.com/color/344/artificial-intelligence.png",
    iconBg: "#383E56",
    date: "April 2025 - Present",
    points: [
      "Orchestrated full-stack mobile application development using React Native and Node.js, architecting scalable solutions from concept to production deployment.",
      "Built intelligent mobile applications with React Native frontend and Node.js backend, serving 1k+ active users with 99.9% uptime.",
      "Established AWS EC2 infrastructure with streamlined CI/CD pipelines, reducing deployment time by 60% and ensuring zero-downtime releases.",
      "Connected 15+ third-party APIs including payment gateways, authentication services, and AI services, boosting app functionality by 200%.",
      "Designed microservices-based backend using Node.js and Express.js, handling 25k+ daily API requests with intelligent load balancing.",
      "Guided development team of 5+ engineers in AI-assisted development practices, increasing team productivity by 150% and code quality by 40%.",
    ],
  },
  {
    title: "Backend Developer",
    company_name: "Riverhouse Technologies",
    icon: "https://riverhousetechnologies.com/wp-content/uploads/2021/09/cropped-Riverhouse-Logo-Icon-Light-1.png",
    iconBg: "#E6DEDD",
    date: "April 2024 - March 2025",
    points: [
      "Crafted intelligent server-side applications using Node.js, Express.js, and OpenAI API integration, handling 50k+ monthly requests with 99.9% uptime.",
      "Streamlined DynamoDB queries and Redis caching with AI-assisted performance tuning, reducing API response time by 30% and improving database performance by 25%.",
      "Constructed microservices architecture with AWS Lambda and API Gateway, leveraging GitHub Copilot for 200% faster development and reducing infrastructure costs by 20%.",
      "Secured authentication systems using IAM Roles and KMS encryption, with intelligent threat detection ensuring zero security breaches.",
      "Coached 3 junior developers in AI-assisted development practices, improving code review turnaround by 40% and maintaining 95% code quality standards.",
    ],
  },
  {
    title: "Senior Frontend Developer (Web & Mobile)",
    company_name: "Simpact Online Services",
    icon: simpact,
    iconBg: "#383E56",
    date: "June 2023 - April 2024",
    points: [
      "Created AI-enhanced responsive web applications using React.js, TypeScript, and Bootstrap with ChatGPT-assisted development, serving 10k+ active users with 99.5% uptime.",
      "Unified intelligent RESTful APIs with frontend components, enabling smart real-time data updates and reducing page load times by 30%.",
      "Executed AI-driven performance optimization strategies, including automated code splitting and lazy loading, improving application speed by 40%.",
      "Partnered with cross-functional teams using AI tools for rapid prototyping, delivering user-centric solutions and increasing user satisfaction scores by 25%.",
    ],
  },
  {
    title: "Full Stack Developer Intern",
    company_name: "Skill-Lync",
    icon: skillync,
    iconBg: "#E6DEDD",
    date: "January 2022 - April 2022",
    points: [
      "Assembled AI-integrated blogging platform using Node.js, Express.js, and MongoDB with intelligent content suggestions, supporting 500+ users with real-time post management.",
      "Fashioned 'Keeper App' note management tool with React.js and intelligent search, featuring smart categorization and responsive design for 200+ daily active users.",
      "Acquired hands-on experience with AI-assisted RESTful API development and database management using SQL and MongoDB.",
    ],
  },
];

const testimonials = [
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

const projects = [
  {
    name: "Akula Quantum Mobile App",
    description:
      "Production-ready mobile application using React Native and Node.js, serving 1k+ active users with 99.9% uptime. Unified 15+ third-party APIs including payment gateways, authentication services, and AI services, enhancing app functionality by 200%.",
    tags: [
      {
        name: "react-native",
        color: "blue-text-gradient",
      },
      {
        name: "nodejs",
        color: "green-text-gradient",
      },
      {
        name: "aws",
        color: "pink-text-gradient",
      },
    ],
    image: yoom,
    source_code_link: "https://github.com/vishal2819",
  },
  {
    name: "Yoom Meeting App",
    description:
      "Intelligent video conferencing platform using Next.js, TypeScript, and OpenAI integration, replicating Zoom's core features for 100+ concurrent participants with AI-driven features including real-time transcription and smart meeting summaries.",
    tags: [
      {
        name: "nextjs",
        color: "blue-text-gradient",
      },
      {
        name: "typescript",
        color: "green-text-gradient",
      },
      {
        name: "openai",
        color: "pink-text-gradient",
      },
    ],
    image: yoom,
    source_code_link: "https://github.com/vishal2819/vs-zoom_clone",
  },
  {
    name: "Truleague - AI Communication Platform",
    description:
      "Intelligent platform for prospective students to connect with institutions using AI-powered matching algorithms, facilitating 500+ monthly interactions with AI-integrated RESTful APIs and PostgreSQL with vector search capabilities.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "postgresql",
        color: "green-text-gradient",
      },
      {
        name: "ai-ml",
        color: "pink-text-gradient",
      },
    ],
    image: tripguide,
    source_code_link: "https://github.com/vishal2819",
  },
];

export { services, technologies, experiences, testimonials, projects };
