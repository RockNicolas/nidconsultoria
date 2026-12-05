# Pendências para colocar o site no Google

Previsão: segunda-feira, 07/12/2026.

## Acessos para ter em mãos

- [ ] Vercel (hospedagem)
- [ ] Cloudflare (DNS do domínio)
- [ ] Conta Google da NID
- [ ] Resend (envio do formulário)
- [ ] Contato de quem cuida do e-mail da NID

## 1. Conferir a publicação

- [ ] Na Vercel, o último deploy da `main` está como **Ready**.
- [ ] A aba do navegador em https://www.nidconsultoria.com.br mostra "NID Consultoria | Processos para construtoras e Sienge".

## 2. Formulário de contato (urgente)

Enquanto o envio por e-mail não funcionar, o formulário direciona o visitante para o WhatsApp.

- [ ] No Resend, adicionar o domínio `nidconsultoria.com.br`.
- [ ] Na Cloudflare, criar os registros que o Resend mostrar, como "DNS only", sem alterar o MX e o SPF que já existem na raiz do domínio.
- [ ] Esperar o Resend marcar o domínio como **Verified** e gerar uma chave de API.
- [ ] Na Vercel, em Settings > Environment Variables (Production), preencher sem aspas:
  - `RESEND_API_KEY`: a chave `re_...`
  - `CONTACT_TO`: `contato@nidconsultoria.com.br`
  - `CONTACT_FROM`: `Site NID <contato@nidconsultoria.com.br>`
- [ ] Fazer um novo deploy.
- [ ] Avisar a NID, enviar um teste pelo site e confirmar que chegou (olhar também o spam).

## 3. Google Search Console

- [ ] Em https://search.google.com/search-console, adicionar a propriedade do tipo **Domínio** `nidconsultoria.com.br`.
- [ ] Criar na Cloudflare o registro TXT que o Google mostrar e clicar em **Verificar**.
- [ ] Em **Sitemaps**, enviar `https://www.nidconsultoria.com.br/sitemap.xml`.
- [ ] Em **Inspeção de URL**, colar `https://www.nidconsultoria.com.br/` e clicar em **Solicitar indexação**.
- [ ] Alguns dias depois, pesquisar `site:nidconsultoria.com.br` no Google.

## 4. E-mail da NID (SPF)

O registro atual é `v=spf1 include:187.110.175.75 ~all`. Está incorreto, porque IP usa `ip4:` e não `include:`.

- [ ] Perguntar a quem cuida do e-mail quais IPs fazem o envio (o servidor `mail.nidconsultoria.com.br` aponta para `177.104.136.134`, que não está no registro).
- [ ] Corrigir na Cloudflare. Formato esperado, depois de confirmar os IPs: `v=spf1 ip4:187.110.175.75 ip4:177.104.136.134 ~all`

## 5. Divulgação e acompanhamento

- [ ] Criar o Perfil da Empresa no Google.
- [ ] Colocar o link do site no Instagram e no LinkedIn.
- [ ] Opcional: criar uma propriedade no Google Analytics 4, preencher `NEXT_PUBLIC_GA_ID` na Vercel e fazer um novo deploy.

## 6. Confirmar com a NID

- [ ] A Star San aparece em Uberlândia, mas a lista de Minas Gerais cita só Belo Horizonte.
- [ ] O Rio de Janeiro não está na lista de estados atendidos. Está certo?
- [ ] Cidade da Pilotti Engenharia (SP) e da Star San (MG), ainda marcadas como "a confirmar" no mapa (`src/data/atuacao.ts`).

## Lembrete

O domínio vence em 03/08/2027.
