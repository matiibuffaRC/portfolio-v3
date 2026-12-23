import { useCallback, useLayoutEffect, useMemo, useRef, useState } from "react";
import {
    LANES,
    PROCESS_CASE,
    processMetrics,
    processVersions,
    type FlowNode,
    type LaneId,
} from "../../data/processCase";
import { CheckIcon } from "../icons";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

type Mode = keyof typeof processVersions;

const LANE_INDEX: Record<LaneId, number> = Object.fromEntries(LANES.map((l, i) => [l.id, i])) as Record<LaneId, number>;
const LANE_LABEL: Record<LaneId, string> = Object.fromEntries(LANES.map((l) => [l.id, l.label])) as Record<LaneId, string>;
const COLUMNS = Math.max(
    ...Object.values(processVersions).flatMap((v) => v.nodes.map((n) => n.col)),
) + 1;

const TYPE_LABEL: Record<FlowNode["type"], string> = {
    start: "Evento de inicio",
    task: "Tarea",
    gateway: "Decisión",
    end: "Evento de fin",
};

/** Paso que queda seleccionado al cambiar de versión: el primer problema o la primera tarea del sistema */
const defaultSelection = (mode: Mode) => {
    const nodes = processVersions[mode].nodes;
    return (nodes.find((n) => n.bottleneck) ?? nodes.find((n) => n.lane === "sistema") ?? nodes[0]).id;
};

type Box = { x: number; y: number; w: number; h: number };
type DrawnEdge = { key: string; d: string; label?: string; lx: number; ly: number };

/** Traza una conexión ortogonal entre dos pasos según sus columnas */
function route(a: Box, b: Box, aCol: number, bCol: number): Omit<DrawnEdge, "key" | "label"> {
    const acx = a.x + a.w / 2;
    const acy = a.y + a.h / 2;
    const bcx = b.x + b.w / 2;
    const bcy = b.y + b.h / 2;

    // Misma columna: conexión vertical entre carriles
    if (aCol === bCol) {
        const up = bcy < acy;
        const y1 = up ? a.y : a.y + a.h;
        const y2 = up ? b.y + b.h : b.y;
        return { d: `M ${acx} ${y1} V ${y2}`, lx: acx + 8, ly: (y1 + y2) / 2 + 4 };
    }

    // Hacia adelante: recta si es el mismo carril, codo si cambia de carril
    if (bCol > aCol) {
        const x1 = a.x + a.w;
        const x2 = b.x;
        if (Math.abs(acy - bcy) < 1) return { d: `M ${x1} ${acy} H ${x2}`, lx: (x1 + x2) / 2 - 6, ly: acy - 8 };
        const mid = (x1 + x2) / 2;
        return { d: `M ${x1} ${acy} H ${mid} V ${bcy} H ${x2}`, lx: mid + 6, ly: acy - 8 };
    }

    // Hacia atrás (un bucle): sale por la izquierda y entra por arriba o por abajo
    const below = bcy > acy;
    const y2 = below ? b.y : b.y + b.h;
    return { d: `M ${a.x} ${acy} H ${bcx} V ${y2}`, lx: (a.x + bcx) / 2, ly: acy - 8 };
}

function NodeShape({
    node,
    selected,
    onSelect,
    register,
}: {
    node: FlowNode;
    selected: boolean;
    onSelect: () => void;
    register: (el: HTMLElement | null) => void;
}) {
    const ring = selected
        ? "ring-2 ring-brand ring-offset-2 ring-offset-white dark:ring-brand-dark dark:ring-offset-[#151B23]"
        : "";
    const tone = node.bottleneck
        ? "border-amber-500/80 bg-amber-50 text-amber-950 dark:border-amber-400/70 dark:bg-amber-400/10 dark:text-amber-100"
        : node.lane === "sistema"
          ? "border-[#259E93] bg-[#259E93]/10 text-ink dark:border-[#62c9c0] dark:bg-[#62c9c0]/10 dark:text-white"
          : "border-gray-300 bg-white text-ink dark:border-gray-600 dark:bg-[#151B23] dark:text-[#D1D7E0]";

    const badge = node.bottleneck && (
        <span
            aria-hidden="true"
            className="flow-alert absolute -right-2 -top-2 grid size-5 place-items-center rounded-full bg-amber-500 text-[11px] font-black text-white shadow dark:bg-amber-400 dark:text-ink"
        >
            !
        </span>
    );

    const common = {
        type: "button" as const,
        onClick: onSelect,
        "aria-pressed": selected,
        "aria-label": `${TYPE_LABEL[node.type]}: ${node.label}${node.bottleneck ? " (cuello de botella)" : ""}`,
    };

    if (node.type === "task") {
        return (
            <button
                {...common}
                ref={register}
                className={`open-sans relative flex min-h-16 w-full max-w-36 cursor-pointer items-center justify-center rounded-xl border-2 px-2.5 py-2 text-center text-[12.5px] font-semibold leading-snug shadow-sm transition-[translate,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-md ${tone} ${ring}`}
            >
                {node.label}
                {badge}
            </button>
        );
    }

    // Eventos y decisiones: la forma es el botón y el texto va debajo
    const shape =
        node.type === "gateway" ? (
            <span className="grid size-11 place-items-center">
                <span
                    className={`grid size-8 rotate-45 place-items-center rounded-md border-2 border-gray-400 bg-white dark:border-gray-500 dark:bg-[#151B23] ${ring}`}
                >
                    <span className="-rotate-45 text-sm font-black text-ink dark:text-white">×</span>
                </span>
            </span>
        ) : (
            <span
                className={`block size-10 rounded-full bg-white dark:bg-[#151B23] ${
                    node.type === "end"
                        ? "border-[5px] border-ink dark:border-[#D1D7E0]"
                        : "border-2 border-[#259E93] dark:border-[#62c9c0]"
                } ${ring}`}
            />
        );

    return (
        <button {...common} className="group flex cursor-pointer flex-col items-center gap-1.5">
            <span ref={register} className="transition-transform duration-200 group-hover:scale-110">
                {shape}
            </span>
            <span className="open-sans max-w-28 text-center text-[11.5px] font-semibold leading-tight text-muted dark:text-gray-400">
                {node.label}
            </span>
        </button>
    );
}

function Diagram({ mode, selectedId, onSelect }: { mode: Mode; selectedId: string; onSelect: (id: string) => void }) {
    const version = processVersions[mode];
    const gridRef = useRef<HTMLDivElement>(null);
    const shapes = useRef(new Map<string, HTMLElement>());
    const [edges, setEdges] = useState<DrawnEdge[]>([]);

    const measure = useCallback(() => {
        const grid = gridRef.current;
        if (!grid) return;
        const gridRect = grid.getBoundingClientRect();
        // getBoundingClientRect incluye las animaciones de entrada (scale/translate):
        // se compensa con offsetWidth/offsetHeight, que no dependen de transform.
        const box = (id: string): Box | null => {
            const el = shapes.current.get(id);
            if (!el) return null;
            const r = el.getBoundingClientRect();
            const w = el.offsetWidth;
            const h = el.offsetHeight;
            return { x: r.left + r.width / 2 - w / 2 - gridRect.left, y: r.top + r.height / 2 - h / 2 - gridRect.top, w, h };
        };
        const cols = new Map(version.nodes.map((n) => [n.id, n.col]));
        setEdges(
            version.edges.flatMap((e) => {
                const a = box(e.from);
                const b = box(e.to);
                if (!a || !b) return [];
                return [{ key: `${e.from}-${e.to}`, label: e.label, ...route(a, b, cols.get(e.from)!, cols.get(e.to)!) }];
            }),
        );
    }, [version]);

    useLayoutEffect(() => {
        measure();
        const grid = gridRef.current;
        if (!grid) return;
        const observer = new ResizeObserver(measure);
        observer.observe(grid);
        // Las fuentes pueden terminar de cargar después y cambiar el alto de las tareas
        document.fonts?.ready.then(measure).catch(() => {});
        return () => observer.disconnect();
    }, [measure]);

    return (
        <div
            ref={gridRef}
            className="relative grid min-w-[60rem]"
            style={{
                gridTemplateColumns: `6.5rem repeat(${COLUMNS}, minmax(0, 1fr))`,
                gridTemplateRows: `repeat(${LANES.length}, 8.25rem)`,
            }}
        >
            {/* Carriles (swimlanes) */}
            {LANES.map((lane, i) => (
                <div
                    key={lane.id}
                    aria-hidden="true"
                    className={`col-span-full border-gray-300/80 dark:border-gray-700/80 ${i > 0 ? "border-t border-dashed" : ""}`}
                    style={{ gridRow: i + 1, gridColumn: "1 / -1" }}
                />
            ))}
            {LANES.map((lane, i) => (
                <div
                    key={`${lane.id}-label`}
                    className="sticky left-0 z-20 flex items-center border-r border-gray-300/80 bg-white/95 pl-3 dark:border-gray-700/80 dark:bg-[#151B23]/95"
                    style={{ gridRow: i + 1, gridColumn: 1 }}
                >
                    <span className="urbanist text-xs font-bold uppercase tracking-[0.18em] text-muted dark:text-gray-400">
                        {lane.label}
                    </span>
                </div>
            ))}

            {/* Sin sistema en el proceso actual: el carril queda vacío a propósito */}
            {mode === "antes" && (
                <div
                    className="flow-node z-10 flex items-center justify-center px-4"
                    style={{ gridRow: LANE_INDEX.sistema + 1, gridColumn: `2 / -1` }}
                >
                    <p className="open-sans rounded-full border border-dashed border-gray-300 px-4 py-1.5 text-xs font-semibold text-muted dark:border-gray-600 dark:text-gray-400">
                        Sin sistema: cada paso depende de una persona
                    </p>
                </div>
            )}

            {/* Conexiones */}
            <svg aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible">
                <defs>
                    <marker id="flow-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                        <path d="M0 0 L10 5 L0 10 z" className="fill-gray-400 dark:fill-gray-500" />
                    </marker>
                </defs>
                {edges.map((e, i) => (
                    <g key={`${mode}-${e.key}`}>
                        <path
                            d={e.d}
                            pathLength={1}
                            fill="none"
                            strokeWidth={2}
                            strokeLinejoin="round"
                            markerEnd="url(#flow-arrow)"
                            className="flow-edge stroke-gray-400 dark:stroke-gray-500"
                            style={{ animationDelay: `${150 + i * 90}ms` }}
                        />
                        {e.label && (
                            <text
                                x={e.lx}
                                y={e.ly}
                                className="flow-node urbanist fill-muted text-[11px] font-bold dark:fill-gray-400"
                                style={{ animationDelay: `${300 + i * 90}ms` }}
                            >
                                {e.label}
                            </text>
                        )}
                    </g>
                ))}
            </svg>

            {/* Pasos */}
            {version.nodes.map((node) => (
                <div
                    key={node.id}
                    className="flow-node z-10 flex items-center justify-center px-2"
                    style={{
                        gridRow: LANE_INDEX[node.lane] + 1,
                        gridColumn: node.col + 2,
                        animationDelay: `${node.col * 70}ms`,
                    }}
                >
                    <NodeShape
                        node={node}
                        selected={node.id === selectedId}
                        onSelect={() => onSelect(node.id)}
                        register={(el) => {
                            if (el) shapes.current.set(node.id, el);
                            else shapes.current.delete(node.id);
                        }}
                    />
                </div>
            ))}
        </div>
    );
}

function ProcessCase() {
    const [mode, setMode] = useState<Mode>("antes");
    const [selectedId, setSelectedId] = useState(() => defaultSelection("antes"));

    const version = processVersions[mode];
    const metrics = useMemo(
        () => ({ antes: processMetrics(processVersions.antes), despues: processMetrics(processVersions.despues) }),
        [],
    );
    const selected = version.nodes.find((n) => n.id === selectedId) ?? version.nodes[0];

    const changeMode = (next: Mode) => {
        if (next === mode) return;
        setMode(next);
        setSelectedId(defaultSelection(next));
    };

    const stats = [
        { key: "steps", label: "Tareas en el proceso" },
        { key: "manual", label: "Tareas manuales de la peluquería" },
        { key: "bottlenecks", label: "Cuellos de botella" },
    ] as const;

    return (
        <section
            id="analisis"
            aria-labelledby="analisis-titulo"
            className="scroll-mt-18 bg-[#F3F4F6] px-5 py-20 dark:bg-[#212830] md:py-24"
        >
            <div className="mx-auto w-full max-w-5xl">
                <SectionHeading
                    id="analisis-titulo"
                    eyebrow="Análisis funcional"
                    title={
                        <>
                            Del relevamiento a la <span className="text-gradient">solución</span>
                        </>
                    }
                    description={
                        <>
                            Antes de escribir código, entiendo cómo funciona el proceso. Este es el caso de{" "}
                            <strong className="font-semibold text-ink dark:text-white">{PROCESS_CASE.project}</strong>:{" "}
                            {PROCESS_CASE.context.toLowerCase()}. Cambiá entre las dos versiones y tocá cada paso para ver
                            el detalle.
                        </>
                    }
                />

                <Reveal>
                    {/* Selector antes / después */}
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <div
                            role="group"
                            aria-label="Versión del proceso"
                            className="urbanist relative inline-grid grid-cols-2 rounded-full border border-gray-300 bg-white p-1 text-sm font-bold dark:border-gray-700 dark:bg-[#151B23]"
                        >
                            <span
                                aria-hidden="true"
                                className={`absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full shadow transition-[translate,background-color] duration-500 ease-out ${
                                    mode === "antes"
                                        ? "translate-x-0 bg-amber-500 dark:bg-amber-400"
                                        : "translate-x-full bg-brand dark:bg-brand-dark"
                                }`}
                            />
                            {(["antes", "despues"] as const).map((m) => (
                                <button
                                    key={m}
                                    type="button"
                                    aria-pressed={mode === m}
                                    onClick={() => changeMode(m)}
                                    className={`relative z-10 cursor-pointer rounded-full px-4 py-2 transition-colors duration-300 sm:px-5 ${
                                        mode === m ? "text-white dark:text-ink" : "text-muted hover:text-ink dark:text-gray-400 dark:hover:text-white"
                                    }`}
                                >
                                    {m === "antes" ? "Antes" : "Después"}
                                    <span className="hidden sm:inline"> · {processVersions[m].title.toLowerCase()}</span>
                                </button>
                            ))}
                        </div>

                        <ul className="open-sans flex flex-wrap gap-x-4 gap-y-2 text-xs font-semibold text-muted dark:text-gray-400">
                            <li className="flex items-center gap-1.5">
                                <span aria-hidden="true" className="size-3 rounded-sm border-2 border-amber-500 bg-amber-50 dark:border-amber-400 dark:bg-amber-400/10" />
                                Cuello de botella
                            </li>
                            <li className="flex items-center gap-1.5">
                                <span aria-hidden="true" className="size-3 rounded-sm border-2 border-[#259E93] bg-[#259E93]/10 dark:border-[#62c9c0]" />
                                Lo resuelve el sistema
                            </li>
                            <li className="flex items-center gap-1.5">
                                <span aria-hidden="true" className="grid size-3 place-items-center">
                                    <span className="size-2.5 rotate-45 rounded-[2px] border-2 border-gray-400" />
                                </span>
                                Decisión
                            </li>
                        </ul>
                    </div>

                    <p aria-live="polite" className="open-sans mt-5 max-w-3xl text-sm leading-relaxed text-muted dark:text-gray-300 md:text-base">
                        {version.summary}
                    </p>

                    {/* Diagrama: en pantallas chicas se desplaza horizontalmente */}
                    <div className="mt-6 rounded-3xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-[#151B23]">
                        <div className="overflow-x-auto overscroll-x-contain rounded-3xl" tabIndex={0} aria-label="Diagrama del proceso (se puede desplazar horizontalmente)">
                            <Diagram key={mode} mode={mode} selectedId={selected.id} onSelect={setSelectedId} />
                        </div>
                    </div>
                    <p className="open-sans mt-2 text-xs text-muted dark:text-gray-400 md:hidden">Deslizá para ver el proceso completo →</p>

                    {/* Detalle del paso seleccionado + indicadores */}
                    <div className="mt-6 grid gap-5 md:grid-cols-[1.4fr_1fr]">
                        <div
                            key={selected.id}
                            aria-live="polite"
                            className="animate-fade-in rounded-3xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-[#151B23]"
                        >
                            <div className="flex flex-wrap items-center gap-2">
                                <span className="urbanist rounded-full bg-gray-100 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-muted dark:bg-gray-800 dark:text-gray-400">
                                    {LANE_LABEL[selected.lane]} · {TYPE_LABEL[selected.type]}
                                </span>
                                {selected.bottleneck && (
                                    <span className="urbanist rounded-full bg-amber-100 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-800 dark:bg-amber-400/15 dark:text-amber-300">
                                        Cuello de botella
                                    </span>
                                )}
                                {mode === "despues" && selected.lane === "sistema" && (
                                    <span className="urbanist rounded-full bg-[#259E93]/15 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#1d7d74] dark:text-[#62c9c0]">
                                        Automatizado
                                    </span>
                                )}
                            </div>
                            <h3 className="urbanist mt-3 text-xl font-bold text-ink dark:text-white">{selected.label}</h3>
                            <p className="open-sans mt-2 text-sm leading-relaxed text-muted dark:text-gray-300 md:text-base">{selected.detail}</p>
                        </div>

                        <dl className="grid grid-cols-3 gap-3 md:grid-cols-1">
                            {stats.map((s) => {
                                const before = metrics.antes[s.key];
                                const after = metrics.despues[s.key];
                                const value = mode === "antes" ? before : after;
                                return (
                                    <div
                                        key={s.key}
                                        className="flex flex-col justify-between gap-1 rounded-2xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-[#151B23] md:flex-row md:items-center"
                                    >
                                        <dt className="open-sans text-xs font-semibold leading-snug text-muted dark:text-gray-400">{s.label}</dt>
                                        <dd className="flex items-baseline gap-2">
                                            <span
                                                key={`${mode}-${s.key}`}
                                                className={`urbanist animate-fade-in text-3xl font-bold ${
                                                    mode === "antes" && value > 0
                                                        ? "text-amber-600 dark:text-amber-400"
                                                        : "text-brand dark:text-brand-dark"
                                                }`}
                                            >
                                                {value}
                                            </span>
                                            {mode === "despues" && after < before && (
                                                <span className="open-sans text-xs font-semibold text-muted line-through decoration-amber-500/70 dark:text-gray-500">
                                                    {before}
                                                </span>
                                            )}
                                        </dd>
                                    </div>
                                );
                            })}
                        </dl>
                    </div>

                    {mode === "antes" ? (
                        <button
                            type="button"
                            onClick={() => changeMode("despues")}
                            className="urbanist mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-brand/20 transition-[translate,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-lg dark:bg-brand-dark dark:text-ink"
                        >
                            Ver el proceso propuesto
                        </button>
                    ) : (
                        <p className="open-sans mt-6 flex items-start gap-2 text-sm font-semibold text-ink/80 dark:text-[#D1D7E0]/90">
                            <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#259E93] dark:text-[#62c9c0]" />
                            La peluquería deja de administrar la agenda a mano y el cliente reserva en un solo flujo.
                        </p>
                    )}
                </Reveal>
            </div>
        </section>
    );
}

export default ProcessCase;
