
// Profesionalni kontakt podaci.
const contacts = [
  {
    label: "Email",
    value: "sefka.neziri@hotmail.com",
    href: "mailto:sefka.neziri@hotmail.com",
  },
  {
    label: "LinkedIn",
    value: "View My Profile",
    href: "https://www.linkedin.com/in/sefka-neziri-0b2041250/",
  },
  {
    label: "GitHub",
    value: "Explore My Code",
    href: "https://github.com/SefkaNeziri",
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-7xl scroll-mt-28 px-6 py-24 md:px-12"
    >
      <div className="rounded-[36px] border border-[#E7D8D3] bg-[#FFF9F7] p-8 text-center shadow-sm md:p-14">

        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#A77D77]">
          Get in Touch
        </p>

        <h2 className="mt-4 text-4xl font-semibold text-[#4E403D] md:text-5xl">
          Let&apos;s Connect
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-[#6B5B57]">
          I&apos;m looking for opportunities to contribute
          to real software projects, learn from experienced
          developers, and grow as a Junior Full-Stack
          Developer. I&apos;d love to connect.
        </p>

        {/* Kontakt kartice. */}
        <div className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-3">
          {contacts.map((contact) => {
            const external = contact.href.startsWith("http");

            return (
              <a
                key={contact.label}
                href={contact.href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="rounded-2xl border border-[#E7D8D3] bg-[#F8F3F1] p-5 text-left transition hover:bg-[#F3E5E0]"
              >
                <span className="block text-xs font-semibold uppercase tracking-wider text-[#A77D77]">
                  {contact.label}
                </span>

                <span className="mt-2 block wrap-break-word text-sm font-medium text-[#5C4B47]">
                  {contact.value}
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
