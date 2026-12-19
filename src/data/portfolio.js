// Single source of truth for the portfolio content.
// Edit this file to update links, projects, skills or experience.

const BASE = import.meta.env.BASE_URL;
export const asset = (path) => `${BASE}${path.replace(/^\//, "")}`;

export const profile = {
  name: "Abdelrahman Ahmed",
  role: "Front-End Developer",
  location: "Egypt",
  email: "abdoahmed8959@gmail.com",
  phone: "01227955020",
  cvUrl: asset("Abdelrahman_Ahmed_Mohamed.pdf"),
  cvFileName: "Abdelrahman_Ahmed_Frontend_CV.pdf",
  photo: asset("Images/Abdo Ahmed.png"),
  formspree: "https://formspree.io/f/mblzrdew",
};

export const socials = [
  { id: "github", label: "GitHub", href: "https://github.com/abdoo-ahmed" },
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/abdo-ahmed-96532a2ab/" },
  { id: "whatsapp", label: "WhatsApp", href: "https://wa.me/201227955020" },
  { id: "facebook", label: "Facebook", href: "https://www.facebook.com/abd.elrahman.ahmed.271204" },
  { id: "email", label: "Email", href: "mailto:abdoahmed8959@gmail.com" },
  { id: "phone", label: "Phone", href: "tel:01227955020" },
];

export const navItems = ["Home", "About", "Skills", "Projects", "Experience", "Contact"];

export const skillGroups = [
  { title: "Languages", items: ["HTML", "CSS", "JavaScript"] },
  { title: "Frameworks & Libraries", items: ["React", "Tailwind", "Bootstrap", "jQuery"] },
  { title: "Tools & Workflow", items: ["Git", "GitHub", "Teamwork"] },
];

export const projects = [
  {
    title: "Basket E-commerce",
    badge: "Team project",
    description:
      "Team-built online store with product listing, product details and cart management.",
    tags: ["React", "Redux Toolkit", "React Query", "Tailwind"],
    image: asset("Images/Screenshot 2025-09-15 201701.png"),
    code: "https://github.com/ecommerce-dev-team/Ecommerce-website",
    live: "https://exquisite-pie-e9b866.netlify.app/",
  },
  {
    title: "Admin Dashboard",
    description: "Data-rich admin panel with charts, a calendar, data grids and forms.",
    tags: ["React", "MUI", "Nivo Charts", "React Router"],
    image: asset("Images/Screenshot 2025-09-15 203133.png"),
    code: "https://github.com/abdoo-ahmed/DashBoard",
    live: "https://chic-ganache-dec62c.netlify.app",
  },
  {
    title: "Yummy — Food App",
    description: "Food & recipes app with API data fetching, caching and routing.",
    tags: ["React", "React Query", "Tailwind", "Axios"],
    image: asset("Images/Screenshot 2025-11-01 070126.png"),
    code: "https://github.com/abdoo-ahmed/Yummy",
    live: "https://incandescent-frangipane-ce578b.netlify.app/",
  },
  {
    title: "FreshCart E-commerce",
    description: "Shopping app with authentication, cart and validated forms.",
    tags: ["React", "Bootstrap", "Formik + Yup", "React Query"],
    image: asset("Images/Screenshot 2025-09-15 202842.png"),
    code: "https://github.com/abdoo-ahmed/E-commerc-App",
    live: "https://bright-liger-da2b44.netlify.app",
  },
  {
    title: "Dunkin Donuts Clone",
    description: "Animated multi-page brand website recreation.",
    tags: ["React", "Bootstrap", "AOS"],
    image: asset("Images/Screenshot 2025-09-15 203452.png"),
    code: "https://github.com/abdoo-ahmed/Donuts_WebMaster",
    live: "https://abdoo-ahmed.github.io/Donuts_WebMaster",
  },
  {
    title: "Weather App",
    description: "Weather forecast app built with vanilla JavaScript.",
    tags: ["JavaScript", "HTML", "CSS"],
    image: asset("Images/Screenshot 2025-09-15 203954.png"),
    code: "https://github.com/abdoo-ahmed/weather",
    live: "https://abdoo-ahmed.github.io/weather",
  },
  {
    title: "Products Management System",
    description: "Product CRUD manager with search, built with vanilla JavaScript.",
    tags: ["JavaScript", "HTML", "CSS"],
    image: asset("Images/Screenshot 2025-09-15 204340.png"),
    code: "https://github.com/abdoo-ahmed/Products-management-system",
    live: "https://abdoo-ahmed.github.io/Products-management-system",
  },
  {
    title: "Movies App",
    description: "Movie browsing app with a responsive Bootstrap layout.",
    tags: ["JavaScript", "Bootstrap"],
    image: asset("Images/Screenshot 2025-09-15 204629.png"),
    code: "https://github.com/abdoo-ahmed/Movies",
    live: "https://abdoo-ahmed.github.io/Movies",
  },
  {
    title: "Solar Company Landing Page",
    description: "Responsive landing page for a solar energy company.",
    tags: ["HTML", "CSS", "SCSS"],
    image: asset("Images/Screenshot 2025-09-15 204912.png"),
    code: "https://github.com/abdoo-ahmed/Solar-Company-Landing-Page",
    live: "https://abdoo-ahmed.github.io/Solar-Company-Landing-Page",
  },
];

export const experiences = [
  {
    role: "Frontend Developer Intern",
    company: "Webmaster Company",
    tags: ["React", "Tailwind", "Bootstrap", "Git", "Agile"],
    points: [
      "Completed an intensive training program focused on React.js, JavaScript, and modern frontend technologies.",
      "Collaborated with a team of 6 developers to deliver 3 production-ready projects within deadlines, improving teamwork and Agile workflow skills.",
      "Contributed to designing and implementing responsive UIs with React, Bootstrap, and Tailwind CSS.",
      "Gained hands-on experience with Git, GitHub, and team-based Agile workflow.",
      "Resolved 20+ frontend bugs and enhanced communication through daily Agile standups.",
    ],
  },
];

export const stats = [
  { value: `${projects.length}+`, label: "Projects shipped" },
  { value: "20+", label: "Bugs resolved" },
  { value: `${skillGroups.reduce((n, g) => n + g.items.length, 0)}`, label: "Technologies" },
];
