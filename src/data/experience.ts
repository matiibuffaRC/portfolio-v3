export type ExperienceKind = "work" | "research" | "education";

export type ExperienceItem = {
    title: string;
    company: string;
    date: string;
    /** true si es la actividad actual (muestra la insignia "Actual") */
    current?: boolean;
    kind: ExperienceKind;
    desc: string;
    highlights?: string[];
    tags?: string[];
};

// Ordenada de la más reciente / actual a la más antigua
const experiences: ExperienceItem[] = [
    {
        title: "Analista de Sistemas y Procesos",
        company: "Bardó Colchones y Sommiers",
        date: "Noviembre 2026 - Actualidad",
        current: true,
        kind: "work",
        desc: "Analizo y optimizo los procesos productivos de la planta y desarrollo herramientas de software a medida que dan soporte a distintas áreas de la empresa.",
        highlights: [
            "Relevé y diagnostiqué los procesos productivos de la planta, documentando flujos e identificando cuellos de botella que derivaron en propuestas de mejora.",
            "Depuré y normalicé los datos maestros, mejorando la consistencia de la información de materiales y reduciendo errores de inventario y producción.",
            "Definí la codificación de materias primas y productos intermedios y diseñé la estructura de producto (BOM), estandarizando el maestro de materiales.",
            "Desarrollé herramientas internas que automatizaron tareas en diferentes áreas, reduciendo el tiempo de los procesos de carga y análisis.",
        ],
        tags: ["Análisis de procesos", "BPMN", "SAP ERP", "Datos maestros (BOM)", "Power Query"],
    },
    {
        title: "Desarrollador Web Freelance",
        company: "Proyectos para clientes",
        date: "Agosto 2024 - Actualidad",
        current: true,
        kind: "work",
        desc: "Diseño y desarrollo sitios y sistemas web a medida para negocios locales. Me ocupo del proceso completo: relevamiento de requerimientos, modelado de datos, desarrollo, deploy y soporte posterior.",
        highlights: [
            "Sistemas de reserva de turnos para peluquerías y predios deportivos con Next.js, PostgreSQL y Prisma, con panel de administración y confirmaciones por email.",
            "Tienda online con catálogo y filtros, panel de gestión de productos, autenticación por roles con JWT y cierre del pedido por WhatsApp.",
            "Landing pages responsivas y accesibles con Tailwind CSS, con formularios de contacto que envían correos automáticamente.",
        ],
        tags: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Prisma", "Tailwind CSS"],
    },
    {
        title: "Estudiante investigador",
        company: "Universidad Tecnológica Nacional",
        date: "Abril 2025 - Diciembre 2025",
        kind: "research",
        desc: "Formé parte de un grupo de investigación que relevó, analizó y documentó los procesos de negocio de empresas locales para detectar oportunidades de mejora y digitalización.",
        highlights: [
            "Entrevistas y relevamiento de procesos en empresas de la región.",
            "Modelado y documentación de procesos para proponer mejoras concretas.",
        ],
        tags: ["Relevamiento", "Análisis de procesos", "Documentación"],
    },
    {
        title: "Ingeniería en Sistemas de Información",
        company: "Universidad Tecnológica Nacional (UTN)",
        date: "En curso",
        current: true,
        kind: "education",
        desc: "Estudiante avanzado. La carrera me dio bases sólidas en algoritmos, estructuras de datos, bases de datos, análisis y diseño de sistemas, y gestión de proyectos.",
        tags: ["Algoritmos", "Bases de datos", "Análisis y diseño", "Gestión de proyectos"],
    },
];

export default experiences;
