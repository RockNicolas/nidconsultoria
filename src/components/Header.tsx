"use client";
import { useEffect, useState } from "react";
import { Briefcase, Building2, ChartColumn, House, Mail, MapPin, Menu, Route, Users, X } from "lucide-react";
import { Logo } from "./Logo";

const LINKS = [
  { href: "#inicio", label: "Início", icon: House },
  { href: "#sobre", label: "Sobre", icon: Users },
  { href: "#servicos", label: "Serviços", icon: Briefcase },
  { href: "#metodo", label: "Método", icon: Route },
  { href: "#atuacao", label: "Atuação", icon: MapPin },
  { href: "#cases", label: "Cases", icon: ChartColumn },
  { href: "#clientes", label: "Clientes", icon: Building2 },
  { href: "#contato", label: "Contato", icon: Mail },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#inicio");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    const ids = LINKS.map((l) => l.href.slice(1));
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive("#" + e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    if (open) window.addEventListener("keydown", esc);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", esc);
    };
  }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b border-white/5 backdrop-blur-md transition-all duration-300 ${open ? "bg-ink-2" : scrolled ? "bg-ink-2/95 shadow-[0_10px_30px_-18px_rgba(0,0,0,0.8)]" : "bg-ink-2/80"}`}>
      <div className="container-nid flex h-16 items-center justify-between gap-4 xl:h-[68px]">
        <a href="#inicio" aria-label="NID Consultoria — início" onClick={() => setOpen(false)}>
          <Logo />
        </a>

        <nav className="hidden items-center gap-5 lg:flex xl:gap-7" aria-label="Principal">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`text-[13px] font-medium transition-colors hover:text-gold ${
                active === l.href ? "text-gold" : "text-white/90"
              }`}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contato"
            className="rounded-md bg-gold px-4 py-2 text-[13px] font-bold text-ink transition hover:brightness-110"
          >
            Agende um diagnóstico
          </a>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          {/* com o menu aberto o botão dele já leva ao contato */}
          {!open && (
            <a href="#contato" className="rounded-md bg-gold px-3 py-2 text-[12px] font-bold text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">Fale conosco</a>
          )}
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 text-white"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        // cobre a tela toda abaixo do cabeçalho; tocar na parte escura fecha
        <div className="absolute inset-x-0 top-full h-[calc(100dvh-4rem)] lg:hidden">
          <div aria-hidden className="absolute inset-0 bg-black/70" onClick={() => setOpen(false)} />
          <nav className="relative max-h-full overflow-y-auto rounded-b-3xl border-t border-white/5 bg-ink-2 px-5 pb-5 pt-4 shadow-2xl" aria-label="Menu móvel">
            <div className="mx-auto max-w-md sm:max-w-2xl">
              <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {LINKS.map(({ href, label, icon: Icon }) => (
                  <li key={href}>
                    <a
                      href={href}
                      onClick={() => setOpen(false)}
                      aria-current={active === href ? "location" : undefined}
                      className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-3.5 text-[15px] font-medium ${
                        active === href ? "border-gold/60 bg-gold/10 text-gold" : "border-white/10 bg-white/[0.03] text-white/90"
                      }`}
                    >
                      <Icon size={18} className="shrink-0 text-gold" aria-hidden />
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
              <a
                href="#contato"
                onClick={() => setOpen(false)}
                className="mt-4 block rounded-xl bg-gold px-4 py-3.5 text-center text-sm font-bold text-ink"
              >
                Agende um diagnóstico
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
