
import Link from "next/link";

// Definišemo strukturu podataka za svaki projekat.
type Project = {
  title: string;
  status: string;
  description: string;
  technologies: string[];
  preview: string;
  github?: string;
};

// Projekti na kojima smo već radili.
const currentProjects: Project[] = [
  {
    title: "Personal Developer Portfolio",
    status: "Current Project",
    description:
      "My personal website built with Next.js, React, TypeScript, and Tailwind CSS. I use it to practice component design, responsive interfaces, and making my work easier to explore.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
    ],
    preview: "portfolio",
    github: "https://github.com/SefkaNeziri/Portfolio",
  },
  {
    title: "Fancy Smart Parking",
    status: "Academic Team Project",
    description:
      "A university team project exploring a parking-management system with multiple client applications and communication between services. My individual contributions and technical details will be documented here.",
    technologies: [
      "Software Architecture",
      "Teamwork",
      "APIs",
    ],
    preview: "parking",
  },
];

// Ideje koje planiramo da razvijamo.
const plannedProjects: Project[] = [
  {
    title: "AI Study Assistant",
    status: "Planned Concept",
    description:
      "A study companion designed to help students understand learning materials, practice with quizzes, and prepare for exams. The plan includes clear explanations and source-grounded answers.",
    technologies: [
      "React",
      "TypeScript",
      "Python",
      "AI API",
    ],
    preview: "study",
  },
  {
    title: "Smart Family Planner",
    status: "Planned Concept",
    description:
      "One organized space for family tasks, weekly meals, shopping lists, and everyday planning, with an approachable interface.",
    technologies: [
      "React",
      "C#",
      ".NET",
      "PostgreSQL",
    ],
    preview: "family",
  },
  {
    title: "AI E-commerce Assistant",
    status: "Planned Concept",
    description:
      "An online shopping assistant concept for exploring products, asking useful questions, and comparing recommendations within a web application.",
    technologies: [
      "Next.js",
      "TypeScript",
      "REST API",
      "AI API",
    ],
    preview: "shop",
  },
  {
    title: "Islamic Learning & Lifestyle App",
    status: "Early Concept",
    description:
      "A calm, interactive app idea combining learning tools, personal routines, and family-friendly activities. Content and religious references will need careful verification during development.",
    technologies: [
      "Mobile UX",
      "Interactive Learning",
      "App Design",
    ],
    preview: "learning",
  },
];

// Pravimo jednostavnu vizuelnu ilustraciju projekta.
// Ne predstavljamo je kao sliku gotove aplikacije.
function ConceptPreview({
  variant,
}: {
  variant: string;
}) {
  const previews: Record<
    string,
    { icon: string; label: string }
  > = {
    portfolio: {
      icon: "</>",
      label: "Developer Portfolio",
    },
    parking: {
      icon: "P",
      label: "Smart Parking",
    },
    study: {
      icon: "?",
      label: "Study Dashboard",
    },
    family: {
      icon: "✓",
      label: "Family Overview",
    },
    shop: {
      icon: "◈",
      label: "Product Explorer",
    },
    learning: {
      icon: "✦",
      label: "Learning Space",
    },
  };

  const preview = previews[variant];

  return (
    <div className="relative flex h-48 items-center justify-center overflow-hidden bg-linear-to-br from-[#F0D8D2] via-[#F8EEE9] to-[#DCC4BB]">

      {/* Dekorativni krugovi. */}
      <div
        aria-hidden="true"
        className="absolute -right-12 -top-16 h-48 w-48 rounded-full bg-white/35"
      />

      <div
        aria-hidden="true"
        className="absolute -bottom-20 -left-8 h-48 w-48 rounded-full bg-[#D6ABA3]/40"
      />

      {/* Mala ilustracija ekrana aplikacije. */}
      <div className="relative w-4/5 max-w-sm rounded-2xl border border-white/80 bg-white/85 p-4 shadow-xl">

        <div className="mb-4 flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#C9AAA4]" />
          <span className="h-2 w-2 rounded-full bg-[#E8D6D0]" />
          <span className="h-2 w-2 rounded-full bg-[#E8D6D0]" />
        </div>

        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#E8D6D0] text-xl font-bold text-[#8F6863]">
            {preview.icon}
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-[#654B47]">
              {preview.label}
            </p>

            <div className="mt-2 h-2 w-4/5 rounded-full bg-[#EAD8D2]" />
            <div className="mt-2 h-2 w-3/5 rounded-full bg-[#F1E4DF]" />
          </div>
        </div>
      </div>
    </div>
  );
}

// Jedna komponenta prikazuje jednu projektnu karticu.
function ProjectCard({
  project,
}: {
  project: Project;
}) {
  return (
    <article className="overflow-hidden rounded-[28px] border border-[#E7D8D3] bg-[#FFF9F7] shadow-sm transition-transform hover:-translate-y-1">

      <ConceptPreview variant={project.preview} />

      <div className="p-6 md:p-7">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#A77D77]">
          {project.status}
        </p>

        <h3 className="mt-3 text-2xl font-semibold text-[#4E403D]">
          {project.title}
        </h3>

        <p className="mt-4 leading-7 text-[#6B5B57]">
          {project.description}
        </p>

        {/* Tehnologije povezane sa projektom. */}
        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-[#F1E4DF] px-3 py-1.5 text-xs text-[#7B5E57]"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* GitHub link postoji samo za dostupne repozitorijume. */}
        {project.github && (
          <Link
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block font-semibold text-[#8F6863] underline-offset-4 hover:underline"
          >
            View Source on GitHub
          </Link>
        )}
      </div>
    </article>
  );
}

// Glavna sekcija sa projektima.
export default function Projects() {
  return (
    <section
      id="projects"
      className="scroll-mt-28 bg-[#F4EAE6] px-6 py-24 md:px-12"
    >
      <div className="mx-auto max-w-7xl">

        <p className="text-sm font-semibold uppercase tracking-widest text-[#A77D77]">
          My Work
        </p>

        <h2 className="mt-3 text-4xl font-semibold text-[#4E403D] md:text-5xl">
          Projects & Ideas
        </h2>

        <p className="mt-5 max-w-3xl text-lg leading-8 text-[#6B5B57]">
          A mix of work I have contributed to and ideas
          I want to turn into working applications.
          I clearly mark projects that are still
          in the planning stage.
        </p>

        {/* Postojeći projekti. */}
        <h3 className="mt-12 text-2xl font-semibold text-[#5C4B47]">
          Current & Academic Work
        </h3>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {currentProjects.map((project) => (
            <ProjectCard
              key={project.title}
              project={project}
            />
          ))}
        </div>

        {/* Planirane aplikacije. */}
        <h3 className="mt-16 text-2xl font-semibold text-[#5C4B47]">
          On My Roadmap
        </h3>

        <p className="mt-3 max-w-3xl text-[#6B5B57]">
          These are planned concepts, not completed
          or deployed applications.
        </p>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {plannedProjects.map((project) => (
            <ProjectCard
              key={project.title}
              project={project}
            />
          ))}
        </div>

        {/* Link ka svim GitHub repozitorijumima. */}
        <Link
          href="https://github.com/SefkaNeziri"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-block font-semibold text-[#8F6863] underline-offset-4 hover:underline"
        >
          Explore More on GitHub
        </Link>
      </div>
    </section>
  );
}
