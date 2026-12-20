export type Ebook = {
  slug: string;
  titulo: string;
  subtitulo: string;
  descricao: string;
  capa: string;
  link: string;
  preco: string;
  precoAntigo: string;
};

export const EBOOKS: Ebook[] = [
  {
    slug: "combo-6-ebooks",
    titulo: "Combo Dinheiro em Rede: 6 E-books de Finanças",
    subtitulo: "Os 6 e-books + 6 planilhas bônus num pacote só",
    descricao:
      "Dinheiro Organizado, Orçamento sem Aperto, Primeiros Investimentos, Renda Extra na Prática, Vendas pelo WhatsApp e Livre do Cartão de Crédito, com as 6 planilhas bônus e garantia de 7 dias.",
    capa: "/capas/combo-6-ebooks.jpg",
    link: "https://go.hotmart.com/S109073558E",
    preco: "R$ 37,90",
    precoAntigo: "R$ 119,40",
  },
  {
    slug: "dinheiro-organizado",
    titulo: "Dinheiro Organizado para Autônomos e MEIs",
    subtitulo: "Separe o dinheiro do negócio e saiba quanto você realmente ganha",
    descricao:
      "Como separar as finanças pessoais das do negócio, controlar o fluxo de caixa, precificar sem achismo e lidar com o DAS sem susto. Inclui planilha bônus.",
    capa: "/capas/dinheiro-organizado.jpg",
    link: "https://go.hotmart.com/X108913817R",
    preco: "R$ 19,90",
    precoAntigo: "R$ 47,00",
  },
  {
    slug: "orcamento-sem-aperto",
    titulo: "Orçamento sem Aperto",
    subtitulo: "Saia das dívidas e faça o salário durar o mês todo",
    descricao:
      "Plano prático de 30 dias para organizar o orçamento pessoal e familiar, negociar dívidas e começar a guardar dinheiro. Inclui planilha bônus.",
    capa: "/capas/orcamento-sem-aperto.jpg",
    link: "https://go.hotmart.com/G108926002O",
    preco: "R$ 19,90",
    precoAntigo: "R$ 47,00",
  },
  {
    slug: "primeiros-investimentos",
    titulo: "Primeiros Investimentos",
    subtitulo: "Saia da poupança e comece a investir com pouco",
    descricao:
      "Como montar a reserva de emergência e dar os primeiros passos nos investimentos, com exemplos em reais e simulador de aportes na planilha bônus.",
    capa: "/capas/primeiros-investimentos.jpg",
    link: "https://go.hotmart.com/H108947822A",
    preco: "R$ 19,90",
    precoAntigo: "R$ 47,00",
  },
  {
    slug: "renda-extra-na-pratica",
    titulo: "Renda Extra na Prática",
    subtitulo: "Escolha uma renda extra que cabe na sua rotina",
    descricao:
      "Como escolher, precificar e começar uma renda extra com pouco investimento, transformando o dinheiro extra em reserva. Inclui planilha bônus.",
    capa: "/capas/renda-extra-na-pratica.jpg",
    link: "https://go.hotmart.com/R108978548W",
    preco: "R$ 19,90",
    precoAntigo: "R$ 47,00",
  },
  {
    slug: "vendas-pelo-whatsapp",
    titulo: "Vendas pelo WhatsApp para Autônomos e MEIs",
    subtitulo: "Receba pedidos e venda todos os dias pelo celular",
    descricao:
      "Catálogo, mensagens prontas, atendimento rápido e pagamento sem atrito para vender pelo WhatsApp sem gastar com anúncio. Inclui planilha bônus.",
    capa: "/capas/vendas-pelo-whatsapp.jpg",
    link: "https://go.hotmart.com/F108997869A",
    preco: "R$ 19,90",
    precoAntigo: "R$ 47,00",
  },
  {
    slug: "livre-do-cartao-de-credito",
    titulo: "Livre do Cartão de Crédito",
    subtitulo: "Saia do rotativo, negocie a fatura e nunca mais pague o mínimo",
    descricao:
      "Plano de 30 dias para sair do rotativo, roteiros prontos de negociação com o banco e simulador rotativo x negociação na planilha bônus.",
    capa: "/capas/livre-do-cartao-de-credito.jpg",
    link: "https://go.hotmart.com/H109046469N",
    preco: "R$ 19,90",
    precoAntigo: "R$ 47,00",
  },
];

export const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME || "Dinheiro em Rede";
