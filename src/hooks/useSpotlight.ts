import { useEffect } from "react";

/**
 * Un único listener delegado para el efecto "spotlight": el elemento con la clase
 * `.spotlight` más cercano al puntero recibe su posición en --mx / --my, y el CSS
 * dibuja un brillo radial que sigue al mouse. Solo en dispositivos con hover.
 */
export function useSpotlight() {
    useEffect(() => {
        if (!window.matchMedia?.("(hover: hover) and (pointer: fine)").matches) return;

        let frame: number | null = null;
        let last: PointerEvent | null = null;

        const update = () => {
            frame = null;
            if (!last) return;
            const target = last.target as Element | null;
            const el = target?.closest?.<HTMLElement>(".spotlight");
            if (!el) return;
            const rect = el.getBoundingClientRect();
            el.style.setProperty("--mx", `${last.clientX - rect.left}px`);
            el.style.setProperty("--my", `${last.clientY - rect.top}px`);
        };

        const onMove = (e: PointerEvent) => {
            last = e;
            if (frame === null) frame = window.requestAnimationFrame(update);
        };

        document.addEventListener("pointermove", onMove, { passive: true });
        return () => {
            document.removeEventListener("pointermove", onMove);
            if (frame !== null) window.cancelAnimationFrame(frame);
        };
    }, []);
}
