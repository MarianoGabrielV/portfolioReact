// src/components/Navbar.jsx
import { useEffect, useState } from "react";

const LINKS = [
  { href: "#inicio", label: "Inicio" },
  { href: "#formacion", label: "Formación" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#experiencia", label: "Experiencia" },
  { href: "#contacto", label: "Contacto" },
];

export default function Navbar() {
  const [active, setActive] = useState("#inicio");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const sections = LINKS.map(l => document.querySelector(l.href));
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-40% 0px -60% 0px" }
    );
    sections.forEach(s => s && obs.observe(s));
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const onHash = () => setOpen(false);
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur border-b border-white/10">
      <nav
        className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between"
        aria-label="Principal"
      >
        <a
          href="#inicio"
          className="font-bold tracking-wide text-white"
          style={{ fontFamily: "Orbitron, sans-serif" }}
        >
          Portfolio
        </a>

        {/* Desktop menu */}
        <ul className="hidden md:flex gap-2 text-sm">
          {LINKS.map(l => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`px-3 py-1 rounded-md transition-colors border
                  ${active === l.href
                    ? "bg-accent text-black border-accent"
                    : "bg-white/0 border-white/0 hover-accent"}`}
                aria-current={active === l.href ? "page" : undefined}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile button (☰) */}
        <button
          className="md:hidden p-2 rounded border border-white/20 bg-white/10 text-white text-2xl"
          onClick={() => setOpen(v => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label="Abrir menú"
        >
          ☰
        </button>
      </nav>

      {/* Mobile dropdown */}
      {open && (
        <div
          id="mobile-menu"
          className="md:hidden border-t border-white/10 bg-black/80 backdrop-blur"
        >
          <ul className="mx-auto max-w-6xl px-4 py-3 flex flex-col gap-2">
            {LINKS.map(l => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={`block px-3 py-2 rounded-md transition-colors border
                    ${active === l.href
                      ? "bg-accent text-black border-accent"
                      : "bg-white/5 border-white/10 hover-accent"}`}
                  aria-current={active === l.href ? "page" : undefined}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
