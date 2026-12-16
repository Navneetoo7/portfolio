import ghobashLogo from "../images/companies/ghobash.png";
import mindsquareLogo from "../images/companies/mindsquare.png";
import tapupLogo from "../images/companies/tapup.png";

export const Bio = {
  name: "Navneet Chaurasiya",
  headline: "AI Full Stack Developer, specialised in backend & AI systems",
  eyebrow: "Dubai, UAE • Open to Full Stack / Backend Lead roles",
  description:
    "I'm Navneet Chaurasiya, a Full Stack Developer in Dubai with 6+ years building enterprise web platforms end to end — React/Next.js on the front, NestJS/Node.js, PostgreSQL and Redis at the core, and production AI/RAG assistants on top. My systems have served 60,000+ daily users and cut service calls by 40%.",
  proofStats: [
    { value: "60,000+", label: "daily users" },
    { value: "40%", label: "fewer service calls" },
    { value: "99.9%", label: "email delivery reliability" },
    { value: "4", label: "enterprise apps integrated" },
  ],
  email: "navneetjustin@gmail.com",
  phone: "+971 502124698",
  phoneTel: "+971502124698",
  location: "Dubai, UAE",
  notice: "30 days' notice",
  visa: "UAE employee visa",
  relocate: "Open to relocate in UAE",
  github: "https://github.com/Navneetoo7",
  // public/Navneet-Chaurasiya-Backend-Tech-Lead-Resume.pdf (+ alias Navneet_Chaurasiya_Resume.pdf)
  resume: `${process.env.PUBLIC_URL || ""}/Navneet-Chaurasiya-Backend-Tech-Lead-Resume.pdf`,
  linkedin: "https://www.linkedin.com/in/navneetoo7/",
};

export const skills = [
  {
    title: "Backend",
    skills: [
      {
        name: "TypeScript",
        image:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
      },
      {
        name: "Node.js",
        image:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
      },
      {
        name: "NestJS",
        image:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nestjs/nestjs-original.svg",
      },
      {
        name: "Express.js",
        image:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
        darkInvert: true,
      },
      {
        name: "Python",
        image:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
      },
      {
        name: "FastAPI",
        image:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg",
      },
      {
        name: "Microservices",
        image: null,
        textOnly: true,
      },
      {
        name: "gRPC",
        image: null,
        textOnly: true,
      },
      {
        name: "Kong API Gateway",
        image: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/kong.svg",
        darkInvert: true,
      },
      {
        name: "Bull Queue",
        image:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg",
      },
      {
        name: "RabbitMQ",
        image:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/rabbitmq/rabbitmq-original.svg",
      },
      {
        name: "Socket.IO",
        image: "https://socket.io/images/logo.svg",
        darkInvert: true,
      },
      {
        name: "System Design",
        image: null,
        textOnly: true,
      },
      {
        name: "Jest",
        image:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jest/jest-plain.svg",
      },
    ],
  },
  {
    title: "Frontend / Mobile",
    skills: [
      {
        name: "TypeScript",
        image:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
      },
      {
        name: "React",
        image:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      },
      {
        name: "Next.js",
        image:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
      },
      {
        name: "Angular",
        image:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg",
      },
      {
        name: "React Native",
        image:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      },
      {
        name: "Redux",
        image:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg",
      },
      {
        name: "Tailwind CSS",
        image: "https://icon.icepanel.io/Technology/svg/Tailwind-CSS.svg",
      },
    ],
  },
  {
    title: "AI & Automation",
    skills: [
      {
        name: "LangChain",
        image: "https://cdn.simpleicons.org/langchain/1C3C3C",
      },
      {
        name: "OpenAI",
        image:
          "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/openai.svg",
        darkInvert: true,
      },
      {
        name: "RAG",
        image:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
      },
      {
        name: "Vector Databases",
        image:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
      },
      {
        name: "Microsoft Teams Bots",
        image:
          "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/microsoftteams.svg",
      },
    ],
  },
  {
    title: "Databases & Cache",
    skills: [
      {
        name: "PostgreSQL",
        image:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
      },
      {
        name: "MySQL",
        image:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
      },
      {
        name: "MongoDB",
        image:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
      },
      {
        name: "Redis",
        image:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg",
      },
    ],
  },
  {
    title: "DevOps & Cloud",
    skills: [
      {
        name: "Docker",
        image:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
      },
      {
        name: "AWS",
        image:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg",
      },
      {
        name: "Azure",
        image:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg",
      },
      {
        name: "Cloudflare",
        image:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cloudflare/cloudflare-original.svg",
      },
      {
        name: "CI/CD",
        image:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
        darkInvert: true,
      },
      {
        name: "Git",
        image:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
      },
    ],
  },
];

// Weakly evidenced on this page — listed separately, not as primary chips
export const alsoWorkedWith = ["Go", "Kafka", "GraphQL"];

export const experiences = [
  {
    id: 0,
    img: ghobashLogo,
    role: "Full Stack Developer",
    company: "Ghobash Group",
    date: "June 2025 - Present",
    desc: "Enterprise automation, AI chatbots, FinTech, and system integration — Dubai, UAE.",
    // TODO: Confirm team size / services owned at Ghobash for Scope line
    scope:
      "Production RAG assistants, enterprise automation hub, and Azure-backed reliability systems.",
    points: [
      "Owned AskIT, a production RAG IT support assistant on Microsoft Teams that answers from IT knowledge docs and guides self-service troubleshooting.",
      "Designed Motadata ITSM ticket drafting from AskIT with correct catalog, category, and sub-category when self-help is not enough.",
      "Led delivery of an enterprise management hub unifying Adrenalin HR, SmartRecruiters, Ad hoc Requests, Visa Management, and Asset Issuance — 4 enterprise applications integrated.",
      "Designed NestJS microservices with gRPC and Kong API Gateway plus a Next.js frontend for cross-department workflows.",
      "Engineered an automated email service with Node.js, Redis, Bull Queue, and Azure — achieving 99.9% delivery reliability.",
      "Built an AI-powered HR Bot for policy Q&A, leave applications, balances, and request tracking.",
      "Built a FastAPI pricing/analytics dashboard and an Express.js Oracle ERP barcode invoice download flow.",
    ],
    skills: [
      "NestJS",
      "Next.js",
      "LangChain",
      "RAG",
      "OpenAI",
      "PostgreSQL",
      "Redis",
      "Bull Queue",
      "gRPC",
      "Kong",
      "FastAPI",
      "Azure",
      "Docker",
    ],
  },
  {
    id: 1,
    img: "https://www.google.com/s2/favicons?domain=voizzit.com&sz=128",
    role: "Full Stack Developer",
    company: "Voizzit Information Technology LLC",
    date: "February 2024 - June 2025",
    desc: "OTT platform, EdTech, and AI-powered applications — Dubai, UAE.",
    scope: "Backend microservices for OTT CMS and AI EdTech features on an 18-member international team.",
    points: [
      "Architected NestJS, PostgreSQL, and Bull Queue microservices for a scalable OTT content management system.",
      "Integrated OCR (Tesseract.js) and text-to-speech (ElevenLabs) for audiobook delivery.",
      "Built real-time Socket.IO features and payment gateway integrations.",
      "Developed an AI-powered story creation feature for parents and children to co-create books.",
      "Conducted code reviews across TypeScript, React, Node.js, MySQL, Docker, Redis, and RabbitMQ.",
    ],
    skills: [
      "NestJS",
      "TypeScript",
      "PostgreSQL",
      "Bull Queue",
      "Redis",
      "RabbitMQ",
      "Docker",
      "React",
    ],
  },
  {
    id: 2,
    img: mindsquareLogo,
    role: "Full Stack Developer",
    company: "MindSquare | Reliance Industries Limited",
    date: "September 2023 - February 2024",
    desc: "Oil and energy domain applications — Mumbai, India.",
    // TODO: Add Scope line if service ownership / business-unit count can be confirmed
    points: [
      "Developed a microservice subscription portal with token-secured access for internal business units (TypeScript, Angular, Node.js, MySQL).",
      "Built a maintenance management application for oil and gas equipment with multi-level approvals.",
      "Implemented an equipment risk assessment engine to support maintenance scheduling.",
    ],
    skills: ["TypeScript", "Angular", "Node.js", "MySQL"],
  },
  {
    id: 3,
    img: "https://www.google.com/s2/favicons?domain=oneture.com&sz=128",
    role: "Software Engineer",
    company: "Oneture Technologies",
    date: "February 2022 - March 2023",
    desc: "Banking and FinTech ATM operations — Mumbai, India.",
    scope: "ATM operations platforms serving 60,000+ daily users across multiple banks.",
    points: [
      "Owned ATM operations management applications serving 60,000+ daily users across multiple banks.",
      "Delivered workflow improvements that reduced service calls by 40%.",
      "Led development of a security-focused Angular web app for ATM monitoring, maintenance scheduling, and access control.",
      "Integrated React Native bridging for Securam ATM lock open/close in the U.S.",
    ],
    skills: [
      "TypeScript",
      "React Native",
      "Angular",
      "React",
      "Redux",
      "Node.js",
    ],
  },
  {
    id: 4,
    img: tapupLogo,
    role: "Full Stack Developer",
    company: "Tapup",
    date: "November 2020 - February 2022",
    desc: "E-commerce, hospitality, and caregiving services — Mumbai, India.",
    points: [
      "Developed an e-commerce platform with product, cart, and order flows across web and mobile.",
      "Built a social networking application with feeds, rooms, and engagement features for hospitality and services users.",
      "Created a cross-platform caregiving services application using React Native and Node.js.",
      "Shipped production features with TypeScript, React Native, React, Next.js, Redux, Context API, Node.js, and Django.",
    ],
    skills: [
      "React Native",
      "Next.js",
      "Redux",
      "Node.js",
      "Django",
      "TypeScript",
    ],
  },
];

export const projects = [
  {
    id: 0,
    title: "AskIT — AI IT Support Assistant",
    role: "Backend / AI owner",
    // TODO: Confirm year range if different from Ghobash tenure (2025–present)
    year: "2025–Present",
    problem:
      "Employees needed faster IT self-service and accurately filed support tickets.",
    built:
      "Owned a Microsoft Teams RAG assistant over IT knowledge docs, with Motadata ITSM drafting, password-reset flows (per policy), and in-chat ticket tracking.",
    // TODO: Add AskIT usage metrics (users, tickets diverted) when available
    result: null,
    confidential: true,
    tags: ["LangChain", "RAG", "OpenAI", "Microsoft Teams", "Motadata"],
  },
  {
    id: 1,
    title: "AI HR Bot",
    role: "Backend / AI owner",
    year: "2025–Present",
    problem:
      "HR policy questions and leave workflows created ticket and email load.",
    built:
      "Built an AI HR assistant for policy Q&A, leave applications (annual, sick, and other types), balance checks, and request status tracking.",
    // TODO: Add HR Bot usage metrics when available
    result: null,
    confidential: true,
    tags: ["LangChain", "OpenAI", "RAG", "Microsoft Teams"],
  },
  {
    id: 2,
    title: "Enterprise Automation Hub",
    role: "Backend lead contributor",
    year: "2025–Present",
    problem:
      "HR, recruitment, finance, and operations workflows were fragmented across tools.",
    built:
      "Led delivery of a NestJS microservices hub (gRPC, Kong API Gateway) with a Next.js frontend unifying Adrenalin, SmartRecruiters, Ad hoc Requests, Visa Management, and Asset Issuance.",
    result: "4 enterprise applications integrated into one platform.",
    confidential: false,
    tags: ["NestJS", "gRPC", "Kong API Gateway", "Next.js", "PostgreSQL"],
  },
  {
    id: 3,
    title: "ATM Operations Platform",
    role: "Software Engineer",
    year: "2022–2023",
    problem:
      "Banks needed reliable day-to-day ATM operations tooling at high scale.",
    built:
      "Developed mobile and web ATM operations apps, including a security-focused Angular console and React Native Securam lock bridging.",
    result: "60,000+ daily users; 40% fewer service calls.",
    confidential: false,
    tags: ["TypeScript", "React Native", "Angular", "Redux", "Node.js"],
  },
  {
    id: 4,
    title: "Automated Enterprise Email Service",
    role: "Backend owner",
    year: "2025–Present",
    problem:
      "Nightly billing summaries needed reliable, scheduled email delivery with large attachments.",
    built:
      "Engineered a Node.js + Redis + Bull Queue service on Azure with Blob Storage and Communication Services, including retries and fault-tolerant handling.",
    result: "99.9% email delivery reliability.",
    confidential: false,
    tags: ["Node.js", "Redis", "Bull Queue", "Azure"],
  },
  {
    id: 5,
    title: "OTT Content Management System",
    role: "Full Stack Developer",
    year: "2024–2025",
    problem:
      "An international team needed scalable content delivery with AI-assisted media features.",
    built:
      "Architected NestJS/PostgreSQL/Bull Queue microservices and integrated OCR + ElevenLabs TTS for audiobooks.",
    result:
      // TODO: Add OTT scale metrics if shareable
      "Shipped as part of an 18-member international engineering team.",
    confidential: false,
    tags: ["NestJS", "PostgreSQL", "Bull Queue", "Tesseract.js", "ElevenLabs"],
  },
];

export const education = [
  {
    id: 0,
    img: "https://image-static.collegedunia.com/public/college_data/images/logos/1709543727PHCETLogo21.png?h=71.17&w=71.17&mode=stretch",
    school: "Mumbai University — MES Pillai HOC College of Engineering",
    date: "2020",
    desc: "Bachelor of Engineering in Computer Engineering — software development and systems design foundation.",
    degree: "B.E. in Computer Engineering",
    primary: true,
  },
  {
    id: 1,
    img: "https://www.vidyavision.com/CollegeUploads/Logos/2017-20-11-15-03-27_VIT.png",
    school: "MSBTE — Vidyalankar Polytechnic",
    date: "2017",
    desc: "Diploma in Computer Engineering — programming and computer systems foundation.",
    degree: "Diploma in Computer Engineering",
    primary: false,
  },
];

export const leadership = {
  architecture: [
    "Designed NestJS microservices with gRPC and Kong API Gateway for the enterprise automation hub.",
    "Architected event-driven OTT backend services with NestJS, PostgreSQL, and Bull Queue.",
    // TODO: List named services owned (Auth, Manager Core, SR Service, etc.) and ownership boundaries
  ],
  // Merged mentoring + stakeholders so cards are not one-bullet sparse.
  collaboration: [
    "Conducted code reviews and maintained high code quality on the Voizzit international team.",
    "Delivered enterprise automation integrating HR, recruitment, finance, and operations workflows across 4 applications.",
    // TODO: Add mentoring scope (juniors coached, review cadence) when available
    // TODO: Add stakeholder forums / product partners if shareable
  ],
  reliability: [
    "Engineered an automated email service with scheduling, retries, and fault-tolerant handling — 99.9% delivery reliability.",
    "Helped ship ATM operations platforms serving 60,000+ daily users and reducing service calls by 40%.",
    // TODO: Add on-call / incident ownership examples when available
  ],
};
