
// Footer se nalazi na dnu stranice.
export default function Footer() {
  return (
    <footer className="border-t border-[#E7D8D3] bg-[#F4EAE6] px-6 py-7 text-center text-sm text-[#7B5E57]">
      © {new Date().getFullYear()} Sefka Neziri
      {" · "}
      Designed & developed with care.
    </footer>
  );
}
