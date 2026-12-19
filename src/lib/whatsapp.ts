import { contato } from '../data/contato.ts';

const BASE = 'https://wa.me/';

export function linkWhatsApp(mensagem: string = contato.mensagemPadrao): string {
  return `${BASE}${contato.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}

export const linkPedidoGeral = () => linkWhatsApp();

export const linkPedidoSabor = (nome: string) =>
  linkWhatsApp(`Olá, Fermata! Quero pedir a pizza *${nome}*. Vim pelo site.`);

export const linkPedidoCombo = () =>
  linkWhatsApp('Olá, Fermata! Quero o *Combo Fermata* (2 pizzas + refrigerante 1 L). Vim pelo site.');

export const linkPedidoBebida = (nome: string) =>
  linkWhatsApp(`Olá, Fermata! Quero acrescentar ${nome} 1 L ao pedido. Vim pelo site.`);
