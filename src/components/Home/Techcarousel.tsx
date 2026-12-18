import type { CSSProperties } from "react";
import {
    backendTechnologies,
    frontendTechnologies,
    getIconSrc,
    type TechIcon,
} from "../../assets/data/technologies";
import SectionHeading from "../ui/SectionHeading";

type Direction = "left" | "right";

// Cantidad de copias de cada lista. La pista se desplaza exactamente UNA copia
// (100% / COPIES) por ciclo, así al reiniciar la animación la posición es idéntica
// y el loop no salta. Con 6 copias la pista cubre pantallas muy anchas.
const COPIES = 6;

// Velocidad constante (segundos por ícono), sin importar cuántos tenga la lista
const SECONDS_PER_ICON = 1.6;

// Carrusel individual, reutilizable para cualquier lista de tecnologías
function TechCarousel({
    technologies,
    direction = "left",
    dark,
    label,
}: {
    technologies: TechIcon[];
    direction?: Direction;
    dark: boolean;
    label: string;
}) {
    const trackStyle = {
        "--tech-duration": `${technologies.length * SECONDS_PER_ICON}s`,
    } as CSSProperties;

    return (
        <div className="tech-mask relative w-full overflow-hidden py-2">
            {/* Pista de íconos. Sin gap entre copias: cada copia lleva su propio
                padding derecho igual al espacio entre íconos, así todas miden lo mismo. */}
            <div style={trackStyle} className={`tech-track flex w-max items-center ${direction === "left" ? "" : "tech-track-right"}`}>
                {Array.from({ length: COPIES }, (_, groupIndex) => (
                    <ul
                        key={groupIndex}
                        aria-label={groupIndex === 0 ? label : undefined}
                        aria-hidden={groupIndex !== 0 ? true : undefined}
                        className="flex shrink-0 items-center gap-4 pr-4 md:gap-5 md:pr-5"
                    >
                        {technologies.map((tech) => (
                            <li
                                key={tech.name}
                                className="flex shrink-0 items-center gap-3 rounded-2xl border border-gray-200 bg-white px-4 py-3 shadow-sm dark:border-gray-800 dark:bg-[#151B23] md:px-5"
                            >
                                <img
                                    alt=""
                                    src={getIconSrc(tech, dark)}
                                    width={32}
                                    height={32}
                                    loading="lazy"
                                    decoding="async"
                                    className={`h-7 w-7 md:h-8 md:w-8 ${tech.invertOnDark ? "dark:invert" : ""}`}
                                />
                                <span className="urbanist whitespace-nowrap text-sm font-bold text-ink dark:text-[#D1D7E0] md:text-base">
                                    {tech.name}
                                </span>
                            </li>
                        ))}
                    </ul>
                ))}
            </div>
        </div>
    );
}

// Sección con los dos carruseles
function TechCarousels({ dark }: { dark: boolean }) {
    return (
        <section
            id="tecnologias"
            aria-labelledby="tecnologias-titulo"
            className="overflow-hidden bg-[#f9fafc] py-20 dark:bg-[#121820] md:py-24"
        >
            <div className="mx-auto w-full max-w-5xl px-5">
                <SectionHeading
                    id="tecnologias-titulo"
                    eyebrow="Stack"
                    align="center"
                    title={
                        <>
                            Tecnologías con las que <span className="text-gradient">trabajo</span>
                        </>
                    }
                    description="Del frontend a la base de datos: herramientas modernas, probadas y con las que ya construí proyectos reales."
                />
            </div>

            <div className="flex flex-col gap-3 md:gap-4">
                <TechCarousel technologies={frontendTechnologies} direction="left" dark={dark} label="Frontend" />
                <TechCarousel technologies={backendTechnologies} direction="right" dark={dark} label="Backend y bases de datos" />
            </div>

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
        </section>
    );
}

export default TechCarousels;
