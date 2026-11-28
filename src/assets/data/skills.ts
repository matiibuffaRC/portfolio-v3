import type { ComponentType } from "react";
import { CodeIcon, DatabaseIcon, ServerIcon, SparklesIcon, WebIcon, WrenchIcon } from "../../components/icons.tsx";

type SkillCategory = {
    id: number;
    categoryName: string;
    icon: ComponentType<{ className?: string }>;
    technologies: string[];
};

const skills: SkillCategory[] = [
    {
        id: 1,
        categoryName: "Lenguajes",
        icon: CodeIcon,
        technologies: ["JavaScript", "TypeScript", "SQL"],
    },
    {
        id: 2,
        categoryName: "Frontend",
        icon: WebIcon,
        technologies: ["React", "Next.js", "Tailwind CSS", "Bootstrap", "Chakra UI", "Material UI"],
    },
    {
        id: 3,
        categoryName: "Backend",
        icon: ServerIcon,
        technologies: ["Node.js", "Express", "Prisma", "REST APIs", "JWT"],
    },
    {
        id: 4,
        categoryName: "Bases de datos",
        icon: DatabaseIcon,
        technologies: ["PostgreSQL", "SQLite", "Supabase", "Firebase"],
    },
    {
        id: 5,
        categoryName: "IA aplicada",
        icon: SparklesIcon,
        technologies: ["Claude", "Claude Code", "MCP (Model Context Protocol)"],
    },
    {
        id: 6,
        categoryName: "Herramientas",
        icon: WrenchIcon,
        technologies: ["Git", "GitHub", "Vercel", "Docker", "Figma", "Jira"],
    },
];

export default skills;
