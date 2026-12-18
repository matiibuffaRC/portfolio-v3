import { useRef, useState } from "react";
import type { KeyboardEvent, TouchEvent } from "react";

import type { Proyect, ProyectState } from "../../../assets/data/proyects.ts";
import { ArrowUpRightIcon, CheckIcon, ChevronLeftIcon, ChevronRightIcon, ExpandIcon, GithubLogo } from "../../icons";
import Lightbox from "./Lightbox";

type ProyectCardProps = {
    proyect: Proyect;
    index: number;
};

// Distancia mínima (px) para considerar un gesto como swipe en mobile
const SWIPE_THRESHOLD = 40;

const STATUS: Record<ProyectState, { label: string; className: string; dot: string; pulse?: boolean }> = {
    finished: {
        label: "En producción",
        className: "border-emerald-600/25 bg-emerald-50 text-emerald-800 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-300",
        dot: "bg-emerald-500",
    },
    "in-progress": {
        label: "En desarrollo",
        className: "border-amber-600/25 bg-amber-50 text-amber-800 dark:border-amber-400/25 dark:bg-amber-400/10 dark:text-amber-300",
        dot: "bg-amber-500",
        pulse: true,
    },
    educational: {
        label: "Proyecto académico",
        className: "border-[#259E93]/30 bg-[#E3F6F5] text-[#176b68] dark:border-[#62c9c0]/30 dark:bg-[#163c3d] dark:text-[#D1F4F1]",
        dot: "bg-[#259E93]",
    },
};

const arrowButton =
    "absolute top-1/2 z-10 grid size-9 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-black/50 text-white opacity-100 transition-[background-color,scale,opacity] duration-200 hover:bg-black/70 active:scale-90 md:opacity-0 md:group-hover/gallery:opacity-100 md:focus-visible:opacity-100";

function ProyectCard({ proyect, index }: ProyectCardProps) {
    const [selected, setSelected] = useState(0);
    const [lightbox, setLightbox] = useState<number | null>(null);
    const touchStartX = useRef<number | null>(null);

    const total = proyect.images.length;
    const hasWebsite = proyect.url !== "";
    const status = STATUS[proyect.state];

    const prev = () => setSelected((s) => (s - 1 + total) % total);
    const next = () => setSelected((s) => (s + 1) % total);

    // Flechas del teclado cuando el foco está dentro del carrusel
    const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
        if (e.key === "ArrowLeft") {
            e.preventDefault();
            prev();
        } else if (e.key === "ArrowRight") {
            e.preventDefault();
            next();
        }
    };

    const onTouchStart = (e: TouchEvent) => {
        touchStartX.current = e.touches[0].clientX;
    };
    const onTouchEnd = (e: TouchEvent) => {
        if (touchStartX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchStartX.current;
        touchStartX.current = null;
        if (Math.abs(dx) < SWIPE_THRESHOLD) return;
        if (dx < 0) next();
        else prev();
    };

    return (
        // La aparición la controla PrintProyects (un único IntersectionObserver
        // compartido que agrega data-visible), así evitamos un re-render por tarjeta.
        <article
            aria-labelledby={`proyecto-${proyect.id}`}
            className="proyect-card grid items-center gap-6 border-b-2 border-gray-300 py-10 last:border-b-0 dark:border-gray-900 md:grid-cols-2 md:gap-10"
        >
            {/* Carrusel: todas las imágenes en una pista que se desplaza con transform
                (animación en GPU, sin cambiar el src ni esperar a que cargue la imagen).
                Los proyectos alternan el lado de la captura. */}
            <div
                className={`group/gallery relative w-full touch-pan-y ${index % 2 === 1 ? "md:order-2" : ""}`}
                role="group"
                aria-roledescription="carrusel"
                aria-label={`Capturas de ${proyect.title}`}
                onKeyDown={total > 1 ? onKeyDown : undefined}
                onTouchStart={total > 1 ? onTouchStart : undefined}
                onTouchEnd={total > 1 ? onTouchEnd : undefined}
            >
                {/* Anuncia el cambio de imagen a lectores de pantalla */}
                {total > 1 && (
                    <p className="sr-only" aria-live="polite">
                        Imagen {selected + 1} de {total}
                    </p>
                )}
                <div
                    className="aspect-video overflow-hidden rounded-2xl border border-gray-200 bg-gray-100 dark:border-gray-700 dark:bg-[#1e242c]"
                >
                    <div className="project-track flex h-full" style={{ transform: `translate3d(${-selected * 100}%, 0, 0)` }}>
                        {proyect.images.map((src, i) => (
                            <img
                                key={src}
                                src={src}
                                alt={`${proyect.title} - captura ${i + 1} de ${total}`}
                                aria-hidden={i !== selected}
                                width={1280}
                                height={720}
                                loading="lazy"
                                decoding="async"
                                draggable={false}
                                className="h-full w-full shrink-0 object-cover select-none"
                            />
                        ))}
                    </div>
                </div>

                {/* Toda la imagen abre el visor; el botón visible es el acceso por teclado */}
                <button
                    type="button"
                    tabIndex={-1}
                    aria-hidden="true"
                    onClick={() => setLightbox(selected)}
                    className="absolute inset-0 cursor-zoom-in rounded-2xl"
                />
                <button
                    type="button"
                    onClick={() => setLightbox(selected)}
                    aria-label={`Ampliar capturas de ${proyect.title}`}
                    title="Ampliar"
                    className="absolute right-3 top-3 z-10 grid size-9 cursor-pointer place-items-center rounded-full bg-black/50 text-white transition-[background-color,opacity] duration-200 hover:bg-black/70 md:opacity-0 md:group-hover/gallery:opacity-100 md:focus-visible:opacity-100"
                >
                    <ExpandIcon className="h-4 w-4" />
                </button>

                {total > 1 && (
                    <>
                        {/* Sin backdrop-blur: el desenfoque se recalcula en cada frame
                            mientras la pista se mueve y era una fuente de tirones. */}
                        <button type="button" onClick={prev} aria-label="Imagen anterior" className={`${arrowButton} left-2`}>
                            <ChevronLeftIcon className="h-5 w-5" />
                        </button>
                        <button type="button" onClick={next} aria-label="Imagen siguiente" className={`${arrowButton} right-2`}>
                            <ChevronRightIcon className="h-5 w-5" />
                        </button>
                        <div className="absolute bottom-3 left-1/2 z-10 h-1.5 w-14 -translate-x-1/2">
                            {proyect.images.map((_, i) => (
                                <button
                                    type="button"
                                    key={i}
                                    onClick={() => setSelected(i)}
                                    aria-label={`Ir a la imagen ${i + 1}`}
                                    aria-current={selected === i ? "true" : undefined}
                                    // before: amplía el área táctil sin cambiar el diseño del punto
                                    className={`project-dot absolute top-0 h-1.5 cursor-pointer rounded-full before:absolute before:-inset-x-0.5 before:-inset-y-3 before:content-[''] ${selected === i ? "w-5 bg-transparent" : "w-1.5 bg-white/60"}`}
                                    style={{
                                        left: `${i * 12}px`,
                                        transform: `translateX(${selected < i ? 14 : 0}px)`,
                                    }}
                                />
                            ))}
                            <span
                                aria-hidden="true"
                                className="project-dot pointer-events-none absolute left-0 top-0 h-1.5 w-5 rounded-full bg-white"
                                style={{ transform: `translateX(${selected * 12}px)` }}
                            />
                        </div>
                    </>
                )}
            </div>

            <div className="flex flex-col gap-4">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs">
                    <span aria-hidden="true" className="font-mono font-bold text-brand dark:text-brand-dark">
                        {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className={`open-sans inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-semibold ${status.className}`}>
                        <span className="relative flex size-1.5">
                            {status.pulse && <span className={`absolute inline-flex size-full animate-ping rounded-full opacity-75 ${status.dot}`} />}
                            <span className={`relative inline-flex size-1.5 rounded-full ${status.dot}`} />
                        </span>
                        {status.label}
                    </span>
                    <span className="open-sans font-semibold text-gray-500 dark:text-gray-400">{proyect.kind}</span>
                </div>

                <div>
                    <h3 id={`proyecto-${proyect.id}`} className="urbanist text-2xl font-bold text-ink dark:text-white md:text-3xl">
                        {proyect.title}
                    </h3>
                    <p className="open-sans mt-2 text-sm leading-relaxed text-muted dark:text-gray-400 lg:text-base">
                        {proyect.description}
                    </p>
                </div>

                <ul className="space-y-1.5">
                    {proyect.highlights.map((item) => (
                        <li key={item} className="open-sans flex items-start gap-2 text-sm text-ink/85 dark:text-[#D1D7E0]/90">
                            <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand dark:text-brand-dark" />
                            {item}
                        </li>
                    ))}
                </ul>

                <ul aria-label="Tecnologías" className="flex flex-wrap gap-2">
                    {proyect.stack.map((tech) => (
                        <li
                            key={tech}
                            className={`open-sans rounded-full px-3 py-1 text-xs font-bold text-ink/80 dark:text-[#D1D7E0] bg-white shadow-sm dark:bg-[#151B23]`}
                        >
                            {tech}
                        </li>
                    ))}
                </ul>

                {(hasWebsite || proyect.code !== "") && (
                    <div className="mt-1 flex flex-wrap items-center gap-2">
                        {hasWebsite && (
                            <a
                                href={proyect.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`urbanist group inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-bold text-white transition-[background-color,translate] duration-200 hover:-translate-y-0.5 active:translate-y-0 dark:text-[#121820] ${proyect.state === "finished" ? "bg-brand hover:bg-[#066686] dark:bg-brand-dark dark:hover:bg-[#3998B6]" : "bg-gray-700 hover:bg-gray-800 dark:bg-gray-300 dark:hover:bg-gray-200"}`}
                            >
                                {proyect.state === "finished" ? "Visitar sitio" : "Ver demo"}
                                <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                                <span className="sr-only"> de {proyect.title} (se abre en una pestaña nueva)</span>
                            </a>
                        )}
                        {proyect.code !== "" && (
                            <a
                                href={proyect.code}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="urbanist inline-flex items-center gap-1.5 rounded-full border border-gray-300 px-4 py-2 font-bold text-ink transition-[background-color,border-color,translate] duration-200 hover:-translate-y-0.5 hover:border-gray-400 hover:bg-gray-100 active:translate-y-0 dark:border-gray-700 dark:text-[#D1D7E0] dark:hover:border-gray-500 dark:hover:bg-[#1e242c]"
                            >
                                <GithubLogo className="h-4.5 w-4.5" />
                                Código
                                <span className="sr-only"> de {proyect.title} en GitHub (se abre en una pestaña nueva)</span>
                            </a>
                        )}
                        {proyect.code === "" && (
                            <span className="open-sans text-xs text-gray-500 dark:text-gray-400">Código privado</span>
                        )}
                    </div>
                )}
            </div>

            {lightbox !== null && (
                <Lightbox
                    images={proyect.images}
                    title={proyect.title}
                    index={lightbox}
                    onChange={(i) => {
                        setLightbox(i);
                        setSelected(i);
                    }}
                    onClose={() => setLightbox(null)}
                />
            )}
        </article>
    );
}

export default ProyectCard;
