"use client";

import { useScrolled } from "@/controllers/useScrolled";
import Logo from "@/views/ui/Logo";

const links = [
  { href: "#about", label: "About" },
  { href: "#treatments", label: "Treatments" },
  { href: "#doctors", label: "Doctors" },
  { href: "#faq", label: "FAQ" },
];

export default function Header() {
  const scrolled = useScrolled();
  return (
    <header
      className={`fixed inset-x-0 top-0 z-10 flex items-center justify-between px-[max(6vw,20px)] py-[22px] transition-[background,box-shadow] duration-400 ${
        scrolled ? "bg-bg/90 shadow-[0_1px_0_var(--color-line)] backdrop-blur-md" : ""
      }`}
    >
      <a href="#top" aria-label="Nova Dental, back to top">
        <Logo />
      </a>
      <nav className="hidden gap-[30px] md:flex" aria-label="Main">
        {links.map((l) => (
          <a key={l.href} href={l.href} className="text-[15px] font-medium text-mute transition-colors hover:text-ink">
            {l.label}
          </a>
        ))}
      </nav>
      <a href="#book" className="btn min-h-[46px] px-[22px] text-[14.5px] shadow-none">
        Book a visit
      </a>
    </header>
  );
}
