import { defineConfig } from 'astro/config';

// SITE_URL e BASE_PATH permitem publicar em subcaminho (usuario.github.io/repo)
// agora e em domínio próprio depois, sem mexer no código.
const base = process.env.BASE_PATH ?? '/';

export default defineConfig({
  site: process.env.SITE_URL ?? 'https://fermatapizzaria.com.br',
  base,
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'auto' },
});
