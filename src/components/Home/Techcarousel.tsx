import type { CSSProperties } from "react";

// Import de íconos - Frontend
import cssIcon from "../../assets/icons/techs/css.svg";
import htmlIcon from "../../assets/icons/techs/html.svg";
import jsIcon from "../../assets/icons/techs/js.svg";
import reactIcon from "../../assets/icons/techs/react.svg";
import nextIcon from "../../assets/icons/techs/nextdotjs.svg";
import tailwindcssIcon from "../../assets/icons/techs/tailwindcss.svg";
import typescriptIcon from "../../assets/icons/techs/typescript.svg";
import materialUI from "../../assets/icons/techs/material.svg";
import figma from "../../assets/icons/techs/figma.svg";
import bootstrap from "../../assets/icons/techs/bootstrap.svg";

// Import de íconos - Backend
import nodeIcon from "../../assets/icons/techs/node.svg";
import expressjsIcon from "../../assets/icons/techs/expressjs.svg";
import expressjsDarkIcon from "../../assets/icons/techs/expressjs_dark.svg";
import prismaIcon from "../../assets/icons/techs/prisma.svg";
import postgresqlIcon from "../../assets/icons/techs/postgresql.svg";
import firebaseIcon from "../../assets/icons/techs/firebase.svg";
import sqlite from "../../assets/icons/techs/sqlite.svg";

type TechIcon = {
    name: string;
    light: string; // Ícono por defecto / tema claro
    dark?: string; // Ícono alternativo para tema oscuro (si existe)
    invertOnDark?: boolean; // Logos monocromos negros: se invierten en modo oscuro
};

type Direction = "left" | "right";

const frontendTechnologies: TechIcon[] = [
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

const backendTechnologies: TechIcon[] = [
    { name: "Node.js", light: nodeIcon },
    { name: "Express", light: expressjsIcon, dark: expressjsDarkIcon },
    { name: "Prisma", light: prismaIcon, invertOnDark: true },
    { name: "PostgreSQL", light: postgresqlIcon },
    { name: "SQLite", light: sqlite },
    { name: "Firebase", light: firebaseIcon },
];

// Cantidad de copias de cada lista. La pista se desplaza exactamente UNA copia
// (100% / COPIES) por ciclo, así al reiniciar la animación la posición es idéntica
// y el loop no salta. Con 6 copias la pista cubre pantallas muy anchas.
const COPIES = 6;

// Velocidad constante (segundos por ícono), sin importar cuántos tenga la lista
const SECONDS_PER_ICON = 1.2;

// Devuelve el ícono correcto según el tema activo
function getIconSrc(tech: TechIcon, dark: boolean) {
    return dark && tech.dark ? tech.dark : tech.light;
}

// Carrusel individual, reutilizable para cualquier lista de tecnologías
function TechCarousel({
    technologies,
    direction = "left",
    dark,
}: {
    technologies: TechIcon[];
    direction?: Direction;
    dark: boolean;
}) {
    const trackStyle = {
        "--tech-duration": `${technologies.length * SECONDS_PER_ICON}s`,
    } as CSSProperties;

    return (
        <div className="relative w-full overflow-hidden py-3 md:py-4 bg-gray-100 dark:bg-gray-800">
            {/* Difuminado en los bordes */}
            <div className="pointer-events-none absolute inset-0 z-10 bg-linear-to-r from-gray-100 via-transparent to-gray-100 dark:from-gray-800 dark:via-transparent dark:to-gray-800" />

            {/* Pista de íconos. Sin gap entre copias: cada copia lleva su propio
                padding derecho igual al espacio entre íconos, así todas miden lo mismo. */}
            <div style={trackStyle} className={`flex w-max items-center tech-track ${direction === "left" ? "tech-track-left" : "tech-track-right"}`}>
                {Array.from({ length: COPIES }, (_, groupIndex) => (
                    <ul
                        key={groupIndex}
                        className="flex shrink-0 items-center gap-8 pr-8 md:gap-16 md:pr-16"
                        aria-hidden={groupIndex !== 0 ? true : undefined}
                    >
                        {technologies.map((tech) => (
                            <li key={tech.name} className="shrink-0">
                                <img
                                    title={tech.name}
                                    alt={groupIndex === 0 ? tech.name : ""}
                                    src={getIconSrc(tech, dark)}
                                    width={56}
                                    height={56}
                                    loading="lazy"
                                    decoding="async"
                                    className={`h-10 w-10 md:h-14 md:w-14 transition-transform duration-300 hover:scale-110 ${tech.invertOnDark ? "dark:invert" : ""}`}
                                />
                            </li>
                        ))}
                    </ul>
                ))}
            </div>
        </div>
    );
}

// Componente padre con los dos carruseles
function TechCarousels({ dark }: { dark: boolean }) {
    return (
        <div className="flex flex-col items-center justify-center gap-3 md:gap-4 w-full max-w-full mx-auto px-4 md:px-0">
            <TechCarousel technologies={frontendTechnologies} direction="left" dark={dark} />
            <TechCarousel technologies={backendTechnologies} direction="right" dark={dark} />

            {/* Animación del scroll infinito (compartida por ambos carruseles) */}
            <style>{`
                @keyframes tech-scroll {
                    from { transform: translateX(0); }
                    to { transform: translateX(calc(-100% / ${COPIES})); }
                }

                .tech-track {
                    animation: tech-scroll var(--tech-duration, 25s) linear infinite;
                    will-change: transform;
                }

                .tech-track-right {
                    animation-direction: reverse;
                }

                /* Con movimiento reducido el carrusel queda quieto */
                @media (prefers-reduced-motion: reduce) {
                    .tech-track { animation: none !important; }
                }
            `}</style>
        </div>
    );
}

export default TechCarousels;
