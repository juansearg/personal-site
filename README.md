# personal-site — Juan Sebastián Carrizo

Sitio personal y portafolio profesional: **Data Scientist · ML & Data Engineering**.

Construido con **Astro** (salida 100% estática), **Tailwind v4** con tokens propios,
bilingüe **ES/EN**, tema **oscuro con toggle a claro** y **cero islas JS** (solo
pequeños scripts vanilla para el tema y el copiar email).

## Stack

- Astro 7 (SSG)
- Tailwind CSS v4 (tokens de diseño propios)
- MDX para proyectos y notas (Content Collections)
- Fuentes self-hosted (Inter, Space Grotesk, JetBrains Mono)
- Destino: **S3 + CloudFront** (Terraform en este mismo repo, fase infra)

## Requisitos

- Node.js **22.23+** (ver `.node-version`)

## Desarrollo

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # genera dist/
npm run preview    # sirve dist/ localmente
```

## Estructura

```
src/
├── components/     # Nav, Footer, ThemeToggle, cards, timeline…
├── content/
│   ├── proyectos/{es,en}/*.mdx
│   └── notas/{es,en}/*.mdx
├── data/           # perfil.publico.json (ES) y .en.json (EN)
├── i18n/           # diccionario UI + rutas + helpers
├── layouts/        # BaseLayout, ArticleLayout
├── lib/            # carga del perfil
├── pages/          # rutas ES y bajo /en/
├── styles/         # tokens y estilos base
└── views/          # cuerpo de páginas reutilizable por idioma
public/
└── cv/             # PDFs del CV (ES/EN) — placeholder a reemplazar
```

## Contenido

El contenido estructurado sale de `src/data/perfil.publico.*.json` (curado desde
el perfil completo; **sin teléfono**). Los proyectos y notas se escriben en MDX
bajo `src/content/`. Para publicar una nota nueva: agregá el `.mdx` en
`src/content/notas/es/` y su par en `en/` con el **mismo nombre de archivo**
(así funciona el cambio de idioma), y hacé build/deploy.

## Bilingüismo

- ES por defecto en la raíz (`/`, `/proyectos/`, `/sobre-mi/`, `/notas/`, `/cv/`, `/contacto/`).
- EN bajo `/en/` (`/en/projects/`, `/en/about/`, `/en/notes/`, `/en/cv/`, `/en/contact/`).
- Cada página emite `hreflang` ES/EN y `x-default`.
- Los slugs de proyecto/nota se comparten entre idiomas para el *language switch*.

## Pendientes

- [ ] Dominio real + actualizar `site` en `astro.config.mjs`.
- [ ] PDFs reales del CV (reemplazar los placeholder en `public/cv/`).
- [ ] Terraform S3 + CloudFront + Route53/ACM.
- [ ] GitHub Actions: build → `s3 sync` → invalidación de CloudFront.
