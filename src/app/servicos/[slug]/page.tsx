import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, CircleAlert, MessageCircle } from "lucide-react";
import { Logo } from "@/components/Logo";
import { Reveal } from "@/components/Reveal";
import { CountUp } from "@/components/CountUp";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { SERVICOS } from "@/data/servicos";
import { NUMEROS } from "@/data/numeros";
import { SITE_NAME, SITE_URL } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export const generateStaticParams = () => SERVICOS.map(({ slug }) => ({ slug }));

const buscar = async (params: Props["params"]) => {
  const { slug } = await params;
  return SERVICOS.find((s) => s.slug === slug) ?? notFound();
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = await buscar(params);
  const url = `/servicos/${s.slug}`;
  const titulo = `${s.titulo} · ${SITE_NAME}`;
  return {
    title: s.titulo,
    description: s.descricao,
    alternates: { canonical: url },
    openGraph: { title: titulo, description: s.descricao, url, siteName: SITE_NAME, type: "website", locale: "pt_BR", images: ["/opengraph-image"] },
    twitter: { card: "summary_large_image", title: titulo, description: s.descricao, images: ["/opengraph-image"] },
  };
}

const botaoOuro =
  "group inline-flex items-center justify-center gap-2 rounded-md bg-gold px-5 py-3 text-sm font-bold text-ink transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-10px_rgba(240,179,35,0.7)]";
const seta = <ArrowRight size={16} strokeWidth={2.5} aria-hidden className="transition-transform duration-300 group-hover:translate-x-1" />;

export default async function PaginaServico({ params }: Props) {
  const s = await buscar(params);
  const outros = SERVICOS.filter((o) => o.slug !== s.slug);
  const whats = `https://wa.me/5511994136060?text=${encodeURIComponent(`Olá! Vim pelo site da NID e quero saber sobre ${s.nome}.`)}`;
  const dados = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.titulo,
    description: s.descricao,
    url: `${SITE_URL}/servicos/${s.slug}`,
    provider: { "@id": `${SITE_URL}/#empresa` },
    areaServed: { "@type": "Country", name: "Brasil" },
  };

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/5 bg-ink-2/95 backdrop-blur-md">
        <div className="container-nid flex h-16 items-center justify-between gap-4 xl:h-[68px]">
          <Link href="/" aria-label="NID Consultoria — início">
            <Logo />
          </Link>
          <nav className="flex items-center gap-5" aria-label="Principal">
            <Link href="/#servicos" className="hidden text-[13px] font-medium text-white/90 hover:text-gold sm:block">
              Todos os serviços
            </Link>
            <a href="#contato" className="rounded-md bg-gold px-3 py-2 text-[12px] font-bold text-ink transition hover:brightness-110 sm:px-4 sm:text-[13px]">
              Agende um diagnóstico
            </a>
          </nav>
        </div>
      </header>

      <main>
        {/* abertura, no mesmo clima da página inicial */}
        <section className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_at_75%_20%,#2b3344_0%,#1a1f29_50%,#14181f_85%)]">
          <svg aria-hidden viewBox="0 0 260 520" className="pointer-events-none absolute left-0 top-1/2 -z-10 h-auto w-24 -translate-y-1/2 opacity-[0.12] 2xl:w-40">
            <path d="M0 0h70l190 260L70 520H0l150-260z" fill="#f0b323" />
            <path d="M0 150h46l90 110-90 110H0l66-110z" fill="#f0b323" opacity="0.4" />
          </svg>
          <div className="container-nid grid items-center gap-10 py-14 md:py-20 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
            <Reveal y={16}>
              <nav aria-label="Você está em" className="text-[12px] text-white/60">
                <Link href="/" className="hover:text-gold">Início</Link>
                <span aria-hidden> / </span>
                <Link href="/#servicos" className="hover:text-gold">Serviços</Link>
                <span aria-hidden> / </span>
                <span className="text-gold">{s.nome}</span>
              </nav>
              <h1 className="mt-5 max-w-[20ch] text-[2rem] font-extrabold leading-[1.08] tracking-tight sm:text-5xl">{s.h1}</h1>
              <p className="mt-5 max-w-[36rem] text-[15px] leading-relaxed text-white/75 sm:text-base">{s.intro}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="#contato" className={botaoOuro}>
                  Quero um diagnóstico {seta}
                </a>
                <a href={whats} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-md border border-white/20 bg-white/5 px-5 py-3 text-sm font-bold transition duration-300 hover:-translate-y-0.5 hover:border-gold/60 hover:bg-white/10">
                  <MessageCircle size={16} aria-hidden /> Falar no WhatsApp
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-6 shadow-2xl backdrop-blur sm:p-8">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gold text-ink">
                  <s.Icon size={28} aria-hidden />
                </span>
                <p className="eyebrow mt-6 !text-gold">Neste serviço</p>
                <ul className="mt-4 space-y-3">
                  {s.etapas.map((e) => (
                    <li key={e.t} className="flex items-center gap-3 text-[15px] font-semibold">
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gold/15 text-gold">
                        <Check size={14} strokeWidth={3} aria-hidden />
                      </span>
                      {e.t}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="bg-gold py-8 text-ink" aria-label="Números da NID">
          <dl className="container-nid grid grid-cols-2 gap-y-6 md:grid-cols-4">
            {NUMEROS.map((n) => (
              <div key={n.d} className="pr-4">
                <dt className="font-display text-3xl font-black">
                  <CountUp to={n.n} prefix={n.pre} suffix={n.post} />
                  {n.u}
                </dt>
                <dd className="mt-1 max-w-[18ch] text-[12px] font-medium leading-snug">{n.d}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="bg-cream py-16 text-ink md:py-24">
          <div className="container-nid">
            <Reveal>
              <p className="eyebrow">O problema</p>
              <h2 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">Isso acontece na sua construtora?</h2>
            </Reveal>
            <ul className="mt-9 grid gap-4 sm:grid-cols-2">
              {s.sinais.map((t, i) => (
                <li key={t}>
                  <Reveal delay={i * 0.07} className="h-full">
                    <div className="group flex h-full items-center gap-4 rounded-2xl border border-black/5 bg-white p-5 shadow-[0_10px_30px_-22px_rgba(0,0,0,0.35)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-22px_rgba(0,0,0,0.4)]">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-ink text-gold transition group-hover:bg-gold group-hover:text-ink">
                        <CircleAlert size={20} aria-hidden />
                      </span>
                      <p className="text-[14px] font-medium leading-relaxed">{t}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-white py-16 text-ink md:py-24">
          <div className="container-nid">
            <div className="grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-14">
            {/* no computador o título acompanha a rolagem ao lado das etapas */}
            <div className="lg:sticky lg:top-28 lg:self-start">
              <Reveal>
                <p className="eyebrow">Método NID</p>
                <h2 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">{s.etapasTitulo}</h2>
                <p className="mt-4 max-w-sm text-[13px] leading-relaxed text-ink/65">
                  Equipe com mais de 15 anos em gestão técnica e financeira na construção civil, ao lado da sua do começo ao fim.
                </p>
                <a href="#contato" className={`${botaoOuro} mt-6`}>
                  Conversar com a NID {seta}
                </a>
              </Reveal>
            </div>

            <ol>
              {s.etapas.map((e, i) => (
                <li key={e.t} className="relative pb-5 pl-16 last:pb-0">
                  {i < s.etapas.length - 1 && <span aria-hidden className="absolute bottom-0 left-5 top-10 border-l border-dashed border-gold" />}
                  <span className="absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-full border-2 border-gold bg-white font-display text-xs font-extrabold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <Reveal delay={i * 0.06} y={14}>
                    <div className="rounded-2xl bg-cream/70 px-5 py-4 transition duration-300 hover:bg-gold/15">
                      <h3 className="text-[15px] font-bold">{e.t}</h3>
                      <p className="mt-1 text-[13px] leading-relaxed text-ink/70">{e.d}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
            </div>

            <Reveal className="mt-14">
              <div className="flex flex-col gap-6 rounded-3xl bg-ink p-7 text-white sm:p-10 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-2xl">
                  <p className="eyebrow !text-gold">Resultado esperado</p>
                  <p className="mt-3 font-display text-xl font-bold leading-snug sm:text-2xl">{s.resultado}</p>
                  <p className="mt-3 text-[13px] text-white/65">Projeto fechado, sem cobrança por hora.</p>
                </div>
                <a href="#contato" className={`${botaoOuro} shrink-0`}>
                  Quero esse resultado {seta}
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="bg-cream py-16 text-ink md:py-20">
          <div className="container-nid">
            <h2 className="text-2xl font-extrabold sm:text-3xl">Outros serviços</h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {outros.map((o) => (
                <li key={o.slug}>
                  <Link href={`/servicos/${o.slug}`} className="group flex h-full items-center gap-4 rounded-2xl border border-black/5 bg-white p-4 transition duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-[0_18px_40px_-22px_rgba(0,0,0,0.4)]">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-ink text-gold transition group-hover:bg-gold group-hover:text-ink">
                      <o.Icon size={20} aria-hidden />
                    </span>
                    <span className="flex-1 text-sm font-bold leading-snug">{o.nome}</span>
                    <ArrowRight size={16} aria-hidden className="shrink-0 text-gold-dark transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dados) }} />
    </>
  );
}
