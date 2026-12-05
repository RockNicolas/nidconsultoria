import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Créditos",
  alternates: { canonical: "/creditos" },
  robots: { index: false, follow: true },
};

const link = "font-bold text-gold underline underline-offset-2";

export default function Creditos() {
  return (
    <main className="container-nid max-w-2xl py-16">
      <h1 className="text-3xl font-extrabold">Créditos</h1>
      <p className="mt-6 text-sm leading-relaxed text-white/80">
        Mapa base:{" "}
        <a href="https://github.com/VictorCazanave/svg-maps" target="_blank" rel="noopener noreferrer" className={link}>
          @svg-maps/brazil, de Victor Cazanave
        </a>
        , licença{" "}
        <a href="https://creativecommons.org/licenses/by/4.0/deed.pt-br" target="_blank" rel="noopener noreferrer" className={link}>
          CC BY 4.0
        </a>
        . O desenho foi adaptado (cores, marcadores e interação).
      </p>
      <Link href="/#atuacao" className="mt-10 inline-block rounded-lg bg-gold px-4 py-3 text-sm font-bold text-ink">
        Voltar ao site
      </Link>
    </main>
  );
}
