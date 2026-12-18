import type { ReactNode } from "react";
import { PROFILE } from "../../../assets/data/profile";

// Colores de resaltado de sintaxis (claro / oscuro)
const k = "text-[#a626a4] dark:text-[#c678dd]"; // palabras clave
const p = "text-[#087EA4] dark:text-[#61afef]"; // propiedades
const s = "text-[#3f8a3a] dark:text-[#98c379]"; // strings
const b = "text-[#c4610b] dark:text-[#d19a66]"; // booleanos / números
const c = "text-gray-400 dark:text-gray-500 italic"; // comentarios

function Line({ n, children }: { n: number; children?: ReactNode }) {
    return (
        <div className="flex">
            <span className="w-7 shrink-0 select-none pr-3 text-right text-gray-300 dark:text-gray-600">{n}</span>
            <span className="whitespace-pre">{children}</span>
        </div>
    );
}

/** Tarjeta decorativa con un "archivo" de código que resume el perfil. */
function CodeWindow() {
    return (
        // Es decorativa: el mismo contenido ya está en el texto del hero
        <div aria-hidden="true" className="code-window relative w-full max-w-md">
            {/* Resplandor de fondo */}
            <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-linear-to-br from-brand/25 via-[#259E93]/15 to-transparent blur-2xl dark:from-brand-dark/20" />

            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white/90 shadow-2xl shadow-brand/10 backdrop-blur dark:border-gray-700/80 dark:bg-[#151B23]/90 dark:shadow-black/40">
                {/* Barra de la ventana */}
                <div className="flex items-center gap-2 border-b border-gray-200 bg-gray-50/80 px-4 py-3 dark:border-gray-700/80 dark:bg-[#1e242c]/80">
                    <span className="size-3 rounded-full bg-[#ff5f57]" />
                    <span className="size-3 rounded-full bg-[#febc2e]" />
                    <span className="size-3 rounded-full bg-[#28c840]" />
                    <span className="ml-3 font-mono text-xs text-gray-500 dark:text-gray-400">matias.ts</span>
                </div>

                <pre className="overflow-x-auto px-3 py-4 font-mono text-[12.5px] leading-6 text-ink dark:text-[#D1D7E0] sm:text-[13px]">
                    <code>
                        <Line n={1}><span className={c}>{"// Hola 👋 gracias por pasar"}</span></Line>
                        <Line n={2}><span className={k}>const</span> dev = {"{"}</Line>
                        <Line n={3}>{"  "}<span className={p}>nombre</span>: <span className={s}>"{PROFILE.name}"</span>,</Line>
                        <Line n={4}>{"  "}<span className={p}>rol</span>: <span className={s}>"Full Stack"</span>,</Line>
                        <Line n={5}>{"  "}<span className={p}>base</span>: <span className={s}>"Córdoba, AR"</span>,</Line>
                        <Line n={6}>{"  "}<span className={p}>stack</span>: [<span className={s}>"Next.js"</span>, <span className={s}>"TypeScript"</span>,</Line>
                        <Line n={7}>{"          "}<span className={s}>"Node.js"</span>, <span className={s}>"PostgreSQL"</span>],</Line>
                        <Line n={8}>{"  "}<span className={p}>enfoque</span>: <span className={s}>"problemas reales"</span>,</Line>
                        <Line n={9}>{"  "}<span className={p}>disponible</span>: <span className={b}>{String(PROFILE.available)}</span>,</Line>
                        <Line n={10}>{"}"};</Line>
                        <Line n={11} />
                        <Line n={12}><span className={k}>export default</span> dev;<span className="typewriter-caret ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-brand/70 dark:bg-brand-dark/70" /></Line>
                    </code>
                </pre>
            </div>
        </div>
    );
}

export default CodeWindow;
