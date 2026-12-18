// Íconos - Frontend
import cssIcon from "../assets/icons/techs/css.svg";
import htmlIcon from "../assets/icons/techs/html.svg";
import jsIcon from "../assets/icons/techs/js.svg";
import reactIcon from "../assets/icons/techs/react.svg";
import nextIcon from "../assets/icons/techs/nextdotjs.svg";
import tailwindcssIcon from "../assets/icons/techs/tailwindcss.svg";
import typescriptIcon from "../assets/icons/techs/typescript.svg";
import materialUI from "../assets/icons/techs/material.svg";
import figma from "../assets/icons/techs/figma.svg";
import bootstrap from "../assets/icons/techs/bootstrap.svg";

// Íconos - Backend
import nodeIcon from "../assets/icons/techs/node.svg";
import expressjsIcon from "../assets/icons/techs/expressjs.svg";
import expressjsDarkIcon from "../assets/icons/techs/expressjs_dark.svg";
import prismaIcon from "../assets/icons/techs/prisma.svg";
import postgresqlIcon from "../assets/icons/techs/postgresql.svg";
import firebaseIcon from "../assets/icons/techs/firebase.svg";
import sqlite from "../assets/icons/techs/sqlite.svg";

export type TechIcon = {
    name: string;
    light: string; // Ícono por defecto / tema claro
    dark?: string; // Ícono alternativo para tema oscuro (si existe)
    invertOnDark?: boolean; // Logos monocromos negros: se invierten en modo oscuro
};

export const frontendTechnologies: TechIcon[] = [
    { name: "HTML", light: htmlIcon },
    { name: "CSS", light: cssIcon },
    { name: "JavaScript", light: jsIcon },
    { name: "TypeScript", light: typescriptIcon },
    { name: "React", light: reactIcon },
    { name: "Next.js", light: nextIcon, invertOnDark: true },
    { name: "Tailwind CSS", light: tailwindcssIcon },
    { name: "Bootstrap", light: bootstrap },
    { name: "Material UI", light: materialUI },
    { name: "Figma", light: figma },
];

export const backendTechnologies: TechIcon[] = [
    { name: "Node.js", light: nodeIcon },
    { name: "Express", light: expressjsIcon, dark: expressjsDarkIcon },
    { name: "Prisma", light: prismaIcon, invertOnDark: true },
    { name: "PostgreSQL", light: postgresqlIcon },
    { name: "SQLite", light: sqlite },
    { name: "Firebase", light: firebaseIcon },
];

export const TECH_COUNT = frontendTechnologies.length + backendTechnologies.length;

// Devuelve el ícono correcto según el tema activo
export function getIconSrc(tech: TechIcon, dark: boolean) {
    return dark && tech.dark ? tech.dark : tech.light;
}
