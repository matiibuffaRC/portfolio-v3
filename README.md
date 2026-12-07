# Portfolio · Matías Buffa

Portfolio personal de **Matías Buffa**, desarrollador Full Stack y estudiante de Ingeniería en Sistemas de Información (UTN).

🔗 **Sitio:** [matiibuffa.vercel.app](https://matiibuffa.vercel.app/)

## Secciones

- **Proyectos:** trabajos para clientes y proyectos académicos, con filtro por categoría, tecnologías usadas, galería de capturas y links al sitio y al código.
- **Experiencia:** línea de tiempo con experiencia freelance y de investigación.
- **Sobre mí:** biografía y habilidades técnicas agrupadas por categoría.
- **Tecnologías:** carruseles con las herramientas con las que trabajo.
- **Contacto:** formulario con validación y protección anti-spam (Formspree), más correo, LinkedIn y GitHub.

## Stack

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Formspree](https://formspree.io/) para el envío del formulario
- Deploy en [Vercel](https://vercel.com/)

## Detalles de implementación

- **Accesibilidad:** navegación completa por teclado, foco visible, enlace para saltar al contenido, menú móvil con foco atrapado, carruseles con soporte de flechas y anuncios para lectores de pantalla, y respeto de `prefers-reduced-motion`.
- **Tema claro/oscuro:** respeta la preferencia del sistema, se guarda en `localStorage` y se aplica antes del primer pintado para evitar parpadeos.
- **Rendimiento:** imágenes en WebP con carga diferida, animaciones con `transform`/`opacity` y un único `IntersectionObserver` para las apariciones. Sin librerías de UI: los íconos son SVG inline.
- **SEO:** metadatos Open Graph, datos estructurados (JSON-LD), `robots.txt` y `sitemap.xml`.

## Desarrollo local

Requiere Node.js 20 o superior.

```bash
pnpm install
pnpm dev         # servidor de desarrollo
pnpm build       # build de producción en dist/
pnpm preview     # sirve el build localmente
pnpm lint        # ESLint
```

## Estructura

```
src/
├── assets/
│   ├── icons/         # íconos y logos de tecnologías
│   └── imgs/          # capturas de los proyectos
├── data/              # proyectos y habilidades (contenido editable)
├── components/
│   ├── header/        # header, menú lateral y navegación (scroll spy)
│   ├── home/          # secciones de la página
│   │   └── projects/  # sección de proyectos (filtro, lista y tarjetas)
│   ├── footer/
│   └── icons.tsx      # íconos SVG como componentes
├── App.tsx
└── index.css
```

## Contacto

- Correo: [matbuffa05@gmail.com](mailto:matbuffa05@gmail.com)
- LinkedIn: [Matías Buffa](https://www.linkedin.com/in/mat%C3%ADas-buffa-b4b901358/)
- GitHub: [@matiibuffaRC](https://github.com/matiibuffaRC)
