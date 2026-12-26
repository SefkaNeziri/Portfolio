
import Link from "next/link";

// Podaci koje komponenta prima od glavne stranice.
type HeroProps = {
  name: string;
  title: string;
  subtitle: string;
};

// Glavna sekcija koja predstavlja developera.
export default function Hero({
  name,
  title,
  subtitle,
}: HeroProps) {
  return (
    <section className="relative isolate overflow-hidden px-6 py-24 md:px-12 md:py-32">

      {/* Dekorativni oblici u nežnim nude bojama. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full bg-[#E8D6D0]/65 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-20 -z-10 h-80 w-80 rounded-full bg-[#EAD7D1]/60 blur-3xl"
      />

      <div className="mx-auto max-w-5xl text-center">

        {/* Profesionalna oblast. */}
        <p className="mb-8 inline-flex rounded-full border border-[#E7D8D3] bg-white/70 px-5 py-3 text-xs font-medium tracking-wide text-[#8A6560] sm:text-sm">
          Software Engineering · Full-Stack Development
        </p>

        {/* Glavni naslov. */}
        <h1 className="text-5xl font-semibold leading-tight tracking-tight text-[#4E403D] md:text-7xl">
          {" "}
          <span className="text-[#B68F8A]">
            {name}
          </span>
        </h1>

        <h2 className="mt-6 text-2xl font-medium text-[#7B5E57] md:text-3xl">
          {title}
        </h2>

        <p className="mt-3 text-base text-[#8A756F] md:text-lg">
          {subtitle}
        </p>

        {/* Lični uvod u portfolio. */}
        <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-[#6B5B57]">
          I love the moment when an idea starts becoming
          something real. I enjoy finding solutions,
          understanding what happens behind the screen,
          and building software that feels useful and
          easy to use. I&apos;m growing through hands-on
          projects, teamwork, and a lot of curiosity.
        </p>

        {/* Dugmad vode do projekata i kontakta. */}
        <div className="mt-11 flex flex-wrap justify-center gap-4">
          <Link
            href="#projects"
            className="rounded-full bg-[#A77D77] px-8 py-4 font-medium text-white shadow-sm transition hover:-translate-y-1 hover:bg-[#8F6863]"
          >
            Explore My Work
          </Link>

          <Link
            href="#contact"
            className="rounded-full border border-[#C9AAA4] bg-white/70 px-8 py-4 font-medium text-[#7B5E57] transition hover:-translate-y-1 hover:bg-[#F3E5E0]"
          >
            Get in Touch
          </Link>
        </div>

        {/* Oblasti kojima se bavimo. */}
        <div className="mt-14 flex flex-wrap justify-center gap-2">
          {[
            "Frontend",
            "Backend",
            "Databases",
            "Problem Solving",
          ].map((topic) => (
            <span
              key={topic}
              className="rounded-full bg-[#F1E4DF] px-4 py-2 text-sm text-[#7B5E57]"
            >
              {topic}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
