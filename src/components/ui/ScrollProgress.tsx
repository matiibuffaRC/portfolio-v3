import { useEffect, useRef, useState } from "react";
import { ArrowUpIcon } from "../icons";
import { scrollToSection } from "../header/navigation";

// Radio y circunferencia del anillo de progreso del botón "volver arriba"
const RADIUS = 20;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

/**
 * Barra fina de progreso de lectura arriba de todo + botón flotante para volver al inicio.
 * El progreso se escribe directo en el DOM (variable CSS) para no re-renderizar en cada scroll.
 */
function ScrollProgress() {
    const barRef = useRef<HTMLDivElement>(null);
    const ringRef = useRef<SVGCircleElement>(null);
    const [showTop, setShowTop] = useState(false);

    useEffect(() => {
        let frame: number | null = null;

        const update = () => {
            frame = null;
            const max = document.documentElement.scrollHeight - window.innerHeight;
            const progress = max > 0 ? Math.min(1, window.scrollY / max) : 0;
            barRef.current?.style.setProperty("--progress", String(progress));
            ringRef.current?.style.setProperty("stroke-dashoffset", String(CIRCUMFERENCE * (1 - progress)));
            // Se oculta al llegar al final: ahí el footer ya tiene su propio "Volver arriba"
            const nearBottom = max - window.scrollY < 160;
            setShowTop(window.scrollY > window.innerHeight * 0.8 && !nearBottom);
        };

        const onScroll = () => {
            if (frame === null) frame = window.requestAnimationFrame(update);
        };

        update();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        return () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
            if (frame !== null) window.cancelAnimationFrame(frame);
        };
    }, []);

    return (
        <>
            <div
                ref={barRef}
                aria-hidden="true"
                className="scroll-progress fixed inset-x-0 top-0 z-300 h-0.75 origin-left bg-linear-to-r from-brand via-[#259E93] to-brand-dark"
            />

            <button
                type="button"
                aria-label="Volver al inicio"
                title="Volver al inicio"
                onClick={() => scrollToSection("inicio")}
                inert={!showTop}
                className={`group fixed bottom-5 right-5 z-90 grid size-12 cursor-pointer place-items-center rounded-full bg-white/80 text-brand shadow-lg shadow-black/10 backdrop-blur-md transition-[opacity,translate] duration-300 hover:text-white dark:bg-[#1e242c]/80 dark:text-brand-dark dark:hover:text-ink md:bottom-8 md:right-8 ${showTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}
            >
                <span
                    aria-hidden="true"
                    className="absolute inset-1 scale-0 rounded-full bg-brand transition-transform duration-300 group-hover:scale-100 dark:bg-brand-dark"
                />
                <svg aria-hidden="true" viewBox="0 0 48 48" className="absolute inset-0 -rotate-90">
                    <circle cx="24" cy="24" r={RADIUS} fill="none" strokeWidth="2.5" className="stroke-gray-200 dark:stroke-gray-700" />
                    <circle
                        ref={ringRef}
                        cx="24"
                        cy="24"
                        r={RADIUS}
                        fill="none"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeDasharray={CIRCUMFERENCE}
                        strokeDashoffset={CIRCUMFERENCE}
                        className="stroke-brand dark:stroke-brand-dark"
                    />
                </svg>
                <ArrowUpIcon className="relative h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5" />
            </button>
        </>
    );
}

export default ScrollProgress;
