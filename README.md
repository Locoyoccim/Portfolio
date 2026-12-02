# Portfolio · Carlos Hernández

Portfolio bilingüe (ES/EN) de Carlos Hernández, Product Engineer full-stack.

- **Stack:** Astro 7 (salida estática), React solo para islas interactivas, CSS con tokens en tres capas.
- **Idiomas:** español en `/`, inglés en `/en/`. Slugs traducidos en `src/i18n/utils.ts` (`routes`).
- **Temas:** claro y oscuro con selector manual, persistencia en `localStorage` y detección del sistema.
- **Tipografía:** Sora e Inter autoalojadas con `@fontsource-variable`.

## Scripts

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | `astro check` + build estático en `dist/` |
| `npm run preview` | Sirve `dist/` en local |

Requiere Node 22.23.4 o superior (ver `.nvmrc`). Netlify toma el build y la versión de Node de `netlify.toml`.

## Estructura

```
src/
  styles/tokens/   primitivos, semánticos (por tema), tipo, espacio, movimiento
  i18n/            textos de interfaz y helpers de rutas por idioma
  layouts/         BaseLayout (head, tema, skip link, cabecera)
  components/      layout/ (Header, MainNav, Footer, idioma, tema), ui/, contact/, seo/, home/
  pages/           /, /en/, contacto, proyectos, experiencia, sobre-mi (+ /en/…), 404
```
