# Fermata Pizzaria: site

Site de uma página que leva o cliente a pedir pizza pelo WhatsApp. Sem formulário, sem carrinho, **sem preços** (os valores variam e são combinados na conversa).

Documentos: [PRD](docs/PRD.md) · [PRODUCT.md](PRODUCT.md) · [spec da feature 001](specs/001-fundacao-primeira-versao/spec.md) · [constitution](.specify/memory/constitution.md)

## Rodar

```bash
npm install
npm run dev          # http://localhost:4321
npm test             # testes dos links do WhatsApp e do cardápio
npm run build        # gera dist/ e verifica: sem "R$", links wa.me, caminhos com base
```

## Editar conteúdo (sem mexer no visual)

- Cardápio, combo, bebidas e brinde: `src/data/cardapio.ts` (não existe campo de preço de propósito).
- Telefone, Instagram, cidade e mensagem padrão: `src/data/contato.ts`.
- Textos das seções: `src/components/*.astro`.

## Publicar no GitHub Pages

1. Criar o repositório no GitHub e enviar a branch `main`.
2. Em **Settings → Pages → Source**, escolher **GitHub Actions**.
3. O workflow `.github/workflows/deploy.yml` publica em `https://<usuario>.github.io/<repositorio>/` (usa `BASE_PATH` e `SITE_URL` automaticamente).
4. Com domínio próprio: definir as variáveis de repositório `PAGES_SITE_URL` (ex.: `https://fermatapizzaria.com.br`) e `PAGES_BASE_PATH` (`/`) e configurar o domínio em Settings → Pages.

Teste local em subcaminho: `BASE_PATH=/fermata-pizzaria npm run build` (no Git Bash do Windows use `MSYS_NO_PATHCONV=1`).

## Imagens provisórias

As imagens em `src/assets/` são recortes de prints do Instagram (`docs/refs/`), gerados por `npm run prepare:images`. Trocar pelos originais do dono (logo vetorial, fotos em alta) e confirmar autorização de uso.

## Pendências de conteúdo (confirmar com o dono)

- Cardápio completo (o print do story estava cortado; pode haver mais itens) e tamanho da pizza.
- Regra do brinde de brigadeiro (todas as pizzas? sempre?).
- Dias e horários de funcionamento, área e taxa de entrega, endereço, formas de pagamento.
- Cores exatas da marca (as atuais foram estimadas do logo) e logo em vetor.
- Texto da seção "Boa massa pede uma pausa" (diz que a massa fica leve e aerada; validar com o dono).
- Domínio próprio: o `llms.txt` (e `cardapio.md`, `massa.md`) já é gerado no build a partir dos dados do site, usando `SITE_URL`; no domínio próprio basta definir `SITE_URL`. Sitemap e SEO local entram na feature 006.
