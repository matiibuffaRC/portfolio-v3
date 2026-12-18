# Portfolio · Matías Buffa

Portfolio personal de **Matías Buffa**, Analista de Sistemas y Procesos, desarrollador Full Stack y estudiante de Ingeniería en Sistemas de Información (UTN).

🔗 **Sitio:** [matiibuffa.vercel.app](https://matiibuffa.vercel.app/)

## Secciones

- **Inicio:** presentación con texto animado y una ventana de código decorativa.
- **Proyectos:** trabajos para clientes y proyectos académicos, con estado, funcionalidades destacadas, filtro por categoría, galería de capturas con visor a pantalla completa y links al sitio y al código.
- **Servicios:** qué ofrezco a negocios y cómo es el proceso de trabajo, con llamado a la acción.
- **Experiencia:** línea de tiempo con el trabajo actual, experiencia freelance, investigación y formación.
- **Sobre mí:** biografía, datos rápidos, enfoque de trabajo y habilidades técnicas agrupadas por categoría.
- **Tecnologías:** carruseles con las herramientas con las que trabajo.
- **Contacto:** formulario con validación y protección anti-spam (Formspree), más correo, LinkedIn y GitHub.

Extras: barra de progreso de lectura; botón para volver arriba; transición circular al cambiar de tema y efecto *spotlight* en las tarjetas.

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
├── data/              # contenido editable: perfil, proyectos, servicios, experiencia, habilidades y tecnologías
├── components/
│   ├── header/        # header, menú lateral y navegación (scroll spy)
│   ├── home/          # secciones de la página
│   │   ├── hero/      # piezas del inicio (ventana de código, texto animado)
│   │   └── projects/  # sección de proyectos (filtro, lista, tarjetas y visor)
│   ├── ui/            # piezas reutilizables: Reveal, SectionHeading, toasts, progreso
│   ├── footer/
│   └── icons.tsx      # íconos SVG como componentes
├── hooks/             # useInView, useSpotlight
├── App.tsx
└── index.css
```

## Contacto

- Correo: [matbuffa05@gmail.com](mailto:matbuffa05@gmail.com)
- LinkedIn: [Matías Buffa](https://www.linkedin.com/in/mat%C3%ADas-buffa-b4b901358/)
- GitHub: [@matiibuffaRC](https://github.com/matiibuffaRC)
