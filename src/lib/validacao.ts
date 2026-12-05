/* Máscara e validação do formulário. Usado na tela e de novo no servidor. */

/** Só os dígitos, sem o +55 quando o número vem colado ou preenchido pelo celular com o código do país. */
export function digitosTelefone(valor: string) {
  const d = valor.replace(/\D/g, "");
  return (d.length > 11 && d.startsWith("55") ? d.slice(2) : d).slice(0, 11);
}

/** (11) 91234-5678 para celular, (11) 3234-5678 para fixo. */
export function mascaraTelefone(valor: string) {
  const d = digitosTelefone(valor);
  if (!d) return "";
  if (d.length <= 2) return `(${d}`;
  const ddd = d.slice(0, 2);
  const numero = d.slice(2);
  const corte = numero.startsWith("9") ? 5 : 4;
  return numero.length <= corte ? `(${ddd}) ${numero}` : `(${ddd}) ${numero.slice(0, corte)}-${numero.slice(corte)}`;
}

// DDD sem zero; depois celular (9 + 8 dígitos) ou fixo (8 dígitos)
export const telefoneValido = (valor: string) => /^[1-9]{2}(9\d{8}|[2-8]\d{7})$/.test(digitosTelefone(valor));

// exige o @ e um final como .com ou .com.br
export const emailValido = (valor: string) => /^[A-Za-z0-9._%+'-]+@([A-Za-z0-9-]+\.)+[A-Za-z]{2,}$/.test(valor.trim());

export const ERRO_TELEFONE = "Informe o WhatsApp com DDD, como (11) 91234-5678.";
export const ERRO_EMAIL = "Informe um e-mail completo, como nome@empresa.com.br.";
