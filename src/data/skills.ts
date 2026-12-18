import type { ComponentType } from "react";
import { DatabaseIcon, SearchIcon, ServerIcon, WebIcon, WrenchIcon } from "../components/icons";

type SkillCategory = {
    id: number;
    categoryName: string;
    icon: ComponentType<{ className?: string }>;
    technologies: string[];
};

// Mismas categorías y tecnologías que el CV (public/MatiasBuffaCVP.pdf)
const skills: SkillCategory[] = [
    {
        id: 1,
        categoryName: "Análisis de procesos",
        icon: SearchIcon,
        technologies: ["BPMN", "UML", "SAP ERP", "Datos maestros (BOM)", "Relevamiento de requerimientos", "Power Query"],
    },
    {
        id: 2,
        categoryName: "Frontend",
        icon: WebIcon,
        technologies: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"],
    },
    {
        id: 3,
        categoryName: "Backend",
        icon: ServerIcon,
        technologies: ["Node.js", "Express.js", "REST APIs", "Prisma"],
    },
    {
        id: 4,
        categoryName: "Bases de datos",
        icon: DatabaseIcon,
        technologies: ["PostgreSQL", "MySQL", "MongoDB", "Firebase"],
    },
    {
        id: 5,
        categoryName: "Herramientas y flujo",
        icon: WrenchIcon,
        technologies: ["Git", "GitHub", "Vercel", "Jira", "Figma"],
    },
];

export default skills;
