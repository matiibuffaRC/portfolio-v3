import { useState } from "react";
import experiences, { type ExperienceKind } from "../../data/experience";
import { useInView } from "../../hooks/useInView";
import { BriefcaseIcon, ChevronDownIcon, FlaskIcon, GraduationIcon } from "../icons";
import SectionHeading from "../ui/SectionHeading";

const KIND_ICON: Record<ExperienceKind, typeof BriefcaseIcon> = {
    work: BriefcaseIcon,
    research: FlaskIcon,
    education: GraduationIcon,
};

const KIND_LABEL: Record<ExperienceKind, string> = {
    work: "Trabajo",
    research: "Investigación",
    education: "Formación",
};

function Experience() {
    const [listRef, visible] = useInView<HTMLOListElement>({ threshold: 0.1 });
    // Acordeón estilo FAQ: cada experiencia se abre y cierra por separado.
    // La primera (la más reciente) arranca abierta.
    const [openItems, setOpenItems] = useState<Set<number>>(() => new Set([0]));

    const toggle = (index: number) =>
        setOpenItems((prev) => {
            const next = new Set(prev);
            if (next.has(index)) next.delete(index);
            else next.add(index);
            return next;
        });

    const allOpen = openItems.size === experiences.length;
    const toggleAll = () => setOpenItems(allOpen ? new Set() : new Set(experiences.map((_, i) => i)));

    return (
        <section
            id="experiencia"
            aria-labelledby="experiencia-titulo"
            className="scroll-mt-18 bg-[#f9fafc] px-5 py-20 dark:bg-[#121820] md:py-24"
        >
            <div className="mx-auto w-full max-w-5xl">
                <SectionHeading
                    id="experiencia-titulo"
                    eyebrow="Trayectoria"
                    title={
                        <>
                            Experiencia y <span className="text-gradient">formación</span>
                        </>
                    }
                    description="Combino el trabajo con clientes reales con una formación de ingeniería que me enseñó a entender el problema antes de escribir código."
                />

                <div className="mx-auto mb-6 flex max-w-3xl justify-end">
                    <button
                        type="button"
                        onClick={toggleAll}
                        className="urbanist cursor-pointer rounded-full px-3 py-1.5 text-sm font-bold text-brand transition-colors hover:bg-brand/8 dark:text-brand-dark dark:hover:bg-brand-dark/10"
                    >
                        {allOpen ? "Contraer todo" : "Expandir todo"}
                    </button>
                </div>

                <ol ref={listRef} className="relative mx-auto max-w-3xl">
                    {/* Línea vertical que se dibuja de arriba hacia abajo al entrar en pantalla */}
                    <span
                        aria-hidden="true"
                        className={`timeline-line absolute bottom-6 left-5.5 top-6 w-0.5 origin-top bg-linear-to-b from-brand via-[#259E93] to-gray-300 dark:from-brand-dark dark:via-[#62c9c0] dark:to-gray-700 ${visible ? "is-drawn" : ""}`}
                    />

                    {experiences.map((exp, index) => {
                        const Icon = KIND_ICON[exp.kind];
                        const isOpen = openItems.has(index);
                        const buttonId = `exp-boton-${index}`;
                        const panelId = `exp-panel-${index}`;

                        return (
                            <li
                                key={exp.title}
                                className={`timeline-item ${visible ? "show" : ""} relative pb-10 pl-16 last:pb-0`}
                                style={{ transitionDelay: `${index * 0.18}s` }}
                            >
                                {/* Ícono sobre la línea */}
                                <span
                                    aria-hidden="true"
                                    className={`absolute left-0 top-1 grid size-11.5 place-items-center rounded-full border-2 border-brand shadow-md transition-colors duration-300 dark:border-brand-dark ${
                                        isOpen
                                            ? "bg-brand text-white dark:bg-brand-dark dark:text-ink"
                                            : "bg-white text-brand dark:bg-[#151B23] dark:text-brand-dark"
                                    }`}
                                >
                                    <Icon className="h-5 w-5" />
                                </span>

                                <article>
                                    <h3>
                                        <button
                                            type="button"
                                            id={buttonId}
                                            aria-expanded={isOpen}
                                            aria-controls={panelId}
                                            onClick={() => toggle(index)}
                                            className="group flex w-full cursor-pointer items-start gap-4 rounded-lg pt-1.5 text-left"
                                        >
                                            <span className="min-w-0 flex-1">
                                                <span className="flex flex-wrap items-center gap-2 text-xs">
                                                    <span className="open-sans font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                                                        {KIND_LABEL[exp.kind]}
                                                    </span>
                                                    {exp.current && (
                                                        <span className="open-sans inline-flex items-center gap-1.5 rounded-full border border-emerald-600/25 bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-800 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-300">
                                                            <span className="size-1.5 rounded-full bg-emerald-500" />
                                                            Actual
                                                        </span>
                                                    )}
                                                </span>

                                                <span className="mt-2 flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between md:gap-4">
                                                    <span className="urbanist text-xl font-bold text-ink transition-colors group-hover:text-brand dark:text-white dark:group-hover:text-brand-dark md:text-2xl">
                                                        {exp.title}
                                                    </span>
                                                    <span className="urbanist shrink-0 text-sm font-semibold text-gray-500 dark:text-gray-400">
                                                        {exp.date}
                                                    </span>
                                                </span>
                                                <span className="urbanist block text-base font-bold text-brand dark:text-brand-dark">
                                                    {exp.company}
                                                </span>
                                            </span>

                                            <span
                                                aria-hidden="true"
                                                className={`mt-6 grid size-9 shrink-0 place-items-center rounded-full border transition-[transform,background-color,border-color,color] duration-300 ${
                                                    isOpen
                                                        ? "rotate-180 border-brand bg-brand text-white dark:border-brand-dark dark:bg-brand-dark dark:text-ink"
                                                        : "border-gray-300 text-gray-500 group-hover:border-brand group-hover:text-brand dark:border-gray-700 dark:text-gray-400 dark:group-hover:border-brand-dark dark:group-hover:text-brand-dark"
                                                }`}
                                            >
                                                <ChevronDownIcon className="h-4.5 w-4.5" />
                                            </span>
                                        </button>
                                    </h3>

                                    <div
                                        id={panelId}
                                        role="region"
                                        aria-labelledby={buttonId}
                                        inert={!isOpen}
                                        data-open={isOpen ? "" : undefined}
                                        className="exp-panel"
                                    >
                                        <div>
                                            <div className="pt-3 md:pr-13">
                                                <p className="open-sans text-sm leading-relaxed text-muted dark:text-gray-300 md:text-base">{exp.desc}</p>

                                                {exp.highlights && (
                                                    <ul className="open-sans mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted marker:text-brand dark:text-gray-300 dark:marker:text-brand-dark">
                                                        {exp.highlights.map((item) => (
                                                            <li key={item}>{item}</li>
                                                        ))}
                                                    </ul>
                                                )}

                                                {exp.tags && (
                                                    <ul aria-label="Habilidades aplicadas" className="mt-4 flex flex-wrap gap-1.5">
                                                        {exp.tags.map((tag) => (
                                                            <li
                                                                key={tag}
                                                                className="open-sans rounded-full bg-brand/8 px-2.5 py-1 text-xs font-semibold text-brand dark:bg-brand-dark/10 dark:text-brand-dark"
                                                            >
                                                                {tag}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </article>
                            </li>
                        );
                    })}
                </ol>
            </div>
        </section>
    );
}

export default Experience;
