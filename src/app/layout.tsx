import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Analytics } from "@/components/Analytics";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const TITLE = "NID Consultoria em Processos Empresariais";
const DESC =
  "Consultoria em processos para construtoras: mapeamento de processos, implantação do Sienge e indicadores em Power BI. 10 anos de experiência.";

export const metadata: Metadata = {
  title: { default: TITLE, template: `%s · ${SITE_NAME}` },
  description: DESC,
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  alternates: { canonical: "/" },
  keywords: ["consultoria para construtoras", "implantação Sienge", "mapeamento de processos", "Power BI construção civil", "gestão de obras", "NID Consultoria"],
  openGraph: {
    title: TITLE,
    description: "Necessidade · Inovação · Domínio. 10 anos transformando a gestão de construtoras.",
    url: SITE_URL,
    siteName: SITE_NAME,
    type: "website",
    locale: "pt_BR",
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  // só é necessário se a verificação no Search Console for por tag HTML (pelo DNS não precisa)
  verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION },
};

export const viewport: Viewport = {
  themeColor: "#14181f",
  width: "device-width",
  initialScale: 1,
};

const business = {
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#empresa`,
  name: "NID Consultoria em Processos Empresariais",
  alternateName: [SITE_NAME, "NIDconsultoria"],
  url: SITE_URL,
  logo: `${SITE_URL}/icon.png`,
  image: `${SITE_URL}/icon.png`,
  description: DESC,
  slogan: "Necessidade · Inovação · Domínio",
  foundingDate: "2016",
  founder: { "@type": "Person", name: "Daniel Alves", jobTitle: "CEO" },
  telephone: "+55 11 99413-6060",
  email: "contato@nidconsultoria.com.br",
  sameAs: ["https://instagram.com/nidconsultoria"],
  areaServed: { "@type": "Country", name: "Brasil" },
  knowsAbout: ["Mapeamento de processos", "Implantação do ERP Sienge", "Power BI", "Gestão técnica e financeira de construtoras", "BPO"],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    // ajuda o Google a mostrar "NID Consultoria" como nome do site nos resultados
    { "@type": "WebSite", "@id": `${SITE_URL}/#site`, name: SITE_NAME, alternateName: "NIDconsultoria", url: SITE_URL, inLanguage: "pt-BR", publisher: { "@id": business["@id"] } },
    business,
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // data-scroll-behavior: o Next desliga a rolagem suave ao trocar de página, senão a nova abre no meio
    <html lang="pt-BR" data-scroll-behavior="smooth">
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Analytics />
      </body>
    </html>
  );
}
