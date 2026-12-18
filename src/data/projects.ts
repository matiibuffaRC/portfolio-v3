import coverLoNuestro from "../assets/imgs/project2-img1.webp";
import loNuestro2 from "../assets/imgs/project2-img2.webp";
import loNuestro3 from "../assets/imgs/project2-img3.webp";
import loNuestro4 from "../assets/imgs/project2-img4.webp";

// Casa Buffa (e-commerce) queda fuera por ahora; sus capturas son project3-img*.webp

import coverEnerkits from "../assets/imgs/project1-img1.webp";
import enerkits2 from "../assets/imgs/project1-img2.webp";
import enerkits3 from "../assets/imgs/project1-img3.webp";
import enerkits4 from "../assets/imgs/project1-img4.webp";

import coverGastos from "../assets/imgs/project4-img1.webp";
import gastos2 from "../assets/imgs/project4-img2.webp";
import gastos3 from "../assets/imgs/project4-img3.webp";
import gastos4 from "../assets/imgs/project4-img4.webp";

import coverTuTurnoYa from "../assets/imgs/project5-img1.webp";
import tuTurnoYa2 from "../assets/imgs/project5-img2.webp";
import tuTurnoYa3 from "../assets/imgs/project5-img3.webp";
import tuTurnoYa4 from "../assets/imgs/project5-img4.webp";

import coverCanchita from "../assets/imgs/project6-img1.webp";
import canchita2 from "../assets/imgs/project6-img2.webp";
import canchita3 from "../assets/imgs/project6-img3.webp";
import canchita4 from "../assets/imgs/project6-img4.webp";

/**
 * - finished:    terminado y publicado para un cliente
 * - in-progress: en desarrollo (con demo online)
 * - educational: proyecto académico
 */
export type ProjectState = "finished" | "in-progress" | "educational";

export type ProjectCategory = "Frontend" | "Fullstack";

export type Project = {
  id: number;
  title: string;
  /** Rubro o tipo de proyecto, se muestra arriba del título */
  kind: string;
  description: string;
  /** 2-3 funcionalidades o logros destacados */
  highlights: string[];
  /** Tecnologías principales (3-4), de frontend a backend */
  stack: string[];
  images: string[];
  category: ProjectCategory;
  /** Sitio o demo publicada ("" si no hay) */
  url: string;
  /** Repositorio público ("" si es privado) */
  code: string;
  state: ProjectState;
};

// El orden del arreglo es el orden en pantalla: primero los proyectos terminados
const projects: Project[] = [
  {
    id: 3,
    title: "Enerkits",
    kind: "Energía solar · Cliente",
    description:
      "Sitio web para una empresa de paneles solares y soluciones energéticas residenciales, pensado para que el cliente compare productos y pida su kit sin vueltas.",
    highlights: [
      "Catálogo interactivo de productos y kits con precios",
      "Inicio de la compra directo por WhatsApp",
      "Diseño responsive con foco en la conversión",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS"],
    images: [coverEnerkits, enerkits2, enerkits3, enerkits4],
    category: "Frontend",
    url: "https://enerkits.vercel.app/",
    state: "finished",
    code: "https://github.com/matiibuffaRC/EnerkitsSolar",
  },
  {
    id: 1,
    title: "Complejo Lo Nuestro",
    kind: "Turismo · Cliente",
    description:
      "Sitio web para un complejo de alojamiento en una zona turística. Muestra lo que ofrece el lugar y facilita que los visitantes coordinen su estadía.",
    highlights: [
      "Presentación de las comodidades y servicios del complejo",
      "Ubicación y medios de contacto siempre a mano",
      "Reservas coordinadas por WhatsApp en un clic",
    ],
    stack: ["React", "Tailwind CSS"],
    images: [coverLoNuestro, loNuestro2, loNuestro3, loNuestro4],
    category: "Frontend",
    url: "https://lonuestro.vercel.app/",
    state: "finished",
    code: "https://github.com/matiibuffaRC/cabanias-lo-nuestro",
  },
  {
    id: 6,
    title: "Canchita | Turnos",
    kind: "Reservas deportivas",
    description:
      "Sistema de reservas para predios deportivos: el jugador elige predio, cancha, fecha y horario, y el dueño gestiona todo desde su propio panel.",
    highlights: [
      "Reserva guiada por predio, cancha, fecha y horario",
      "Dashboard para administrar predios y canchas",
      "Calendario con la agenda de todas las canchas del día",
    ],
    stack: ["Next.js", "PostgreSQL", "Prisma"],
    images: [coverCanchita, canchita2, canchita3, canchita4],
    category: "Fullstack",
    url: "https://canchitaturnos.vercel.app/",
    state: "in-progress",
    code: "",
  },
  {
    id: 5,
    title: "TuTurnoYa",
    kind: "Peluquerías · Gestión de turnos",
    description:
      "Sistema de turnos para peluquerías con varias sucursales, barberos y servicios, con paneles separados para cada rol.",
    highlights: [
      "Turnos por sucursal, barbero y servicio",
      "Horarios disponibles en tiempo real",
      "Panel por barbero, dashboard general y autenticación con JWT",
    ],
    stack: ["React", "Express", "Prisma", "SQLite"],
    images: [coverTuTurnoYa, tuTurnoYa2, tuTurnoYa3, tuTurnoYa4],
    category: "Fullstack",
    url: "",
    state: "educational",
    code: "https://github.com/matiibuffaRC/TuTurnoYa",
  },
  {
    id: 4,
    title: "Gestor de gastos",
    kind: "Finanzas personales · UTN",
    description:
      "Aplicación de finanzas personales hecha como trabajo práctico universitario para registrar ingresos y gastos y entender a dónde va la plata.",
    highlights: [
      "Presupuesto mensual con alertas",
      "Estadísticas con gráficos interactivos",
      "Búsqueda, filtros combinables y exportación a CSV",
    ],
    stack: ["React", "Tailwind CSS", "Recharts"],
    images: [coverGastos, gastos2, gastos3, gastos4],
    category: "Frontend",
    url: "https://desarrollo-trabajo-practico2.vercel.app/",
    state: "educational",
    code: "https://github.com/matiibuffaRC/desarrollo-trabajo-practico2",
  },
];

export default projects;
