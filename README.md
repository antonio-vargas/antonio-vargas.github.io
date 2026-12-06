# Portafolio · Antonio Vargas Vergaray

Sitio personal hecho con **Next.js (App Router) + TypeScript + Tailwind CSS v4**, exportado como sitio 100 % estático y publicado en **GitHub Pages**.

- Formulario de contacto con `react-hook-form` + `zod`, enviado a [Web3Forms](https://web3forms.com) (sin backend).
- Animaciones con `motion`, que respetan `prefers-reduced-motion`.
- Modo oscuro por defecto con selector claro/oscuro.
- Todo el contenido está en [`src/data/portfolio.ts`](src/data/portfolio.ts).

## Requisitos

- Node.js 20.9 o superior (recomendado 22)
- npm

## Instalación y desarrollo local

```bash
npm install
cp .env.example .env.local   # opcional: completa las variables
npm run dev                  # http://localhost:3000
```

Otros comandos:

| Comando             | Qué hace                                         |
| ------------------- | ------------------------------------------------ |
| `npm run build`     | Genera el sitio estático en `out/`               |
| `npm run start`     | Sirve `out/` localmente para revisarlo           |
| `npm run typecheck` | Revisa los tipos con TypeScript                  |

> Para probar el build con un basePath localmente:
> `NEXT_PUBLIC_BASE_PATH=/portfolio npm run build` y sirve `out/` bajo `/portfolio`.

## Editar el contenido

Abre [`src/data/portfolio.ts`](src/data/portfolio.ts) y cambia textos, enlaces, habilidades, proyectos o experiencia. Los componentes leen todo de ahí.

**Antes de publicar:** cambia `email` (en `site`) por tu email público; ahora tiene un valor de ejemplo.

Para imágenes en `public/`, usa la función `asset()` de [`src/lib/utils.ts`](src/lib/utils.ts) para que la ruta incluya el basePath:

```tsx
<img src={asset("/images/foto.webp")} alt="…" />
```

Los enlaces internos con `next/link` ya incluyen el basePath automáticamente.

## Variables de entorno

| Variable                    | Para qué sirve                                                                                       |
| --------------------------- | ---------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_BASE_PATH`     | Prefijo de rutas. Vacío si el repo se llama `<usuario>.github.io`; `/<nombre-del-repo>` en otro caso. |
| `NEXT_PUBLIC_SITE_URL`      | Dominio público sin barra final (p. ej. `https://antonio-vargas.github.io`). Se usa en Open Graph.     |
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Access key de Web3Forms para el formulario de contacto.                                              |

Todas son `NEXT_PUBLIC_*`: se incrustan en el JavaScript en el momento del build, así que **son visibles para cualquiera**. La access key de Web3Forms está pensada para eso (solo permite enviarte correos a ti); aun así puedes restringir el dominio desde su panel.

### Configurarlas en GitHub

En el repositorio: **Settings → Secrets and variables → Actions**.

1. Pestaña **Variables → New repository variable**:
   - `NEXT_PUBLIC_BASE_PATH` (opcional): si no la defines, el workflow usa la ruta que asigna GitHub Pages (`""` para `<usuario>.github.io`, `/<repo>` para los demás). Defínela solo si usas un dominio propio (vacía o `/`) o algo distinto.
   - `NEXT_PUBLIC_SITE_URL` (opcional): por defecto `https://<host de Pages>`.
2. Pestaña **Secrets → New repository secret**:
   - `NEXT_PUBLIC_WEB3FORMS_KEY`: tu access key. (También se acepta como variable.)

### Obtener la key de Web3Forms

1. Entra en <https://web3forms.com>, escribe el email donde quieres recibir los mensajes y crea la access key.
2. Guárdala como secret `NEXT_PUBLIC_WEB3FORMS_KEY` (y en `.env.local` para probar en local).

Sin key, el formulario valida igual pero muestra un aviso pidiendo contactar por email o LinkedIn.

## Publicar en GitHub Pages

1. Sube el proyecto a un repositorio de GitHub con la rama `main`.
2. En **Settings → Pages → Build and deployment**, elige **Source: GitHub Actions**.
3. Haz push a `main` (o lanza el workflow a mano desde **Actions → Deploy to GitHub Pages → Run workflow**).
4. El workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) instala dependencias, ejecuta `next build`, sube `out/` con `actions/upload-pages-artifact` y publica con `actions/deploy-pages`.
5. La URL aparece en el resumen del job `deploy`: `https://<usuario>.github.io/` o `https://<usuario>.github.io/<repo>/`.

`public/.nojekyll` evita que GitHub Pages ignore la carpeta `_next/`.

## Estructura

```
src/
  app/            layout.tsx, page.tsx, globals.css, icon.svg, opengraph-image.tsx
  components/     Navbar, Hero, About, Skills, FreelanceProjects, Experience, Contact, Footer, ThemeToggle…
  components/ui/  Button, Card, Badge, Input, Textarea, Field
  data/           portfolio.ts  ← contenido editable
  lib/            contactSchema.ts, utils.ts
.github/workflows/deploy.yml
public/.nojekyll
```

## Restricciones del export estático

GitHub Pages no ejecuta servidor, así que el proyecto no usa API Routes, Server Actions, middleware, ISR, `cookies()`/`headers()` ni rutas dinámicas sin `generateStaticParams`. Si agregas páginas, deben poder generarse en el build.
