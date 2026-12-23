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

// Tamaño al que se encoge la ventana cuando "entra" al dock
const DOCK_SCALE = 0.12;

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
                <Line n={4}>{"  "}<span className={p}>rol</span>: <span className={s}>"Analista Funcional + Full Stack"</span>,</Line>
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
};

// Cada botón tiene un área de click de 20px aunque el círculo visible mida 12px
const dotButton =
    "group/dot grid size-5 cursor-pointer place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-brand";
const dot =
    "grid size-3 place-items-center rounded-full text-black/60 transition-[filter,scale] duration-150 group-hover/dot:brightness-95 group-active/dot:scale-90";

/**
 * Los tres botones estilo macOS. Van dentro de una zona "sin arrastre" con margen propio,
 * así un click que se va unos píxeles de más no empieza a mover la ventana.
 * El ícono de cada botón aparece al pasar el mouse por el grupo.
 */
function TrafficLights({ onClose, onMinimize, onMaximize, maximized }: Controls) {
    const icon = "size-2 opacity-0 transition-opacity group-hover/lights:opacity-100 group-focus-within/lights:opacity-100";
    return (
        <div data-no-drag className="group/lights -my-1.5 -ml-1.5 flex cursor-default items-center gap-1 py-1.5 pl-1.5 pr-4">
            <button type="button" onClick={onClose} aria-label="Cerrar ventana" title="Cerrar" className={dotButton}>
                <span className={`${dot} bg-[#ff5f57]`}>
                    <svg viewBox="0 0 8 8" className={icon} stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" aria-hidden="true">
                        <path d="M2 2l4 4M6 2L2 6" />
                    </svg>
                </span>
            </button>
            <button type="button" onClick={onMinimize} aria-label="Minimizar ventana al dock" title="Minimizar" className={dotButton}>
                <span className={`${dot} bg-[#febc2e]`}>
                    <svg viewBox="0 0 8 8" className={icon} stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" aria-hidden="true">
                        <path d="M1.5 4h5" />
                    </svg>
                </span>
            </button>
            <button
                type="button"
                onClick={onMaximize}
                aria-label={maximized ? "Restaurar tamaño" : "Maximizar ventana"}
                title={maximized ? "Restaurar" : "Maximizar"}
                className={dotButton}
            >
                <span className={`${dot} bg-[#28c840]`}>
                    <svg viewBox="0 0 8 8" className={icon} fill="currentColor" aria-hidden="true">
                        {maximized ? <path d="M4 1v3H1zM4 7V4h3z" /> : <path d="M1.5 1.5h3.5l-3.5 3.5zM6.5 6.5H3l3.5-3.5z" />}
                    </svg>
                </span>
            </button>
        </div>
    );
}

/** Seis puntitos que indican que la barra se puede agarrar. */
function GripIcon() {
    return (
        <svg viewBox="0 0 16 10" className="h-2.5 w-4 text-gray-300 transition-colors group-hover/bar:text-gray-400 dark:text-gray-600 dark:group-hover/bar:text-gray-500" fill="currentColor" aria-hidden="true">
            <circle cx="3" cy="2.5" r="1.2" />
            <circle cx="8" cy="2.5" r="1.2" />
            <circle cx="13" cy="2.5" r="1.2" />
            <circle cx="3" cy="7.5" r="1.2" />
            <circle cx="8" cy="7.5" r="1.2" />
            <circle cx="13" cy="7.5" r="1.2" />
        </svg>
    );
}

/** Ícono del "archivo", usado en el dock y al cerrar la ventana. */
function FileIcon({ className = "" }: { className?: string }) {
    return (
        <span
            className={`grid place-items-center rounded-xl border border-gray-200 bg-white font-mono font-bold text-brand shadow-lg dark:border-gray-700 dark:bg-[#151B23] dark:text-brand-dark ${className}`}
        >
            TS
        </span>
    );
}

const frame =
    "overflow-hidden rounded-2xl border border-gray-200 bg-white/90 shadow-2xl shadow-brand/10 backdrop-blur dark:border-gray-700/80 dark:bg-[#151B23]/90 dark:shadow-black/40";
const titleBar =
    "group/bar flex items-center gap-2 border-b border-gray-200 bg-gray-50/80 px-4 py-2.5 select-none dark:border-gray-700/80 dark:bg-[#1e242c]/80";
const fileName = "flex-1 truncate text-center font-mono text-xs text-gray-500 dark:text-gray-400";

const isNoDrag = (target: EventTarget) => (target as HTMLElement).closest("button, [data-no-drag]") !== null;

/**
 * Tarjeta con un "archivo" de código que resume el perfil.
 * Se puede arrastrar desde la barra de título y los tres botones funcionan:
 * cerrar (deja un acceso para reabrirla), minimizar (se va a un dock abajo, como una app)
 * y maximizar.
 */
function CodeWindow() {
    const [offset, setOffset] = useState({ x: 0, y: 0 });
    const [dragging, setDragging] = useState(false);
    const [minimized, setMinimized] = useState(false);
    const [maximized, setMaximized] = useState(false);
    const [closed, setClosed] = useState(false);
    // Distancia vertical entre el centro de la ventana (sin mover) y el ícono del dock
    const [dockY, setDockY] = useState(0);

    const wrapperRef = useRef<HTMLDivElement>(null);
    const windowRef = useRef<HTMLDivElement>(null);
    const dockRef = useRef<HTMLDivElement>(null);
    const dockButtonRef = useRef<HTMLButtonElement>(null);
    const minimizeFocus = useRef<"dock" | "window" | null>(null);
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

    // offsetTop / offsetHeight ignoran los transforms: miden la posición "real" del layout
    const measureDock = () => {
        const wrapper = wrapperRef.current;
        const dock = dockRef.current;
        const icon = dockButtonRef.current;
        if (!wrapper || !dock || !icon) return;
        setDockY(dock.offsetTop + icon.offsetTop + icon.offsetHeight / 2 - wrapper.offsetHeight / 2);
    };

    // Si cambia el tamaño de la pantalla, la posición guardada puede quedar fuera: se resetea
    useEffect(() => {
        const onResize = () => {
            setOffset({ x: 0, y: 0 });
            measureDock();
        };
        window.addEventListener("resize", onResize);
        return () => window.removeEventListener("resize", onResize);
    }, []);

    // La vista maximizada usa <dialog> nativo: queda por encima de todo y maneja Escape y el foco
    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        if (maximized && !dialog.open) dialog.showModal();
        if (!maximized && dialog.open) dialog.close();
    }, [maximized]);

    // Al minimizar el foco pasa al dock; al restaurar vuelve al botón amarillo
    useEffect(() => {
        const target = minimizeFocus.current;
        minimizeFocus.current = null;
        if (target === "dock") dockButtonRef.current?.focus({ preventScroll: true });
        if (target === "window") windowRef.current?.querySelector<HTMLButtonElement>('[title="Minimizar"]')?.focus({ preventScroll: true });
    }, [minimized]);

    const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
        if (e.button !== 0 || isNoDrag(e.target)) return;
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
        setMinimized(false);
        setClosed(true);
    };
    const reopen = () => {
        setOffset({ x: 0, y: 0 });
        setMinimized(false);
        setClosed(false);
    };
    const minimize = () => {
        measureDock();
        minimizeFocus.current = "dock";
        setMaximized(false);
        setMinimized(true);
    };
    const restore = () => {
        minimizeFocus.current = "window";
        setMinimized(false);
    };
    const toggleMaximize = () => {
        setMinimized(false);
        setMaximized((m) => !m);
    };

    const controls: Controls = {
        onClose: close,
        onMinimize: minimize,
        onMaximize: toggleMaximize,
        maximized,
    };

    // Al minimizar, la ventana viaja hasta el ícono del dock y se encoge (desde donde esté arrastrada)
    const minimizedStyle = minimized ? { transform: `translate(${-offset.x}px, ${dockY - offset.y}px) scale(${DOCK_SCALE})` } : undefined;

    return (
        <div ref={wrapperRef} className="relative w-full max-w-md">
            <div
                ref={windowRef}
                inert={minimized || closed}
                style={{ translate: `${offset.x}px ${offset.y}px`, ...minimizedStyle }}
                className={`relative z-10 transition-[opacity,scale,transform] ${
                    minimized
                        ? "pointer-events-none opacity-0 duration-500 ease-[cubic-bezier(0.55,0,0.85,0.35)]"
                        : "duration-300 ease-[cubic-bezier(0.2,0.9,0.3,1)]"
                } ${closed ? "pointer-events-none invisible scale-90 opacity-0" : "scale-100"} ${maximized ? "opacity-0" : ""} ${
                    !minimized && !closed && !maximized ? "opacity-100" : ""
                }`}
            >
                <div className={`code-window relative ${dragging ? "[animation-play-state:paused]" : ""}`}>
                    {/* Resplandor de fondo */}
                    <div aria-hidden="true" className="absolute -inset-4 -z-10 rounded-[2rem] bg-linear-to-br from-brand/25 via-[#259E93]/15 to-transparent blur-2xl dark:from-brand-dark/20" />

                    <div className={`${frame} ${dragging ? "shadow-brand/25 dark:shadow-black/60" : ""}`}>
                        {/* Barra de la ventana: se arrastra desde acá (menos los botones); doble click maximiza */}
                        <div
                            onPointerDown={onPointerDown}
                            onPointerMove={onPointerMove}
                            onPointerUp={endDrag}
                            onPointerCancel={endDrag}
                            onDoubleClick={(e) => {
                                if (!isNoDrag(e.target)) toggleMaximize();
                            }}
                            className={`${titleBar} touch-none ${dragging ? "cursor-grabbing" : "cursor-grab"}`}
                        >
                            <TrafficLights {...controls} />
                            <span className={fileName}>matias.ts</span>
                            <GripIcon />
                        </div>

                        <Code />
                    </div>
                </div>
            </div>

            {/* Dock: aparece al minimizar y deja la "app" a mano para volver a abrirla */}
            <div
                ref={dockRef}
                inert={!minimized}
                className={`absolute -bottom-2 left-1/2 z-20 -translate-x-1/2 transition-[opacity,translate] duration-300 ${
                    minimized ? "translate-y-0 opacity-100 delay-300" : "pointer-events-none translate-y-4 opacity-0"
                }`}
            >
                <div className="flex flex-col items-center rounded-2xl border border-gray-200/80 bg-white/60 px-2.5 pt-2 pb-1.5 shadow-xl shadow-brand/10 backdrop-blur-md dark:border-gray-700/70 dark:bg-[#1e242c]/60 dark:shadow-black/40">
                    <button
                        ref={dockButtonRef}
                        type="button"
                        onClick={restore}
                        aria-label="Restaurar la ventana matias.ts"
                        title="matias.ts"
                        className="group cursor-pointer rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                    >
                        <FileIcon className="size-12 text-xs transition-transform duration-200 group-hover:-translate-y-1.5 group-hover:scale-110 group-active:scale-95" />
                    </button>
                    {/* Puntito de "app abierta", como en el dock de macOS */}
                    <span aria-hidden="true" className="mt-1.5 size-1 rounded-full bg-gray-500 dark:bg-gray-400" />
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
                        <FileIcon className="size-16 text-sm transition-transform duration-200 group-hover:-translate-y-1" />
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
                        <div
                            onDoubleClick={(e) => {
                                if (!isNoDrag(e.target)) toggleMaximize();
                            }}
                            className={titleBar}
                        >
                            <TrafficLights {...controls} />
                            <span className={fileName}>matias.ts</span>
                            {/* Mismo ancho que los botones para que el nombre quede centrado */}
                            <span aria-hidden="true" className="w-4" />
                        </div>
                        <Code large />
                    </div>
                )}
            </dialog>
        </div>
    );
}

export default CodeWindow;
