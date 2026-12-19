// Cardápio de referência (story do Instagram). SEM PREÇOS, de propósito:
// os valores variam e são combinados no WhatsApp. Não adicionar campo de preço.
export type GrupoSabor = 'salgada' | 'doce';

export interface Sabor {
  id: string;
  nome: string;
  ingredientes: string;
  grupo: GrupoSabor;
}

export const baseComum = 'Massa de longa fermentação, pasta de tomate e mussarela';

const fin = 'finalização com parmesão e orégano';

export const sabores: Sabor[] = [
  { id: 'marguerita', nome: 'Marguerita', grupo: 'salgada', ingredientes: 'Tomate e finalização com manjericão e parmesão' },
  { id: 'quatro-queijos', nome: 'Quatro queijos', grupo: 'salgada', ingredientes: `Provolone, requeijão cremoso e ${fin}` },
  { id: 'calabresa', nome: 'Calabresa', grupo: 'salgada', ingredientes: `Calabresa, cebola e ${fin}` },
  { id: 'frango-cremoso-bacon', nome: 'Frango cremoso com bacon', grupo: 'salgada', ingredientes: `Frango desfiado, bacon, requeijão cremoso e ${fin}` },
  { id: 'frango-cremoso', nome: 'Frango cremoso', grupo: 'salgada', ingredientes: `Frango desfiado, requeijão cremoso e ${fin}` },
  { id: 'lombinho-cremoso', nome: 'Lombinho cremoso', grupo: 'salgada', ingredientes: `Lombo canadense, requeijão cremoso e ${fin}` },
  { id: 'pepperoni', nome: 'Pepperoni', grupo: 'salgada', ingredientes: `Pepperoni, requeijão cremoso e ${fin}` },
  { id: 'bacon-geleia-abacaxi', nome: 'Bacon com geleia de abacaxi com pimenta', grupo: 'salgada', ingredientes: 'Bacon e finalização com parmesão e geleia de abacaxi com pimenta' },
  { id: 'romeu-e-julieta', nome: 'Romeu e Julieta', grupo: 'doce', ingredientes: 'Creme de leite, mussarela, goiabada e cream cheese, finalizada com parmesão' },
];

// Combos: composição de exemplo definida com o consultor; confirmar tamanhos e disponibilidade com o dono.
export const combos = [
  { id: 'familia', nome: 'Combo Família', selo: 'Para dividir', descricao: '2 pizzas salgadas + Coca-Cola 1 L', pizzas: ['pepperoni', 'frango-cremoso-bacon'], brotinho: false },
  { id: 'casal', nome: 'Combo Casal', selo: 'Para dois', descricao: '1 pizza salgada + 1 brotinho doce + refrigerante 1 L', pizzas: ['marguerita', 'romeu-e-julieta'], brotinho: true },
] as const;

export const bebidas = [
  { id: 'coca', nome: 'Coca-Cola ou Zero', tamanho: '1 L' },
  { id: 'guarana', nome: 'Guaraná ou Zero', tamanho: '1 L' },
] as const;

export const brinde = {
  titulo: 'A borda não fica de lado',
  descricao: 'Sua pizza vem com um acompanhamento especial: a molheira de brigadeiro 50% cacau, para a borda crocante e tostada.',
} as const;
