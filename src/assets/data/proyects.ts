import coverLoNuestro from "../imgs/project2-img1.webp";
import loNuestro2 from "../imgs/project2-img2.webp";
import loNuestro3 from "../imgs/project2-img3.webp";
import loNuestro4 from "../imgs/project2-img4.webp";

// Casa Buffa (e-commerce) queda fuera por ahora; sus capturas son project3-img*.webp

import coverEnerkits from "../imgs/project1-img1.webp";
import enerkits2 from "../imgs/project1-img2.webp";
import enerkits3 from "../imgs/project1-img3.webp";
import enerkits4 from "../imgs/project1-img4.webp";

import coverGastos from "../imgs/project4-img1.webp";
import gastos2 from "../imgs/project4-img2.webp";
import gastos3 from "../imgs/project4-img3.webp";
import gastos4 from "../imgs/project4-img4.webp";

import coverTuTurnoYa from "../imgs/project5-img1.webp";
import tuTurnoYa2 from "../imgs/project5-img2.webp";
import tuTurnoYa3 from "../imgs/project5-img3.webp";
import tuTurnoYa4 from "../imgs/project5-img4.webp";

import coverCanchita from "../imgs/project6-img1.webp";
import canchita2 from "../imgs/project6-img2.webp";
import canchita3 from "../imgs/project6-img3.webp";
import canchita4 from "../imgs/project6-img4.webp";

/**
 * - finished:    terminado y publicado para un cliente
 * - in-progress: en desarrollo (con demo online)
 * - educational: proyecto académico
 */
export type ProyectState = "finished" | "in-progress" | "educational";

export type ProyectCategory = "Frontend" | "Fullstack";

export type Proyect = {
  id: number;
  title: string;
  description: string;
  /** Tecnologías principales (3-4), de frontend a backend */
  stack: string[];
  images: string[];
  category: ProyectCategory;
  /** Sitio o demo publicada ("" si no hay) */
  url: string;
  /** Repositorio público ("" si es privado) */
  code: string;
  state: ProyectState;
};

// El orden del arreglo es el orden en pantalla: primero los proyectos terminados
const proyects: Proyect[] = [
  {
    id: 3,
    title: "Enerkits",
    description:
      "Sitio web para una empresa de paneles solares y soluciones energéticas residenciales. Incluye un catálogo interactivo de productos y kits con precios, y permite iniciar la compra directamente por WhatsApp.",
    stack: ["React", "TypeScript", "Tailwind CSS"],
    images: [coverEnerkits, enerkits2, enerkits3, enerkits4],
    category: "Frontend",
    url: "https://enerkits.vercel.app/",
    state: "finished",
    code: "https://github.com/matiibuffaRC/EnerkitsSolar",
  },
  {
    id: 1,
    title: "Complejo de alojamiento Lo Nuestro",
    description:
      "Sitio web para un complejo de alojamiento en una zona turística. Presenta las comodidades, la ubicación y los medios de contacto para que los visitantes coordinen su reserva fácilmente por WhatsApp.",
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
    description:
      "Sistema de reservas para predios deportivos: el usuario elige el predio, la cancha, la fecha y el horario que más le convienen. El administrador cuenta con un dashboard de sus predios y canchas, y un calendario con la agenda de todas las canchas para el día seleccionado.",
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
    description:
      "Sistema de gestión de turnos para peluquerías. Permite elegir sucursal, barbero y servicio, y consultar los horarios disponibles en tiempo real. Incluye un panel para cada barbero, un dashboard de administración general y autenticación con JWT.",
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
    description:
      "Aplicación de finanzas personales hecha como trabajo práctico universitario. Registra ingresos y gastos, controla un presupuesto mensual con alertas y muestra estadísticas con gráficos, búsqueda, filtros combinables y exportación a CSV.",
    stack: ["React", "Tailwind CSS", "Recharts"],
    images: [coverGastos, gastos2, gastos3, gastos4],
    category: "Frontend",
    url: "https://desarrollo-trabajo-practico2.vercel.app/",
    state: "educational",
    code: "https://github.com/matiibuffaRC/desarrollo-trabajo-practico2",
  },
];

export default proyects;
