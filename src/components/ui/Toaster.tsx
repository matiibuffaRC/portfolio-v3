import { useEffect, useState } from "react";
import { CheckIcon } from "../icons";
import { TOAST_EVENT } from "./toast";

type Toast = { id: number; message: string };

const DURATION = 2600;

function Toaster() {
    const [toasts, setToasts] = useState<Toast[]>([]);

    useEffect(() => {
        let nextId = 0;
        const timers = new Set<number>();

        const onToast = (e: Event) => {
            const message = (e as CustomEvent<string>).detail;
            const id = ++nextId;
            setToasts((prev) => [...prev.slice(-2), { id, message }]);
            const timer = window.setTimeout(() => {
                setToasts((prev) => prev.filter((t) => t.id !== id));
                timers.delete(timer);
            }, DURATION);
            timers.add(timer);
        };

        window.addEventListener(TOAST_EVENT, onToast);
        return () => {
            window.removeEventListener(TOAST_EVENT, onToast);
            timers.forEach((t) => window.clearTimeout(t));
        };
    }, []);

    return (
        // La región existe siempre para que los lectores de pantalla anuncien los mensajes
        <div
            role="status"
            aria-live="polite"
            className="pointer-events-none fixed inset-x-0 bottom-6 z-400 flex flex-col items-center gap-2 px-4"
        >
            {toasts.map((t) => (
                <p
                    key={t.id}
                    className="toast-in urbanist flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-white shadow-xl shadow-black/20 dark:bg-white dark:text-ink"
                >
                    <span className="grid size-5 place-items-center rounded-full bg-brand-dark text-ink">
                        <CheckIcon className="h-3.5 w-3.5" />
                    </span>
                    {t.message}
                </p>
            ))}
        </div>
    );
}

export default Toaster;
