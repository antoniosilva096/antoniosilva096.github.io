# soyantoniosilva.com

Código de mi web personal y blog técnico: **https://soyantoniosilva.com**

Soy Antonio Silva, ingeniero de software senior especializado en backend. Aquí cuento quién soy,
cómo trabajo y lo que aprendo resolviendo problemas difíciles.

## Stack

- [Astro](https://astro.build), a partir de su plantilla oficial de blog, con tema oscuro propio.
- Artículos en Markdown y MDX, con RSS y sitemap.
- Publicada en GitHub Pages con una GitHub Action en cada push a `main`.

## Dónde está cada cosa

| Quieres cambiar… | Archivo |
|---|---|
| Textos de la portada (presentación, trayectoria, tecnologías…) | `src/data/profile.ts` |
| Estructura y estilos de la portada | `src/pages/index.astro` |
| Artículos | `src/content/blog/` |
| Cabecera y pie | `src/components/Header.astro`, `src/components/Footer.astro` |
| Estilos globales | `src/styles/global.css` |

Un artículo con `draft: true` se ve en local, pero no se publica.

## En local

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # lo mismo que hace la Action antes de publicar
```

## Verificación local

```sh
npx playwright install --with-deps chromium firefox webkit
npm test
```

Las pruebas compilan la web y arrancan una vista previa local en el puerto 4329.
Comprueban la navegación, la formación, los metadatos, la tarjeta social y la accesibilidad con axe.

## Licencia

El código es libre de reutilizar bajo la licencia MIT. Los textos, la foto y los artículos son
míos: © Antonio Silva, todos los derechos reservados.
