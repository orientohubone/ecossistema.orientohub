# Guia de Reutilização — Campanha Black Friday

Este guia documenta todos os componentes, páginas, preços promocionais e rotas da campanha **Black Friday** no projeto. Todos os trechos foram mantidos no código como comentários marcados com:

```txt
Black Friday (reutilizar na próxima campanha):
```

Para localizar rapidamente todos os pontos no editor, basta buscar por `Black Friday (reutilizar na próxima campanha):`.

---

## 1. Arquivos dedicados da campanha (intactos)

Estes arquivos contêm a arte, os componentes base e a página de regulamento da campanha e não precisaram ser alterados:

- `src/bf-2026/BlackFridayBanner.tsx` — Banner superior exibido acima do header (`Black Friday 2026`, botão *"Confira as ofertas"*).
- `src/bf-2026/BlackFridaySeal.tsx` — Componente do selo visual (*"Black Friday: 50% OFF"*).
- `src/bf-2026/faixa-black-friday-recortada.png` — Arte usada na faixa animada (marquee) do header.
- `src/bf-2026/selo-bf.png` — Imagem do selo.
- `src/pages/BlackFridayRegulationPage.tsx` — Página completa do regulamento (`/regulamento-black-friday`), lista de serviços participantes, condições e prazos.

> **Na próxima edição:** atualize o ano (`2026` → novo ano), percentual de desconto, datas/regras em `BlackFridayBanner.tsx`, `BlackFridayRegulationPage.tsx`, `BlackFridaySeal.tsx` e nas artes da pasta `src/bf-2026/` (se houver nova arte).

---

## 2. Checklist para reativar a campanha

### A. Banners, faixa e selos globais

| Arquivo | O que descomentar | Observações |
| :--- | :--- | :--- |
| `src/layouts/MainLayout.tsx` | Import de `BlackFridayBanner` e `<BlackFridayBanner />` | Exibe o banner no topo de todas as páginas públicas. |
| `src/components/layout/Header.tsx` | Import de `blackFridayMarqueeArt`, componente `HeaderBlackFridayMarquee` e `<HeaderBlackFridayMarquee />` | Exibe a faixa amarela animada logo acima da navbar. |
| `src/components/layout/Footer.tsx` | Import de `BlackFridaySeal`, item `{ to: '/regulamento-black-friday', label: 'Regulamento Black Friday' }` em `navigationLinks` e bloco do selo `50% OFF em diversos serviços` | Mantém o selo e o link do regulamento no rodapé. |
| `src/components/components.tsx` | Import de `BlackFridaySeal` e bloco do selo `50% OFF em diversos serviços` | Seção *"Sua empresa no digital"* exibida na Home. |

---

### B. Catálogo de Serviços (`ServiceDeck` e `ServicesCatalogPage`)

| Arquivo | O que descomentar / ajustar | Observações |
| :--- | :--- | :--- |
| `src/components/ServiceDeck.tsx` | 1. Import de `BlackFridaySeal`<br>2. `blackFridayExcluded`<br>3. `const hasBlackFridayOffer = !blackFridayExcluded.has(service.slug) && value !== undefined;` (remover `const hasBlackFridayOffer = false;`)<br>4. `<BlackFridaySeal ... />` | O `ServiceDeck` calcula automaticamente 50% de desconto (`originalValue / 2`) para os serviços que **não** estão em `blackFridayExcluded` (`estrategia`, `inovacao`, `marketing`, `dominio`, `design`). |
| `src/pages/ServicesCatalogPage.tsx` | Import de `BlackFridaySeal`, selo `50% OFF em diversos serviços` e link `Consulte o regulamento da campanha` | Topo da página `/servicos`. |

---

### C. Páginas individuais de serviços (Preços + Selos)

Cada página abaixo possui o bloco de preço promocional comentado logo acima do preço regular atual. Ao reativar, **descomente o bloco da Black Friday** e **comente (ou remova) o `<p>` do preço regular**:

1. `src/pages/BrandsServicePage.tsx` — Import de `BlackFridaySeal`, selo no card, `De R$ 425,00` → `R$ 212,50` (`50% OFF · Black Friday`).
2. `src/pages/EcommerceServicePage.tsx` — Import de `BlackFridaySeal`, selo no card, `De R$ 849,00` → `R$ 424,50` (`50% OFF · Black Friday`).
3. `src/pages/GoogleBusinessServicePage.tsx` — Import de `BlackFridaySeal`, selo no card, `De R$ 499,00` → `R$ 249,50` (`50% OFF · Black Friday`).
4. `src/pages/IntelligentSystemsServicePage.tsx` — Import de `BlackFridaySeal`, selo no card, `De R$ 3.500,00` → `R$ 1.750,00` (`50% OFF · Black Friday`).
5. `src/pages/NamingServicePage.tsx` — Import de `BlackFridaySeal`, selo no card, `De R$ 349,00` → `R$ 174,50` (`50% OFF · Black Friday`).
6. `src/pages/PaidMediaServicePage.tsx` — Import de `BlackFridaySeal`, selo no card, Gestão recorrente (`R$ 600/mês` → `R$ 300/mês`) e Campanha avulsa (`R$ 170` → `R$ 85`).
7. `src/pages/SitesServicePage.tsx` — Import de `BlackFridaySeal`, selo no card, `De R$ 997,00` → `R$ 498,50` (`50% OFF · Black Friday`).

---

### D. Rota de regulamento, SEO e pré-render

| Arquivo | O que descomentar / atualizar |
| :--- | :--- |
| `src/App.tsx` | Import de `BlackFridayRegulationPage` e `<Route path="regulamento-black-friday" ... />` |
| `scripts/prerender-public.mjs` | Objeto da rota `/regulamento-black-friday` dentro do array `pages` (atualizar ano/descrição se necessário) |
| `public/sitemap.xml` | Tag `<url>` de `https://orientohub.com.br/regulamento-black-friday` (atualizar `<lastmod>`) |
| `public/llms.txt` | Link `- [Regulamento Black Friday ...](https://orientohub.com.br/regulamento-black-friday)` |

---

## 3. Como validar após reativar (ou desativar)

Depois de editar os arquivos, rode os comandos abaixo para garantir que não há imports faltando, erros de TypeScript ou problemas no pré-render:

```bash
npx tsc --noEmit
npm run build
```

Se `npx tsc --noEmit` e `npm run build` terminarem sem erros, todas as rotas públicas (incluindo a pré-renderização em `dist/`) estarão prontas para publicação.
