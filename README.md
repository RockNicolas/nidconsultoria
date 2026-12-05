# NID Consultoria — site institucional

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Framer Motion

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

Imagens (logo, foto do hero, Daniel, APEX e logos de clientes) vieram da apresentação oficial e estão em `public/`.

## Publicação e Google

Hospedagem na Vercel (publica a partir da `main`), DNS na Cloudflare. O endereço oficial fica em `src/lib/site.ts`.

1. Na Vercel, em Settings > Environment Variables, preencher as variáveis de `.env.example`. Sem `RESEND_API_KEY` (e o domínio verificado no Resend), o formulário não envia e-mail e direciona para o WhatsApp.
2. No [Search Console](https://search.google.com/search-console), adicionar a propriedade de domínio `nidconsultoria.com.br` e criar na Cloudflare o registro TXT indicado.
3. Enviar o sitemap `https://www.nidconsultoria.com.br/sitemap.xml` e solicitar a indexação da página inicial.

## Licença

© 2026 Rock Software Solutions e NID Consultoria. Todos os direitos reservados. Os termos e os componentes de terceiros estão em [LICENSE](LICENSE).
