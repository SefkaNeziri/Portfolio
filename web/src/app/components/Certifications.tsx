
import Image from "next/image";

// Podaci o sertifikatima koje prikazujemo na sajtu.
const certificates = [
  {
    id: "redi",
    title: "Certificate of Volunteer Appreciation",
    issuer: "ReDI School of Digital Integration",
    date: "December 7, 2026",
    description:
      "Awarded for my volunteer contribution to the Introduction to JavaScript course, including teaching, lesson preparation, student assessment, and collaboration with other instructors.",
    file: "/certificates/Sefka%20Neziri.pdf",
    type: "pdf",
  },
  {
    id: "openai",
    title: "AI Foundations",
    issuer: "OpenAI Academy",
    date: "December 24, 2026",
    description:
      "Earned the AI Foundations digital credential through OpenAI Academy as part of my continued learning about artificial intelligence.",
    file: "/certificates/OpenAI.png",
    type: "image",
  },
];

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="scroll-mt-28 bg-[#F8F3F1] px-6 py-20 md:px-12"
    >
      <div className="mx-auto max-w-7xl">

        {/* Naslov sekcije. */}
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#A77D77]">
          Continuous Learning
        </p>

        <h2 className="mt-3 text-3xl font-semibold text-[#4E403D] md:text-4xl">
          Certifications & Achievements
        </h2>

        <p className="mt-5 max-w-3xl text-base leading-7 text-[#6B5B57]">
          I believe that learning never stops. These
          achievements reflect my interest in technology,
          teaching, and continuous professional development.
        </p>

        {/* Kartice sa sertifikatima. */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">

          {certificates.map((certificate) => (
            <article
              key={certificate.id}
              className="overflow-hidden rounded-3xl border border-[#E7D8D3] bg-[#FFF9F7] p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >

              {/* Prikaz stvarnog sertifikata ili značke. */}
              <div className="relative flex h-64 items-center justify-center overflow-hidden rounded-2xl bg-[#F1E4DF]">

                {certificate.type === "image" ? (

                  // Prikazujemo OpenAI Academy značku.
                  <Image
                    src={certificate.file}
                    alt="OpenAI Academy AI Foundations credential"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-contain p-5"
                  />

                ) : (

                  // Prikazujemo PDF sertifikat direktno na kartici.
                  <iframe
                    src={`${certificate.file}#toolbar=0&navpanes=0`}
                    title="ReDI School Volunteer Certificate"
                    className="h-full w-full border-0 bg-white"
                  />

                )}
              </div>

              {/* Organizacija koja je izdala sertifikat. */}
              <p className="mt-6 text-sm font-medium text-[#A77D77]">
                {certificate.issuer}
              </p>

              {/* Naziv sertifikata. */}
              <h3 className="mt-2 text-xl font-semibold text-[#4E403D]">
                {certificate.title}
              </h3>

              {/* Datum izdavanja. */}
              <p className="mt-2 text-sm text-[#8A756F]">
                Issued: {certificate.date}
              </p>

              {/* Objašnjenje sertifikata. */}
              <p className="mt-5 min-h-24 leading-7 text-[#6B5B57]">
                {certificate.description}
              </p>

              {/* Otvaramo originalni dokument u novoj kartici. */}
              <a
                href={certificate.file}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-block rounded-full bg-[#A77D77] px-7 py-3 text-sm font-medium text-white transition-colors hover:bg-[#8F6863]"
              >
                View Certificate
              </a>

            </article>
          ))}

        </div>
      </div>
    </section>
  );
}
