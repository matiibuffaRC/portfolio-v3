import type { ReactNode } from "react";
import Reveal from "./Reveal";

type SectionHeadingProps = {
    /** Texto corto arriba del título (ej. "Portfolio") */
    eyebrow: string;
    title: ReactNode;
    description?: ReactNode;
    /** id del h2, para usarlo en aria-labelledby de la sección */
    id?: string;
    align?: "left" | "center";
};

function SectionHeading({ eyebrow, title, description, id, align = "left" }: SectionHeadingProps) {
    const centered = align === "center";

    return (
        <Reveal className={`mb-10 md:mb-14 ${centered ? "text-center" : ""}`}>
            <p
                className={`urbanist flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-brand dark:text-brand-dark ${centered ? "justify-center" : ""}`}
            >
                <span aria-hidden="true" className="h-px w-8 bg-current" />
                {eyebrow}
                {centered && <span aria-hidden="true" className="h-px w-8 bg-current" />}
            </p>
            <h2
                id={id}
                className="urbanist mt-3 text-4xl font-bold leading-tight tracking-tight text-ink dark:text-white md:text-5xl"
            >
                {title}
            </h2>
            {description && (
                <p
                    className={`open-sans mt-4 max-w-2xl text-base leading-relaxed text-muted dark:text-[#D1D7E0]/80 md:text-lg ${centered ? "mx-auto" : ""}`}
                >
                    {description}
                </p>
            )}
        </Reveal>
    );
}

export default SectionHeading;
