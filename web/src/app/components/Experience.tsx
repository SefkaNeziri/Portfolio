
// Zajednički stil za kartice.
const cardStyle =
  "rounded-[30px] border border-[#E7D8D3] bg-[#FFF9F7] p-7 shadow-sm md:p-8";

export default function Experience() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-7xl scroll-mt-28 px-6 py-20 md:px-12"
    >
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#A77D77]">
        My Journey
      </p>

      <h2 className="text-4xl font-semibold text-[#4E403D] md:text-5xl">
        Experience & Education
      </h2>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">

        {/* Prva kartica: iskustvo. */}
        <div className={cardStyle}>
          <p className="text-sm font-semibold uppercase tracking-widest text-[#A77D77]">
            Experience
          </p>

          <h3 className="mt-4 text-2xl font-semibold text-[#5C4B47]">
            Volunteer Web Development Instructor
          </h3>

          <p className="mt-2 text-[#8A756F]">
            ReDI School of Digital Integration
            {" · "}April–December 2026
          </p>

          <p className="mt-5 leading-8 text-[#6B5B57]">
            I helped learners understand JavaScript,
            HTML, and CSS through practical exercises.
            This experience taught me to explain
            technical ideas clearly and adapt to
            different ways of learning.
          </p>

          {/* Sertifikat koji si dobila u decembru. */}
          <p className="mt-4 rounded-xl bg-[#F1E4DF] px-4 py-3 text-sm text-[#7B5E57]">
            Volunteer teaching certificate received
            in December 2026.
          </p>

          <h3 className="mt-9 text-2xl font-semibold text-[#5C4B47]">
            Academic Development Projects
          </h3>

          <p className="mt-2 text-[#8A756F]">
            VIA University College · 2025–Present
          </p>

          <p className="mt-5 leading-8 text-[#6B5B57]">
            Through coursework and team projects,
            I work with software design, programming,
            databases, and Scrum collaboration.
            This is academic project experience,
            not professional employment.
          </p>
        </div>

        {/* Druga kartica: obrazovanje i dodatno učenje. */}
        <div className={cardStyle}>
          <p className="text-sm font-semibold uppercase tracking-widest text-[#A77D77]">
            Education & Learning
          </p>

          <h3 className="mt-4 text-2xl font-semibold text-[#5C4B47]">
            Software Technology Engineering
          </h3>

          <p className="mt-2 text-[#8A756F]">
            VIA University College · 2025–Present
          </p>

          <p className="mt-5 leading-8 text-[#6B5B57]">
            Bachelor of Engineering studies covering
            programming, databases, software architecture,
            web development, and collaborative
            software projects.
          </p>

          <h3 className="mt-9 text-2xl font-semibold text-[#5C4B47]">
            JavaScript Development Course
          </h3>

          <p className="mt-2 text-[#8A756F]">
            ReDI School of Digital Integration · 2023–2024
          </p>

          <p className="mt-4 leading-8 text-[#6B5B57]">
            Developed a foundation in JavaScript
            and frontend web development.
          </p>

          {/* Naziv AI značke ćemo precizirati. */}
          <h3 className="mt-9 text-2xl font-semibold text-[#5C4B47]">
            AI Learning Badge
          </h3>

          <p className="mt-2 text-[#8A756F]">
            December 2026
          </p>

          <p className="mt-4 leading-8 text-[#6B5B57]">
            Continued exploring artificial intelligence
            and its potential applications in software
            development.
          </p>
        </div>
      </div>
    </section>
  );
}
