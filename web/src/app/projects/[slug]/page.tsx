
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { projects } from "../../data/projects";

// Definišemo tip parametara koje dobijamo iz URL-a.
type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

// Pripremamo stranice za sve postojeće projekte.
export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

// Prikazujemo detalje izabranog projekta.
export default async function ProjectPage({
  params,
}: ProjectPageProps) {
  const { slug } = await params;

  // Pronalazimo projekat prema njegovom slug-u.
  const project = projects.find(
    (item) => item.slug === slug
  );

  // Ako projekat ne postoji, prikazujemo 404.
  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#F8F3F1] px-6 py-12 text-[#4E403D] md:px-12">
      <div className="mx-auto max-w-6xl">

        <Link
          href="/#projects"
          className="font-medium text-[#8F6863] hover:underline"
        >
          ← Back to Projects
        </Link>

        {/* Naslov i opis projekta. */}
        <header className="mt-14">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#A77D77]">
            {project.category} · {project.status}
          </p>

          <h1 className="mt-4 text-4xl font-semibold md:text-6xl">
            {project.title}
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-[#6B5B57]">
            {project.description}
          </p>
        </header>

        {/* Galerija slika projekta. */}
        <section className="mt-14">
          <h2 className="text-2xl font-semibold">
            Project Gallery
          </h2>

          {project.images.length > 0 ? (
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {project.images.map((image, index) => (
                <div
                  key={image}
                  className="overflow-hidden rounded-3xl bg-white shadow-sm"
                >
                  <Image
                    src={image}
                    alt={`${project.title} preview ${index + 1}`}
                    width={1200}
                    height={750}
                    className="h-auto w-full"
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-6 rounded-3xl bg-[#F1E4DF] p-12 text-center">
              <p className="text-[#7B5E57]">
                Project visuals will be added soon.
              </p>
            </div>
          )}
        </section>

        {/* Cilj projekta i lični doprinos. */}
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <section className="rounded-3xl bg-[#FFF9F7] p-8">
            <h2 className="text-2xl font-semibold">
              Project Goal
            </h2>

            <p className="mt-5 leading-8 text-[#6B5B57]">
              {project.goal}
            </p>
          </section>

          <section className="rounded-3xl bg-[#FFF9F7] p-8">
            <h2 className="text-2xl font-semibold">
              My Contribution
            </h2>

            <p className="mt-5 leading-8 text-[#6B5B57]">
              {project.contribution}
            </p>
          </section>
        </div>

        {/* Tehnologije povezane sa projektom. */}
        <section className="mt-14">
          <h2 className="text-2xl font-semibold">
            Technologies
          </h2>

          <div className="mt-5 flex flex-wrap gap-3">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full bg-[#F1E4DF] px-5 py-3 text-sm text-[#7B5E57]"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* GitHub link prikazujemo samo ako postoji. */}
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-14 inline-block rounded-full bg-[#A77D77] px-8 py-4 font-medium text-white hover:bg-[#8F6863]"
          >
            View Source Code on GitHub
          </a>
        )}
      </div>
    </main>
  );
}
