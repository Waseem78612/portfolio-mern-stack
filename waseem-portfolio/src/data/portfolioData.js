import photo from "../assets/photo.jpg";

export const portfolioData = {
  name:     "Waseem Sajjad",
  role:     "Frontend Developer",
  tagline:  "Building real-world React projects from Pakistan 🇵🇰",
  photo,
  location: "Pakistan 🇵🇰",
  email:    "waeeemmuhammad37@gmail.com",

  // GitHub — profile & all repos
  github:      "https://github.com/Waseem78612",
  githubRepos: "https://github.com/Waseem78612?tab=repositories",

  about:
    "I'm a passionate frontend developer specialising in React and modern web technologies. " +
    "I love crafting performant, accessible, and visually compelling interfaces that solve real problems. " +
    "Currently expanding my skills into full-stack development with Node.js, Express, and MongoDB.",

  skills: [
    "React", "JavaScript (ES6+)", "Tailwind CSS", "Vite",
    "React Router", "Node.js", "Express", "MongoDB",
    "REST APIs", "JWT Auth", "Cloudinary", "Git & GitHub",
  ],

  projects: [
    {
      id:    1,
      title: "React Router App",
      description:
        "A multi-page React application demonstrating dynamic routing, nested routes, and protected navigation built with React Router v6.",
      tags:   ["React", "React Router v6", "Vite", "Tailwind CSS"],
      live:   "https://react-router-es0.pages.dev/",
      github: "https://github.com/Waseem78612/react-router",
      color:  "#7C3AED",
      emoji:  "🧭",
    },
    {
      id:    2,
      title: "Waseem Portfolio",
      description:
        "Personal portfolio deployed on Cloudflare Workers — showcasing projects, skills, and full-stack capabilities with a sleek dark design system.",
      tags:   ["React", "Vite", "Tailwind CSS", "Cloudflare Workers"],
      live:   "https://waseem-portfolio.waeeemmuhammad37.workers.dev/",
      github: "https://github.com/Waseem78612/waseem-portfolio",
      color:  "#0EA5E9",
      emoji:  "🌐",
    },
    {
      id:    3,
      title: "Product Store",
      description:
        "A full-featured product store with CRUD operations, Cloudinary image uploads, and a responsive grid layout powered by React and a REST API.",
      tags:   ["React", "Node.js", "MongoDB", "Cloudinary"],
      live:   "https://product-store-92u.pages.dev/",
      github: "https://github.com/Waseem78612/product-store",
      color:  "#10B981",
      emoji:  "🛍️",
    },
  ],
};
