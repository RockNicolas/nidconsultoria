/* Páginas de serviço (/servicos/<slug>), feitas para aparecer em buscas específicas.
   Os textos partem do que o site já afirma; a NID precisa validar antes de publicar. */

import { BarChart3, Building2, LineChart, MonitorCheck, Users, Clock, Workflow, type LucideIcon } from "lucide-react";

export type Servico = {
  slug: string;
  Icon: LucideIcon;
  /** nome curto, usado nos links */
  nome: string;
  /** título que aparece na aba e no Google (o layout acrescenta "· NID Consultoria") */
  titulo: string;
  descricao: string;
  h1: string;
  intro: string;
  sinais: string[];
  etapasTitulo: string;
  etapas: { t: string; d: string }[];
  resultado: string;
};

export const SERVICOS: Servico[] = [
  {
    slug: "implantacao-sienge",
    Icon: MonitorCheck,
    nome: "Implantação do Sienge",
    titulo: "Implantação do Sienge para construtoras",
    descricao:
      "Implantação do ERP Sienge para construtoras: treinamento, capacitação e acompanhamento, de suprimentos e alçadas ao custo real da obra.",
    h1: "Implantação do Sienge para construtoras",
    intro:
      "A NID implanta o ERP Sienge com treinamento, capacitação e acompanhamento lado a lado com a sua equipe, para a gestão da construtora acontecer dentro do sistema.",
    sinais: [
      "O sistema foi contratado, mas é pouco usado.",
      "Compras e financeiro ainda correm por fora do Sienge.",
      "As aprovações são informais e difíceis de rastrear.",
      "Não há segurança sobre o custo real de cada obra.",
    ],
    etapasTitulo: "Do cadastro à decisão",
    etapas: [
      { t: "Segurança", d: "Quem acessa, o quê, onde e quando. Perfis, permissões e LGPD." },
      { t: "Apoio", d: "Base de dados unificada: empresas, obras, centros de custo e plano financeiro." },
      { t: "Suprimentos", d: "Gestão de compras e contratos, medições e faturamento direto." },
      { t: "Alçadas", d: "Aprovações com governança, rastreabilidade e redução de riscos." },
      { t: "Decisão", d: "Custo real vs. orçado, cronograma físico-financeiro e rentabilidade." },
    ],
    resultado: "Compras e financeiro rodando dentro do Sienge, com controle e rastreabilidade de ponta a ponta.",
  },
  {
    slug: "mapeamento-de-processos",
    Icon: Workflow,
    nome: "Mapeamento de processos",
    titulo: "Mapeamento de processos para construtoras",
    descricao:
      "Mapeamento de processos para construtoras: desenhamos como cada área funciona, definimos responsáveis e rotinas e preparamos a base para o sistema.",
    h1: "Mapeamento de processos para construtoras",
    intro:
      "Entendemos e desenhamos como cada área realmente funciona, para obra e escritório trabalharem no mesmo padrão.",
    sinais: [
      "Cada área trabalha de um jeito.",
      "As rotinas dependem de pessoas específicas.",
      "Não há padrão entre a obra e o escritório.",
      "O retrabalho é constante.",
    ],
    etapasTitulo: "Como a NID trabalha",
    etapas: [
      { t: "Fluxo real", d: "Mapeamos como o trabalho acontece hoje em cada área." },
      { t: "Processo ideal", d: "Redesenhamos processos, rotinas e controles com tecnologia e método." },
      { t: "Responsáveis e rotinas", d: "Definimos quem faz o quê e com qual frequência." },
      { t: "Acompanhamento", d: "Ficamos lado a lado com as equipes envolvidas no dia a dia." },
    ],
    resultado: "Processos documentados, equipe alinhada e base pronta para implantar o sistema.",
  },
  {
    slug: "power-bi-para-construtoras",
    Icon: LineChart,
    nome: "Dashboards e Power BI",
    titulo: "Power BI e indicadores para construtoras",
    descricao:
      "Dashboards em Power BI para construtoras: dados do ERP consolidados em indicadores únicos para a diretoria acompanhar o resultado de cada obra.",
    h1: "Power BI e indicadores para construtoras",
    intro:
      "Consolidamos as informações gerenciais em indicadores no Power BI, para a diretoria decidir com uma única fonte de dados.",
    sinais: [
      "A informação está espalhada em planilhas.",
      "Os números não batem na reunião.",
      "A diretoria só enxerga o resultado da obra quando o prazo já passou.",
      "As metas não têm um responsável claro.",
    ],
    etapasTitulo: "Do dado à decisão",
    etapas: [
      { t: "Dados do ERP", d: "Partimos das informações registradas no sistema." },
      { t: "Indicadores no Power BI", d: "Consolidamos os dados em painéis gerenciais." },
      { t: "Resultado Geral de Obra", d: "Visão completa do resultado de cada empreendimento." },
      { t: "Reunião Geral de Resultado", d: "Ritual de gestão para acompanhar metas com a liderança." },
    ],
    resultado: "Painéis gerenciais únicos para a diretoria decidir com segurança.",
  },
  {
    slug: "gestao-tecnica-e-financeira",
    Icon: BarChart3,
    nome: "Gestão técnica e financeira",
    titulo: "Gestão técnica e financeira para construtoras",
    descricao:
      "Consultoria em gestão técnica e financeira para construtoras: custo real contra o orçado, cronograma físico-financeiro e rentabilidade de cada obra.",
    h1: "Gestão técnica e financeira para construtoras",
    intro: "Consultoria empresarial para as duas frentes que sustentam a obra, com o técnico e o financeiro olhando os mesmos números.",
    sinais: [
      "Obra e financeiro trabalham com números diferentes.",
      "O custo estoura e o motivo só aparece depois.",
      "O cronograma físico não conversa com o financeiro.",
      "Falta clareza sobre a rentabilidade de cada obra.",
    ],
    etapasTitulo: "O que passa a ser acompanhado",
    etapas: [
      { t: "Custo real vs. orçado", d: "Comparação entre o que foi planejado e o que está sendo gasto." },
      { t: "Cronograma físico-financeiro", d: "O avanço da obra e o desembolso vistos juntos." },
      { t: "Compras e contratos", d: "Gestão de compras, contratos e medições." },
      { t: "Rentabilidade", d: "Resultado de cada empreendimento para apoiar a decisão." },
    ],
    resultado: "Obra e financeiro alinhados, com informação para decidir antes que o desvio cresça.",
  },
  {
    slug: "resultado-de-obra",
    Icon: Building2,
    nome: "R.G.O. e R.G.R.",
    titulo: "Resultado de obra para construtoras (R.G.O. e R.G.R.)",
    descricao:
      "Resultado Geral de Obra e Reunião Geral de Resultado: visão completa de cada empreendimento e um ritual de gestão para a liderança acompanhar metas.",
    h1: "Resultado de cada obra, acompanhado de perto",
    intro:
      "O R.G.O. (Resultado Geral de Obra) mostra o resultado completo de cada empreendimento. A R.G.R. (Reunião Geral de Resultado) leva esse resultado para a liderança decidir.",
    sinais: [
      "A diretoria só enxerga o resultado quando o prazo já passou.",
      "Não há uma visão única de cada empreendimento.",
      "As metas são definidas, mas não são acompanhadas.",
      "A cobrança não tem um responsável claro.",
    ],
    etapasTitulo: "Como funciona",
    etapas: [
      { t: "Resultado Geral de Obra", d: "Visão completa do resultado de cada empreendimento." },
      { t: "Reunião Geral de Resultado", d: "Ritual de gestão para acompanhar metas com a liderança." },
      { t: "Responsáveis", d: "Cada meta com um responsável e uma cobrança clara." },
    ],
    resultado: "Decisão com dado atualizado, metas acompanhadas e cobrança clara por responsável.",
  },
  {
    slug: "bpo-para-construtoras",
    Icon: Users,
    nome: "BPO (Outsourcing)",
    titulo: "BPO para construtoras",
    descricao: "BPO para construtoras: terceirização de rotinas com o padrão NID de controle, para a sua equipe focar na obra e na decisão.",
    h1: "BPO para construtoras",
    intro: "Terceirização de rotinas com o padrão NID de controle, para a sua equipe se concentrar na obra e na decisão.",
    sinais: [
      "A equipe vive apagando incêndio em tarefas operacionais.",
      "As rotinas atrasam quando alguém falta.",
      "Cada pessoa faz a mesma tarefa de um jeito.",
      "A liderança gasta tempo conferindo o que já devia estar pronto.",
    ],
    etapasTitulo: "Como a NID assume a rotina",
    etapas: [
      { t: "Entendimento", d: "Mapeamos como a rotina funciona hoje." },
      { t: "Padrão", d: "Definimos o controle, os prazos e as responsabilidades." },
      { t: "Execução", d: "A rotina passa a seguir o padrão NID de controle." },
    ],
    resultado: "Rotinas em dia, com padrão e controle, sem depender de uma única pessoa.",
  },
  {
    slug: "acompanhamento-e-palestras",
    Icon: Clock,
    nome: "Acompanhamento e palestras",
    titulo: "Acompanhamento da operação e palestras para equipes",
    descricao:
      "Acompanhamento lado a lado com as equipes da construtora e palestras sobre a importância das equipes no processo de gestão empresarial.",
    h1: "Acompanhamento da operação e palestras para equipes",
    intro: "Processo e sistema só funcionam com as pessoas. A NID acompanha as equipes no dia a dia e leva essa conversa para toda a empresa.",
    sinais: [
      "O processo foi desenhado, mas voltou ao jeito antigo.",
      "A equipe tem dúvidas no dia a dia e não tem a quem recorrer.",
      "As pessoas não entendem por que a rotina mudou.",
      "As áreas não se enxergam como parte do mesmo processo.",
    ],
    etapasTitulo: "O que a NID oferece",
    etapas: [
      { t: "Acompanhamento da operação", d: "Lado a lado com as equipes envolvidas no dia a dia." },
      { t: "Palestras para equipes", d: "A importância das equipes no processo de gestão empresarial." },
      { t: "Pessoas no centro", d: "Leitura comportamental para potencializar as equipes." },
    ],
    resultado: "Equipe alinhada, que entende o processo e mantém a gestão funcionando.",
  },
];
