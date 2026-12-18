import { useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent, ReactNode } from "react";
import { PROFILE } from "../../../data/profile";

// Colores de resaltado de sintaxis (claro / oscuro)
const k = "text-[#a626a4] dark:text-[#c678dd]"; // palabras clave
const p = "text-[#087EA4] dark:text-[#61afef]"; // propiedades
const s = "text-[#3f8a3a] dark:text-[#98c379]"; // strings
const b = "text-[#c4610b] dark:text-[#d19a66]"; // booleanos / números
const c = "text-gray-400 dark:text-gray-500 italic"; // comentarios

// Margen que se deja libre al arrastrar (arriba se reserva el alto del header fijo)
const EDGE = 8;
const HEADER_OFFSET = 80;

function Line({ n, children }: { n: number; children?: ReactNode }) {
    return (
        <div className="flex">
            <span className="w-7 shrink-0 select-none pr-3 text-right text-gray-300 dark:text-gray-600">{n}</span>
            <span className="whitespace-pre">{children}</span>
        </div>
    );
}

function Code({ large = false }: { large?: boolean }) {
    return (
        // El contenido es decorativo: lo mismo ya está en el texto del hero
        <pre
            aria-hidden="true"
            className={`overflow-x-auto px-3 py-4 font-mono text-ink dark:text-[#D1D7E0] ${large ? "text-[14px] leading-7 sm:px-5 sm:text-[16px]" : "text-[12.5px] leading-6 sm:text-[13px]"}`}
        >
            <code>
                <Line n={1}><span className={c}>{"// Hola 👋 gracias por pasar"}</span></Line>
                <Line n={2}><span className={k}>const</span> dev = {"{"}</Line>
                <Line n={3}>{"  "}<span className={p}>nombre</span>: <span className={s}>"{PROFILE.name}"</span>,</Line>
                <Line n={4}>{"  "}<span className={p}>rol</span>: <span className={s}>"Analista + Full Stack"</span>,</Line>
                <Line n={5}>{"  "}<span className={p}>base</span>: <span className={s}>"San Francisco, Cba"</span>,</Line>
                <Line n={6}>{"  "}<span className={p}>stack</span>: [<span className={s}>"Next.js"</span>, <span className={s}>"TypeScript"</span>,</Line>
                <Line n={7}>{"          "}<span className={s}>"Node.js"</span>, <span className={s}>"PostgreSQL"</span>],</Line>
                <Line n={8}>{"  "}<span className={p}>enfoque</span>: <span className={s}>"problemas reales"</span>,</Line>
                <Line n={9}>{"  "}<span className={p}>disponible</span>: <span className={b}>{String(PROFILE.available)}</span>,</Line>
                <Line n={10}>{"}"};</Line>
                <Line n={11} />
                <Line n={12}><span className={k}>export default</span> dev;<span className="typewriter-caret ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-brand/70 dark:bg-brand-dark/70" /></Line>
            </code>
        </pre>
    );
}

type Controls = {
    onClose: () => void;
    onMinimize: () => void;
    onMaximize: () => void;
    maximized: boolean;
    minimized: boolean;
};

const dot =
    "group/dot grid size-3 cursor-pointer place-items-center rounded-full text-black/60 transition-[filter,scale] duration-150 hover:brightness-95 active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

/** Los tres botones estilo macOS: el ícono aparece al pasar el mouse por el grupo. */
function TrafficLights({ onClose, onMinimize, onMaximize, maximized, minimized }: Controls) {
    const icon = "size-2 opacity-0 transition-opacity group-hover/lights:opacity-100 group-focus-within/lights:opacity-100";
    return (
        <div className="group/lights flex items-center gap-2">
            <button type="button" onClick={onClose} aria-label="Cerrar ventana" title="Cerrar" className={`${dot} bg-[#ff5f57]`}>
                <svg viewBox="0 0 8 8" className={icon} stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" aria-hidden="true">
                    <path d="M2 2l4 4M6 2L2 6" />
                </svg>
            </button>
            <button
                type="button"
                onClick={onMinimize}
                disabled={maximized}
                aria-label={minimized ? "Restaurar ventana" : "Minimizar ventana"}
                title={minimized ? "Restaurar" : "Minimizar"}
                className={`${dot} bg-[#febc2e] disabled:cursor-default disabled:opacity-50`}
            >
                <svg viewBox="0 0 8 8" className={icon} stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" aria-hidden="true">
                    <path d="M1.5 4h5" />
                </svg>
            </button>
            <button
                type="button"
                onClick={onMaximize}
                aria-label={maximized ? "Restaurar tamaño" : "Maximizar ventana"}
                title={maximized ? "Restaurar" : "Maximizar"}
                className={`${dot} bg-[#28c840]`}
            >
                <svg viewBox="0 0 8 8" className={icon} fill="currentColor" aria-hidden="true">
                    {maximized ? <path d="M4 1v3H1zM4 7V4h3z" /> : <path d="M1.5 1.5h3.5l-3.5 3.5zM6.5 6.5H3l3.5-3.5z" />}
                </svg>
            </button>
        </div>
    );
}

const frame =
    "overflow-hidden rounded-2xl border border-gray-200 bg-white/90 shadow-2xl shadow-brand/10 backdrop-blur dark:border-gray-700/80 dark:bg-[#151B23]/90 dark:shadow-black/40";
const titleBar =
    "flex items-center gap-2 border-b border-gray-200 bg-gray-50/80 px-4 py-3 select-none dark:border-gray-700/80 dark:bg-[#1e242c]/80";

/**
 * Tarjeta con un "archivo" de código que resume el perfil.
 * Se puede arrastrar desde la barra de título y los tres botones funcionan:
 * cerrar (deja un acceso para reabrirla), minimizar (queda solo la barra) y maximizar.
 */
function CodeWindow() {
    const [offset, setOffset] = useState({ x: 0, y: 0 });
    const [dragging, setDragging] = useState(false);
    const [minimized, setMinimized] = useState(false);
    const [maximized, setMaximized] = useState(false);
    const [closed, setClosed] = useState(false);

    const windowRef = useRef<HTMLDivElement>(null);
    const dialogRef = useRef<HTMLDialogElement>(null);
    const drag = useRef<{
        pointerX: number;
        pointerY: number;
        startX: number;
        startY: number;
        minX: number;
        maxX: number;
        minY: number;
        maxY: number;
    } | null>(null);

    // Si cambia el tamaño de la pantalla, la posición guardada puede quedar fuera: se resetea
    useEffect(() => {
        const reset = () => setOffset({ x: 0, y: 0 });
        window.addEventListener("resize", reset);
        return () => window.removeEventListener("resize", reset);
    }, []);

    // La vista maximizada usa <dialog> nativo: queda por encima de todo y maneja Escape y el foco
    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        if (maximized && !dialog.open) dialog.showModal();
        if (!maximized && dialog.open) dialog.close();
    }, [maximized]);

    const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
        if (e.button !== 0 || (e.target as HTMLElement).closest("button")) return;
        const win = windowRef.current;
        const area = win?.closest("section");
        if (!win || !area) return;

        // Límites: la ventana no puede salir de la sección del hero
        const w = win.getBoundingClientRect();
        const a = area.getBoundingClientRect();
        drag.current = {
            pointerX: e.clientX,
            pointerY: e.clientY,
            startX: offset.x,
            startY: offset.y,
            minX: offset.x + (a.left + EDGE - w.left),
            maxX: offset.x + (a.right - EDGE - w.right),
            minY: offset.y + (a.top + HEADER_OFFSET - w.top),
            maxY: offset.y + (a.bottom - EDGE - w.bottom),
        };
        e.currentTarget.setPointerCapture(e.pointerId);
        setDragging(true);
    };

    const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
        const d = drag.current;
        if (!d) return;
        const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), Math.max(min, max));
        setOffset({
            x: clamp(d.startX + e.clientX - d.pointerX, d.minX, d.maxX),
            y: clamp(d.startY + e.clientY - d.pointerY, d.minY, d.maxY),
        });
    };

    const endDrag = () => {
        drag.current = null;
        setDragging(false);
    };

    const close = () => {
        setMaximized(false);
        setClosed(true);
    };
    const reopen = () => {
        setOffset({ x: 0, y: 0 });
        setMinimized(false);
        setClosed(false);
    };
    const toggleMaximize = () => {
        setMinimized(false);
        setMaximized((m) => !m);
    };

    const controls: Controls = {
        onClose: close,
        onMinimize: () => setMinimized((m) => !m),
        onMaximize: toggleMaximize,
        maximized,
        minimized,
    };

    return (
        <div className="relative w-full max-w-md">
            <div
                ref={windowRef}
                style={{ translate: `${offset.x}px ${offset.y}px` }}
                className={`relative z-10 transition-[opacity,scale] duration-200 ${closed ? "pointer-events-none invisible scale-90 opacity-0" : "scale-100 opacity-100"} ${maximized ? "opacity-0" : ""}`}
            >
                <div className={`code-window relative ${dragging ? "[animation-play-state:paused]" : ""}`}>
                    {/* Resplandor de fondo */}
                    <div aria-hidden="true" className="absolute -inset-4 -z-10 rounded-[2rem] bg-linear-to-br from-brand/25 via-[#259E93]/15 to-transparent blur-2xl dark:from-brand-dark/20" />

                    <div className={`${frame} ${dragging ? "shadow-brand/25 dark:shadow-black/60" : ""}`}>
                        {/* Barra de la ventana: se arrastra desde acá; doble click maximiza */}
                        <div
                            onPointerDown={onPointerDown}
                            onPointerMove={onPointerMove}
                            onPointerUp={endDrag}
                            onPointerCancel={endDrag}
                            onDoubleClick={(e) => {
                                if (!(e.target as HTMLElement).closest("button")) toggleMaximize();
                            }}
                            className={`${titleBar} touch-none ${dragging ? "cursor-grabbing" : "cursor-grab"} ${minimized ? "border-b-transparent dark:border-b-transparent" : ""}`}
                        >
                            <TrafficLights {...controls} />
                            <span className="ml-3 font-mono text-xs text-gray-500 dark:text-gray-400">matias.ts</span>
                        </div>

                        {/* Minimizar colapsa el cuerpo con una transición de altura */}
                        <div className={`grid transition-[grid-template-rows] duration-300 ease-out ${minimized ? "grid-rows-[0fr]" : "grid-rows-[1fr]"}`}>
                            <div className="overflow-hidden">
                                <Code />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Al cerrar queda un "archivo" para volver a abrir la ventana */}
            {closed && (
                <div className="absolute inset-0 grid place-items-center">
                    <button
                        type="button"
                        onClick={reopen}
                        className="animate-fade-in-up group flex cursor-pointer flex-col items-center gap-2 rounded-2xl p-4 transition-colors hover:bg-gray-100/70 dark:hover:bg-white/5"
                    >
                        <span className="grid size-16 place-items-center rounded-xl border border-gray-200 bg-white font-mono text-sm font-bold text-brand shadow-lg transition-transform duration-200 group-hover:-translate-y-1 dark:border-gray-700 dark:bg-[#151B23] dark:text-brand-dark">
                            TS
                        </span>
                        <span className="font-mono text-xs text-gray-500 dark:text-gray-400">matias.ts</span>
                        <span className="sr-only">Volver a abrir la ventana de código</span>
                    </button>
                </div>
            )}

            <dialog
                ref={dialogRef}
                aria-label="matias.ts (maximizada)"
                onCancel={(e) => {
                    e.preventDefault();
                    setMaximized(false);
                }}
                onClick={(e) => {
                    if (e.target === e.currentTarget) setMaximized(false);
                }}
                className="fixed inset-0 m-auto w-[min(92vw,46rem)] max-w-none overflow-visible bg-transparent p-0 backdrop:bg-[#0b0f14]/60 backdrop:backdrop-blur-sm"
            >
                {maximized && (
                    <div className={`${frame} window-pop`}>
                        <div onDoubleClick={toggleMaximize} className={titleBar}>
                            <TrafficLights {...controls} />
                            <span className="ml-3 font-mono text-xs text-gray-500 dark:text-gray-400">matias.ts</span>
                        </div>
                        <Code large />
                    </div>
                )}
            </dialog>
        </div>
    );
}

export default CodeWindow;
