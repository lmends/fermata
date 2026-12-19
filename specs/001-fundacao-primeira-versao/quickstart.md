# Quickstart: validar a feature 001

Pré-requisitos: Node ≥ 22.23, npm.

```bash
npm install
npm run prepare:images   # recorta os prints de docs/refs em src/assets
npm test                 # testes unitários
npm run build            # build estático em dist/ (+ check-build)
npm run preview          # http://localhost:4321
```

Verificações:
1. Botão "Pedir no WhatsApp" no hero abre `wa.me/5532984015105` com a mensagem padrão (US1).
2. Cada "Pedir esta" cita o sabor certo; nenhum `R$` na página (US2, SC-002/003). `npm run build` roda `check-build` que falha se houver preço.
3. Marca reconhecível e movimento ao rolar; com "reduzir movimento" ativado no sistema, tudo estático e completo (US3, SC-006).
4. Build em subcaminho: `BASE_PATH=/fermata-pizzaria npm run build && npm run preview` e conferir imagens, fontes e links (US4, FR-012).
5. Lighthouse mobile (Chrome DevTools): ≥ 95 desempenho, 100 nos demais (SC-005).
6. Deploy: push na `main` dispara `.github/workflows/deploy.yml` (Settings → Pages → Source: GitHub Actions).
