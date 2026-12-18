import { useEffect, useState } from "react";
import { prefersReducedMotion } from "../../../hooks/useInView";

type TypewriterProps = {
    words: string[];
    typingMs?: number;
    deletingMs?: number;
    pauseMs?: number;
};

/**
 * Escribe y borra cada palabra en bucle. Para lectores de pantalla se expone
 * la lista completa en texto plano (la animación queda oculta con aria-hidden).
 * Con movimiento reducido muestra la primera palabra sin animar.
 */
function Typewriter({ words, typingMs = 65, deletingMs = 35, pauseMs = 1800 }: TypewriterProps) {
    const [reduced] = useState(prefersReducedMotion);
    const [index, setIndex] = useState(0);
    const [text, setText] = useState("");
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        if (reduced) return;
        const word = words[index];
        let timer: number;

        if (!deleting && text === word) {
            timer = window.setTimeout(() => setDeleting(true), pauseMs);
        } else if (deleting && text === "") {
            timer = window.setTimeout(() => {
                setDeleting(false);
                setIndex((i) => (i + 1) % words.length);
            }, 250);
        } else {
            timer = window.setTimeout(
                () => setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)),
                deleting ? deletingMs : typingMs,
            );
        }

        return () => window.clearTimeout(timer);
    }, [text, deleting, index, words, reduced, typingMs, deletingMs, pauseMs]);

    return (
        <>
            <span className="sr-only">{words.join(", ")}</span>
            <span aria-hidden="true">
                {reduced ? words[0] : text}
                <span className="typewriter-caret ml-0.5 inline-block h-[1.1em] w-0.5 translate-y-[0.15em] bg-current" />
            </span>
        </>
    );
}

export default Typewriter;
