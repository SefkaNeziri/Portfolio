
// Grupisanje tehnologija po oblastima.
const groups = [
  {
    title: "Programming Languages",
    skills: [
      "JavaScript",
      "Java",
      "C#",
      "Python",
      "SQL",
    ],
  },
  {
    title: "Web Development",
    skills: [
      "HTML",
      "CSS",
      "Responsive Design",
      "REST APIs",
    ],
  },
  {
    title: "Software & Databases",
    skills: [
      "Object-Oriented Programming",
      "Software Design",
      "PostgreSQL",
      "MySQL",
      "Git",
      "GitHub",
    ],
  },
  {
    title: "Teamwork",
    skills: [
      "Agile",
      "Scrum",
      "Documentation",
      "Communication",
    ],
  },
  {
    title: "Currently Exploring",
    skills: [
      "TypeScript",
      "React",
      "Next.js",
      "AI Integration",
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-28 bg-[#F4EAE6] px-6 py-20 md:px-12"
    >
      <div className="mx-auto max-w-7xl">

        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#A77D77]">
          Technologies & Tools
        </p>

        <h2 className="text-4xl font-semibold text-[#4E403D] md:text-5xl">
          What I&apos;m learning and building with
        </h2>

        <p className="mt-5 max-w-3xl leading-8 text-[#6B5B57]">
          These are tools and concepts I&apos;ve encountered
          through university, teaching, and personal projects.
          I&apos;m continuing to develop my confidence
          with newer frameworks.
        </p>

        {/* Pravimo kartice iz niza podataka. */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {groups.map((group) => (
            <div
              key={group.title}
              className="rounded-[28px] border border-[#E7D8D3] bg-[#FFF9F7] p-6 shadow-sm"
            >
              <h3 className="text-xl font-semibold text-[#5C4B47]">
                {group.title}
              </h3>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-[#F3E3DE] px-3 py-2 text-sm text-[#7B5E57]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
