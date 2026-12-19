// ATENÇÃO: estes textos são EXEMPLOS FICTÍCIOS, só para desenhar a seção.
// Trocar por avaliações reais (Google/Instagram/WhatsApp, com autorização) e marcar real: true.
export interface Avaliacao { nome: string; texto: string; estrelas: number; real: boolean }

export const avaliacoes: Avaliacao[] = [
  { nome: 'Cliente', estrelas: 5, real: false, texto: 'A borda veio crocante e o brigadeiro para molhar foi a melhor ideia. Já pedi de novo.' },
  { nome: 'Cliente', estrelas: 5, real: false, texto: 'Massa leve, sabor de pizza de verdade. Pedi pelo WhatsApp e foi tudo rápido.' },
  { nome: 'Cliente', estrelas: 5, real: false, texto: 'O frango cremoso com bacon é covardia. A família inteira aprovou.' },
];
export const temExemplo = avaliacoes.some((a) => !a.real);
