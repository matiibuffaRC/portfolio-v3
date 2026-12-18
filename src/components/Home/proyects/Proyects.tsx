import { useState, type CSSProperties } from "react";

import PrintProyects from "./PrintProyects";
import SectionHeading from "../../ui/SectionHeading";
import Reveal from "../../ui/Reveal";
import proyects from "../../../assets/data/proyects";
import { PROFILE } from "../../../assets/data/profile";
import { ArrowUpRightIcon, GithubLogo } from "../../icons";

const OPTIONS = ["Todos", "Frontend", "Fullstack"] as const;

// Cantidad de proyectos por categoría, para mostrarla en cada botón del filtro
const COUNTS: Record<string, number> = {
    Todos: proyects.length,
    Frontend: proyects.filter((p) => p.category === "Frontend").length,
    Fullstack: proyects.filter((p) => p.category === "Fullstack").length,
};

function Proyects() {
    const [optionSelected, setOptionSelected] = useState<string>("Todos");
    const selectedIndex = OPTIONS.findIndex((o) => o === optionSelected);

    return (
        <section
            id="proyectos"
            aria-labelledby="proyectos-titulo"
            className="relative scroll-mt-18 bg-[#F3F4F6] px-5 py-20 text-ink dark:bg-[#212830] dark:text-[#D1D7E0] md:py-24"
        >
            <div className="mx-auto w-full max-w-5xl">
                <SectionHeading
                    id="proyectos-titulo"
                    eyebrow="Portfolio"
                    title={
                        <>
                            Proyectos <span className="text-gradient">destacados</span>
                        </>
                    }
                    description="Una selección de sitios y sistemas que hice para clientes reales y en la facultad. Tocá cualquier captura para verla en grande."
                />

                {/* Filtro de opciones: el fondo del botón activo se desliza entre opciones */}
                <Reveal className="mb-8">
                    <div
                        role="group"
                        aria-label="Filtrar proyectos por categoría"
                        className="relative inline-grid grid-cols-3 rounded-full bg-gray-200 p-1 dark:bg-[#121820]"
                        style={{ "--i": selectedIndex } as CSSProperties}
                    >
                        <span
                            aria-hidden="true"
                            className="filter-pill absolute inset-y-1 left-1 rounded-full bg-white shadow-md dark:bg-[#2b333d]"
                        />
                        {OPTIONS.map((option) => (
                            <button
                                type="button"
                                key={option}
                                aria-pressed={optionSelected === option}
                                onClick={() => setOptionSelected(option)}
                                className={`urbanist relative flex cursor-pointer items-center justify-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold transition-colors duration-300 sm:px-5 ${optionSelected === option ? "text-brand dark:text-brand-dark" : "text-ink/70 hover:text-ink dark:text-[#D1D7E0]/70 dark:hover:text-[#D1D7E0]"}`}
                            >
                                {option}
                                <span className="rounded-full bg-black/5 px-1.5 text-[11px] leading-4.5 dark:bg-white/10">
                                    {COUNTS[option]}
                                </span>
                            </button>
                        ))}
                    </div>
                </Reveal>

                <PrintProyects optionSelected={optionSelected} />

                <Reveal className="mt-12 text-center">
                    <a
                        href={PROFILE.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="urbanist group inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white/70 px-5 py-2.5 font-bold text-ink transition-[border-color,color,translate] duration-300 hover:-translate-y-0.5 hover:border-brand hover:text-brand dark:border-gray-700 dark:bg-[#151B23]/70 dark:text-[#D1D7E0] dark:hover:border-brand-dark dark:hover:text-brand-dark"
                    >
                        <GithubLogo className="h-5 w-5" />
                        Ver más en GitHub
                        <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        <span className="sr-only"> (se abre en una pestaña nueva)</span>
                    </a>
                </Reveal>
            </div>
        </section>
    );
}

export default Proyects;
