import type { CSSProperties, ReactNode } from "react";
import { useInView } from "../../hooks/useInView";

type RevealProps = {
    children: ReactNode;
    className?: string;
    /** Retraso de la animación en milisegundos (útil para efectos en cascada) */
    delay?: number;
    direction?: "up" | "left" | "right" | "scale";
};

/**
 * Hace aparecer su contenido con un fundido + desplazamiento cuando entra en pantalla.
 * Anima `opacity` y `translate`, así no interfiere con los `transform` de hover.
 */
function Reveal({ children, className = "", delay = 0, direction = "up" }: RevealProps) {
    const [ref, inView] = useInView<HTMLDivElement>();

    return (
        <div
            ref={ref}
            data-reveal={direction}
            data-shown={inView || undefined}
            style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
            className={className}
        >
            {children}
        </div>
    );
}

export default Reveal;
