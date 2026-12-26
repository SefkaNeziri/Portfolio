
// Lični uvod bez preuveličavanja profesionalnog iskustva.
export default function About() {
  return (
    <section
      id="about"
      className="mx-auto max-w-7xl scroll-mt-28 px-6 py-20 md:px-12"
    >
      <div className="max-w-3xl">

        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#A77D77]">
          A Little About Me
        </p>

<h2 className="text-3xl font-semibold leading-tight text-[#4E403D] md:text-4xl">          Beyond Code: Curiosity, Creativity & Problem Solving.
        </h2>

        {/* Tekst o obrazovanju, motivaciji i iskustvu. */}
<div className="mt-7 space-y-4 text-base leading-7 text-[#6B5B57]">          <p>
            Hi, I&apos;m Sefka! I study Software Technology
            Engineering at VIA University College in Denmark,
            and I&apos;m working towards a career in
            full-stack development.
          </p>

          <p>
            For me, programming is more than writing code.
            I like asking why something works, exploring
            different solutions, and gradually turning
            a rough idea into a working application.
            I especially enjoy connecting the frontend,
            backend, and database into one clear experience.
          </p>

          <p>
            University projects have introduced me to
            object-oriented programming, web development,
            databases, software architecture, and Agile
            teamwork. I also volunteered as a web development
            instructor at ReDI School, helping learners
            explore JavaScript, HTML, and CSS.
            Teaching reminded me how valuable patience,
            communication, and sharing knowledge are.
          </p>

          <p>
            Outside coursework, I enjoy creating and
            planning new software ideas. I&apos;m excited
            to keep building, improving my skills,
            and contributing to a development team
            where I can learn from others.
          </p>
        </div>
      </div>
    </section>
  );
}
