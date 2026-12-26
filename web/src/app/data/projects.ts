
// Definišemo strukturu podataka za svaki projekat.
export type Project = {
  slug: string;
  title: string;
  status: string;
  category: string;
  description: string;
  goal: string;
  contribution: string;
  technologies: string[];
  images: string[];
  github?: string;
  demo?: string;
};

// Podaci o projektima koje prikazujemo na sajtu.
export const projects: Project[] = [
  {
    slug: "developer-portfolio",
    title: "Personal Developer Portfolio",
    status: "In Development",
    category: "Personal Project",
    description:
      "My personal portfolio built with Next.js, React, TypeScript, and Tailwind CSS.",
    goal:
      "To present my skills, experience, and projects through a professional and responsive website.",
    contribution:
      "I planned the website structure, selected the design direction, and developed reusable components.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
    ],
    images: [],
    github: "https://github.com/SefkaNeziri/Portfolio",
  },
  {
    slug: "fancy-smart-parking",
    title: "Fancy Smart Parking",
    status: "Academic Team Project",
    category: "Software Engineering",
    description:
      "A university team project exploring a smart parking management system.",
    goal:
      "To apply software engineering concepts to a parking management solution.",
    contribution:
      "My specific contributions will be documented after reviewing the project materials.",
    technologies: [
      "Software Engineering",
      "System Design",
      "Teamwork",
    ],
    images: [],
  },
  {
    slug: "ai-study-assistant",
    title: "AI Study Assistant",
    status: "Planned Concept",
    category: "AI & Education",
    description:
      "An AI-supported learning application designed to help students study and prepare for exams.",
    goal:
      "To organize learning materials, practice quizzes, and explanations in one application.",
    contribution:
      "Concept planning. Implementation is planned.",
    technologies: [
      "React",
      "TypeScript",
      "Python",
      "AI API",
    ],
    images: [],
  },
  {
    slug: "smart-family-planner",
    title: "Smart Family Planner",
    status: "Planned Concept",
    category: "Full-Stack Development",
    description:
      "An application concept for organizing family tasks, meals, and shopping.",
    goal:
      "To simplify daily planning through a practical digital tool.",
    contribution:
      "Concept planning. Implementation is planned.",
    technologies: [
      "React",
      "C#",
      ".NET",
      "PostgreSQL",
    ],
    images: [],
  },
  {
    slug: "ai-ecommerce-assistant",
    title: "AI E-commerce Assistant",
    status: "Planned Concept",
    category: "AI & Full-Stack Development",
    description:
      "An AI shopping assistant concept for exploring products and useful recommendations.",
    goal:
      "To explore AI integration within an e-commerce application.",
    contribution:
      "Concept planning. Implementation is planned.",
    technologies: [
      "Next.js",
      "TypeScript",
      "REST API",
      "AI API",
    ],
    images: [],
  },
  {
    slug: "islamic-learning-app",
    title: "Islamic Learning & Lifestyle App",
    status: "Early Concept",
    category: "Educational Application",
    description:
      "A family-friendly application concept combining educational content and helpful daily routines.",
    goal:
      "To build an engaging and accessible learning experience.",
    contribution:
      "Concept planning. Implementation is planned.",
    technologies: [
      "Application Design",
      "Interactive Learning",
      "UX",
    ],
    images: [],
  },
];
