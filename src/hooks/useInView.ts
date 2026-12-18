import { useEffect, useRef, useState } from "react";

type Options = {
    threshold?: number;
    rootMargin?: string;
    /** Si es true (por defecto), deja de observar después de la primera aparición */
    once?: boolean;
};

/**
 * Devuelve una ref y un booleano que indica si el elemento ya entró en pantalla.
 * Reemplaza los IntersectionObserver repetidos en cada sección.
 */
export function useInView<T extends Element = HTMLDivElement>({
    threshold = 0.15,
    rootMargin = "0px 0px -8% 0px",
    once = true,
}: Options = {}) {
    const ref = useRef<T>(null);
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setInView(true);
                    if (once) observer.disconnect();
                } else if (!once) {
                    setInView(false);
                }
            },
            { threshold, rootMargin },
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, [threshold, rootMargin, once]);

    return [ref, inView] as const;
}

export const prefersReducedMotion = () =>
    typeof window !== "undefined" &&
    (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false);
