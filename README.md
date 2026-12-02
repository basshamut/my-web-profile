# Jesús Fajardo — Portfolio

Sitio personal construido con **Astro + Vite + pnpm**. Estilo minimalista con tema claro/oscuro y CV generado desde la propia web.

## Requisitos
- Node.js 18.17+ o 20+
- pnpm 9+

## Comandos

```bash
pnpm install
pnpm dev         # servidor de desarrollo en http://localhost:4321
pnpm build       # build de producción en ./dist + PDF del CV
pnpm preview     # previsualiza el build
pnpm generate:cv # regenera el PDF a partir de ./dist/cv (requiere build previo)
```

## Estructura

```
src/
  components/    # Header, Footer, ThemeToggle, ContactEmail
  data/          # cv.ts (fuente única de contenido de la web y del CV)
  layouts/       # Layout base y CvLayout para impresión
  pages/         # index.astro (home) y cv.astro (CV imprimible, noindex)
  styles/        # global.css (tokens + dark mode)
public/
  CV_Jesus_Fajardo.pdf
scripts/
  generate-cv.mjs
```

## Personalización
Edita los datos en `src/data/cv.ts`; tanto la home como `/cv` y el PDF consumen ese archivo. Los estilos de la web están en `src/styles/global.css`.

## Generación del CV
`pnpm build` compila Astro y después genera `public/CV_Jesus_Fajardo.pdf` y `dist/CV_Jesus_Fajardo.pdf` con Puppeteer a partir de la ruta `/cv`. El Dockerfile incluye las dependencias de Chromium necesarias para el build headless.
