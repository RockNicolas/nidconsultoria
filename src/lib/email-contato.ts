/* E-mail que a NID recebe quando alguém pede um diagnóstico pelo site.
   Usa tabelas e estilos na própria tag para abrir bem no Gmail e no Outlook.
   A imagem do topo e as fontes ficam em public/email/. A imagem segue dentro do
   e-mail (cid:), porque o Outlook bloqueia imagens buscadas na internet. */
import { SITE_URL } from "./site";
import { digitosTelefone, mascaraTelefone } from "./validacao";

export type Lead = { nome: string; empresa: string; whatsapp: string; email: string; mensagem: string; em: string };

// tudo o que vem do formulário passa por aqui antes de entrar no HTML
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const linha = (s: string) => s.replace(/\s+/g, " ");

const DISPLAY = "'Montserrat', Helvetica, Arial, sans-serif";
const rotulo = (t: string) => `<div style="font-family:${DISPLAY}; font-size:11px; font-weight:700; letter-spacing:2.4px; color:#8a6208;">${t}</div>`;

function contato(titulo: string, valor: string, largura: number) {
  return `<div style="display:inline-block; vertical-align:top; width:${largura}px; max-width:100%; margin:0 20px 4px 0;">
<div style="border-left:2px solid #f0b323; padding-left:12px; margin-bottom:8px;">
<div style="font-size:12px; line-height:18px; color:#6b7079;">${titulo}</div>
<div style="font-size:16px; line-height:23px; font-weight:700; color:#14181f; word-break:break-all;">${valor}</div>
</div>
</div>`;
}

export function montarEmailContato(lead: Lead) {
  const telefone = mascaraTelefone(lead.whatsapp);
  const quando = new Date(lead.em);
  const fuso = { timeZone: "America/Sao_Paulo" } as const;
  const dia = quando.toLocaleDateString("pt-BR", { ...fuso, day: "2-digit", month: "2-digit", year: "numeric" });
  const hora = quando.toLocaleTimeString("pt-BR", { ...fuso, hour: "2-digit", minute: "2-digit" });

  const saudacao = `Olá, ${lead.nome.split(/\s+/)[0]}! Aqui é da NID Consultoria. Recebemos seu pedido de diagnóstico pelo site.`;
  const linkWhats = esc(`https://wa.me/55${digitosTelefone(lead.whatsapp)}?text=${encodeURIComponent(saudacao)}`);
  const linkEmail = lead.email ? esc(`mailto:${lead.email}?subject=${encodeURIComponent("Seu pedido de diagnóstico · NID Consultoria")}`) : "";

  const empresa = lead.empresa || "Empresa não informada";
  const desafio = lead.mensagem ? esc(lead.mensagem).replace(/\r?\n/g, "<br>") : "Não informado.";
  const botao = "display:inline-block; margin:0 10px 10px 0; border-radius:6px; padding:14px 24px; font-size:15px; font-weight:700; color:#14181f; text-decoration:none;";

  const html = `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
@font-face { font-family:'Montserrat'; src:url('${SITE_URL}/email/montserrat.woff2') format('woff2'); font-weight:100 900; }
@font-face { font-family:'DM Sans'; src:url('${SITE_URL}/email/dm-sans.woff2') format('woff2'); font-weight:100 900; }
@media (max-width:520px) {
  .fora { padding:0 !important; }
  .cartao { border-radius:0 !important; }
  .lado { padding-left:24px !important; padding-right:24px !important; }
  .botao { display:block !important; margin-right:0 !important; text-align:center !important; }
}
</style>
</head>
<body style="margin:0; padding:0; background:#f5f3ec; font-family:'DM Sans', Helvetica, Arial, sans-serif; color:#14181f;">
<div style="display:none; max-height:0; overflow:hidden;">${esc(lead.nome)}${lead.empresa ? `, de ${esc(lead.empresa)},` : ""} pediu um diagnóstico pelo site.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#f5f3ec" style="background:#f5f3ec;">
<tr><td class="fora" align="center" style="padding:32px 12px;">
<table role="presentation" class="cartao" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px; background:#ffffff; border-radius:14px; overflow:hidden;">

<tr><td bgcolor="#14181f" style="background:#14181f; font-size:0; line-height:0;">
<img src="cid:topo" width="600" alt="NID Consultoria · Novo pedido de diagnóstico" style="display:block; width:100%; max-width:600px; height:auto; border:0; color:#ffffff; font-size:18px; line-height:60px; text-align:center;">
</td></tr>

<tr><td class="lado" style="padding:36px 44px 30px;">
${rotulo("QUEM PEDIU")}
<div style="margin-top:12px; font-family:${DISPLAY}; font-size:28px; line-height:34px; font-weight:800; letter-spacing:-0.3px; word-break:break-word;">${esc(lead.nome)}</div>
<div style="margin-top:4px; font-size:16px; line-height:24px; color:#5d636e; word-break:break-word;">${esc(empresa)}</div>
<div style="margin-top:22px; font-size:0;">
${contato("WhatsApp", esc(telefone), 200)}${contato("E-mail", lead.email ? esc(lead.email) : "Não informado", 250)}
</div>
</td></tr>

<tr><td class="lado" bgcolor="#f9f8f4" style="background:#f9f8f4; border-top:1px solid #eeebe0; border-bottom:1px solid #eeebe0; padding:28px 44px 30px;">
${rotulo("O DESAFIO")}
<div style="margin-top:12px; font-size:17px; line-height:29px; color:#2b303a; word-break:break-word;">${desafio}</div>
</td></tr>

<tr><td class="lado" style="padding:30px 44px 20px;">
<a class="botao" href="${linkWhats}" style="${botao} background:#f0b323; border:1px solid #f0b323;">Chamar no WhatsApp&nbsp; +</a>
${linkEmail ? `<a class="botao" href="${linkEmail}" style="${botao} background:#ffffff; border:1px solid #cfd2d8;">Responder por e-mail</a>` : ""}
</td></tr>

<tr><td class="lado" bgcolor="#14181f" style="background:#14181f; padding:26px 44px 28px;">
<div>
<span style="display:inline-block; background:#f0b323; border-radius:20px; padding:3px 10px; margin:0 8px 6px 0; font-family:${DISPLAY}; font-size:10px; font-weight:800; color:#14181f;">10 ANOS</span>
<span style="display:inline-block; margin-bottom:6px; font-family:${DISPLAY}; font-size:10px; font-weight:700; letter-spacing:1.6px; color:#c3c7cf;">NECESSIDADE · INOVAÇÃO · DOMÍNIO</span>
</div>
<div style="margin-top:10px; font-size:12px; line-height:19px; color:#9aa1ad;">Recebido em ${dia} às ${hora} (horário de Brasília) pelo formulário de <a href="${SITE_URL}" style="color:#f0b323; text-decoration:none;">nidconsultoria.com.br</a></div>
</td></tr>

</table>
</td></tr>
</table>
</body>
</html>`;

  // versão em texto simples, para quem não exibe HTML
  const text = [
    "Novo pedido de diagnóstico",
    "",
    `Nome: ${lead.nome}`,
    `Empresa: ${lead.empresa || "não informada"}`,
    `WhatsApp: ${telefone}`,
    `E-mail: ${lead.email || "não informado"}`,
    `Desafio: ${lead.mensagem || "não informado"}`,
    "",
    `Recebido em ${dia} às ${hora} (horário de Brasília) pelo site.`,
  ].join("\n");

  const subject = linha(`Pedido de diagnóstico · ${lead.nome}${lead.empresa ? ` (${lead.empresa})` : ""}`);

  // o Resend busca o arquivo e o anexa como imagem do corpo (cid:topo)
  const attachments = [{ path: `${SITE_URL}/email/topo.jpg`, filename: "nid-diagnostico.jpg", content_id: "topo" }];

  return { subject, html, text, attachments };
}
