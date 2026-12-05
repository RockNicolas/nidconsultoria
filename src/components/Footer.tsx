import Link from "next/link";

export function Footer() {
  return (
    // a folga embaixo evita que o botão flutuante do WhatsApp cubra o texto em telas menores
    <footer className="border-t border-white/5 bg-ink-2 pb-24 pt-6 xl:pb-6">
      <div className="container-nid flex flex-col items-center justify-between gap-2 text-center text-[12px] text-white/65 sm:flex-row sm:text-left">
        <div>
          <p>© 2026 NID Consultoria em Processos Empresariais. Todos os direitos reservados.</p>
          <p className="mt-1">
            Desenvolvido por{" "}
            <a href="https://rock-software-solutions.vercel.app/" target="_blank" rel="noopener noreferrer" className="font-bold text-white underline-offset-2 hover:underline">
              Rock Software Solutions
            </a>
            {" · "}
            {/* o desenho do mapa é CC BY 4.0: o crédito precisa continuar acessível pelo site */}
            <Link href="/creditos" className="underline-offset-2 hover:underline">
              Créditos
            </Link>
          </p>
        </div>
        <p className="font-display font-bold tracking-wider text-white">
          <span className="text-gold">N</span>ecessidade · <span className="text-gold">I</span>novação · <span className="text-gold">D</span>omínio
        </p>
      </div>
    </footer>
  );
}
