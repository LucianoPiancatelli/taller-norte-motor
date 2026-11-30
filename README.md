# Taller Norte Motor: landing page de un taller mecánico

Landing page para un taller mecánico ficticio de zona norte de Buenos Aires, hecha con HTML semántico, Tailwind CSS y JavaScript sin frameworks. Es el proyecto 1 de 5 de mi portfolio.

**Demo:** https://taller-norte-motor.netlify.app

> Proyecto de demostración: el taller, la dirección, el teléfono y las reseñas son ficticios.

![Vista de escritorio del hero](docs/desktop.webp)

<p align="center">
  <img src="docs/mobile.webp" alt="Vista en celular del hero con el botón de WhatsApp" width="300">
</p>

## El problema

Un taller de barrio consigue clientes por recomendación, pero muchas veces no tiene una forma simple de recibir pedidos de turno desde internet. La mayoría de los clientes llega desde el celular, desconfía de los presupuestos sorpresa y quiere resolver todo por WhatsApp.

## La solución

Una página de una sola pantalla de scroll con un único objetivo: **que el visitante pida un turno**. Para eso:

- El botón "Pedir turno por WhatsApp" aparece en el hero, en el encabezado (también en celular), después de los servicios y después del proceso de trabajo. Abre WhatsApp con un mensaje ya escrito.
- Para quien prefiere no usar WhatsApp, hay un formulario de turno con validación y envío a Netlify Forms.
- El contenido responde a las dudas que frenan a un cliente: precio cerrado antes de empezar, garantía por escrito, repuestos con factura y tiempos.

## Secciones

1. **Hero** con titular, propuesta de valor y llamado a WhatsApp.
2. **Servicios:** los 6 servicios principales.
3. **Por qué elegirnos:** 4 garantías concretas.
4. **Cómo trabajamos:** el proceso en 4 pasos, diseñado como una orden de trabajo de papel.
5. **Reseñas** (marcadas como ejemplo).
6. **Preguntas frecuentes** en acordeón.
7. **Contacto:** formulario, horarios y mapa.
8. **Pie de página** con contacto y horarios.

![Sección "Cómo trabajamos" con la orden de trabajo](docs/work-order.webp)

## Stack

| Herramienta | Para qué |
|---|---|
| HTML5 semántico | Estructura, accesibilidad y SEO |
| Tailwind CSS v4 (CLI) | Estilos, con tokens de diseño en `@theme` |
| JavaScript (sin frameworks) | Menú móvil y validación del formulario |
| Netlify | Hosting, build y Netlify Forms |

## Decisiones técnicas

- **Tailwind con su CLI, no con el CDN.** El CDN carga Tailwind completo y lo procesa en el navegador. Con la CLI, el build genera un CSS minificado (unos 19 KB) que solo tiene las clases usadas. Netlify corre `npm run build` en cada deploy, así que el CSS generado no se versiona.
- **Sin framework de JavaScript.** Es una página estática con dos interacciones. React o Vue habrían sumado peso y un paso de build más sin aportar nada.
- **Acordeón con `<details>` y `<summary>` nativos.** El navegador ya resuelve el teclado y el lector de pantalla, sin JavaScript. Un acordeón hecho a mano obliga a manejar `aria-expanded` y los eventos, y es más fácil romperlo.
- **Fuentes servidas desde el propio sitio.** Inter y Barlow Semi Condensed van en `woff2`, solo con el subconjunto latino (que incluye tildes y ñ). Las dos que se ven en el hero se cargan con `preload`. Esto eliminó el pedido a Google Fonts que bloqueaba el primer dibujado de la página, y el visitante no queda registrado en un tercero.
- **Imagen del hero en WebP con `srcset`.** Hay dos tamaños (19 KB y 34 KB) y el navegador elige según la pantalla. Lleva `width` y `height` para que no haya saltos de layout, y `fetchpriority="high"` porque es el elemento más grande de la primera pantalla.
- **Formulario:**
  - Netlify Forms, con un campo trampa (`netlify-honeypot`) contra spam.
  - Validación en el cliente con mensajes concretos: "Escribí un teléfono con código de área", no "Campo inválido".
  - Los errores se asocian a cada campo con `aria-describedby` y `aria-invalid`, y al enviar con errores el foco va al primero.
  - El envío se hace con `fetch`, cubriendo los estados de enviando, éxito y error.
- **Contraste verificado a mano.**
  - El texto blanco sobre el naranja de marca da 3.05:1, debajo del mínimo AA de 4.5:1. Por eso los botones llevan texto azul petróleo (4.86:1).
  - El hover aclara el naranja en vez de oscurecerlo: oscurecido, el contraste bajaba a 3.82:1. Lighthouse no mide estados hover, así que esto se revisó a mano.
- **Foco visible de dos colores.** Es azul petróleo sobre fondos claros y naranja sobre fondos oscuros, porque el naranja sobre el gris claro no llega al 3:1 que se pide para elementos que no son texto.
- **SEO local:** metadatos, Open Graph, `sitemap.xml`, `robots.txt` y datos estructurados JSON-LD de tipo `AutoRepair`, con dirección y horarios.

## Sistema de diseño

| Token | Valor | Uso |
|---|---|---|
| Petróleo | `#0F2A3D` | Fondos oscuros y títulos |
| Naranja | `#F26B1D` | Botones (con texto petróleo) |
| Naranja claro | `#F58A4B` | Hover de botones |
| Gris claro | `#F4F5F7` | Secciones alternas |
| Texto | `#1B2430` | Texto principal |
| Texto secundario | `#4B5868` | Descripciones (7.25:1 sobre blanco) |
| Títulos | Barlow Semi Condensed 600 | |
| Texto | Inter 400, 500 y 600 | |

## Resultados de Lighthouse

Medido sobre el sitio publicado el 30/11/2026, con Lighthouse 12:

| Dispositivo | Performance | Accesibilidad | Buenas prácticas | SEO |
|---|---|---|---|---|
| Celular | 99 | 100 | 100 | 100 |
| Escritorio | 91 | 100 | 100 | 100 |

Pruebas manuales:

- **Teclado:** link "Saltar al contenido", foco visible en fondos claros y oscuros, menú móvil que abre con Enter y cierra con `Escape` devolviendo el foco al botón, y preguntas frecuentes que se abren con Enter.
- **Formulario:** enviado vacío muestra los 4 errores y lleva el foco al primero. Un teléfono con letras se rechaza.
- **Celular:** sin scroll horizontal a 375 px de ancho.

## Cómo correrlo en local

Requiere Node.js 18 o superior.

```bash
npm install
npm run dev      # Tailwind en modo watch
```

En otra terminal, serví la carpeta con cualquier servidor estático, por ejemplo:

```bash
python -m http.server 5500
```

y abrí http://localhost:5500. El formulario solo se envía en Netlify: en local vas a ver el mensaje de error, que es el comportamiento esperado.

Para generar el sitio de producción: `npm run build`. Arma la carpeta `dist/` solo con lo que el sitio necesita (HTML, CSS minificado, JS, imágenes y fuentes), y Netlify publica esa carpeta. Así los archivos fuente (`package.json`, `src/`, el README) nunca quedan públicos.

## Estructura

```
├── index.html          # Página completa
├── src/input.css       # Tailwind: tokens, fuentes y componentes
├── js/main.js          # Menú móvil y formulario
├── fonts/              # Fuentes woff2 propias
├── img/                # Imágenes optimizadas (WebP) y favicon
├── docs/               # Capturas para este README
├── scripts/            # copy-static.mjs: arma dist/ con los archivos públicos
├── netlify.toml        # Build en Netlify (publica dist/)
├── robots.txt
└── sitemap.xml
```

## Créditos y licencias

- **Foto del hero:** Magnific (ex Freepik), licencia gratuita.
- **Fuentes:** [Inter](https://rsms.me/inter/) y [Barlow Semi Condensed](https://github.com/jpt/barlow), las dos con licencia SIL Open Font License 1.1.
- **Mapa:** © colaboradores de [OpenStreetMap](https://www.openstreetmap.org/copyright).

## Pendientes

- [ ] Diseño en Figma y link en este README.
- [ ] Completar autor y link de la foto en los créditos.

---

Diseño y desarrollo: Luciano Piancatelli · [Portfolio](https://lucianopiancatelli.netlify.app/)
