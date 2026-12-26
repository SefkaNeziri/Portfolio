
import Link from "next/link";
import { Pinyon_Script } from "next/font/google";

// Koristimo kaligrafski font koji liči na pravi potpis.
const signatureFont = Pinyon_Script({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

// Linkove čuvamo u nizu radi lakšeg održavanja.
const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#E7D8D3] bg-[#F8F3F1]/95 backdrop-blur-md">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-4 px-6 py-5 md:px-12"
      >
        {/* Lični logo u stilu rukom pisanog potpisa. */}
        <Link
          href="/"
          aria-label="Sefka Neziri - Home"
          className={`${signatureFont.className} whitespace-nowrap text-[48px] leading-none tracking-tight text-[#795B55] transition-colors hover:text-[#B68F8A] md:text-[60px]`}
        >
          S. Neziri
        </Link>

        {/* Linkovi su dostupni i na mobilnim uređajima. */}
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-[#6B5B57] md:gap-x-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-[#A77D77] focus-visible:underline"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
