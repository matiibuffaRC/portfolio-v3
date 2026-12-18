import { useEffect, useRef } from "react";
import type { KeyboardEvent, MouseEvent } from "react";
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from "../../icons";

type LightboxProps = {
    images: string[];
    title: string;
    index: number;
    onChange: (index: number) => void;
    onClose: () => void;
};

const navButton =
    "absolute top-1/2 z-10 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/20 transition-[background-color,scale] duration-200 hover:bg-white/25 active:scale-90 md:size-12";

/**
 * Visor de capturas a pantalla completa. Usa <dialog> nativo con showModal():
 * el navegador se encarga del foco atrapado, de Escape y de devolver el foco al cerrar.
 */
function Lightbox({ images, title, index, onChange, onClose }: LightboxProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const total = images.length;

    useEffect(() => {
        const dialog = dialogRef.current;
        // Al desmontar, el diálogo ya salió del DOM y el navegador no puede devolver
        // el foco solo: lo restauramos a mano al elemento que lo abrió.
        const opener = document.activeElement as HTMLElement | null;
        if (dialog && !dialog.open) dialog.showModal();
        return () => {
            dialog?.close();
            opener?.focus({ preventScroll: true });
        };
    }, []);

    const prev = () => onChange((index - 1 + total) % total);
    const next = () => onChange((index + 1) % total);

    const onKeyDown = (e: KeyboardEvent<HTMLDialogElement>) => {
        if (e.key === "ArrowLeft") {
            e.preventDefault();
            prev();
        } else if (e.key === "ArrowRight") {
            e.preventDefault();
            next();
        }
    };

    // Click en el fondo (fuera de la imagen y los controles) cierra el visor
    const onBackdropClick = (e: MouseEvent<HTMLElement>) => {
        if (e.target === e.currentTarget) onClose();
    };

    return (
        <dialog
            ref={dialogRef}
            aria-label={`Capturas de ${title}`}
            // Escape dispara "cancel": se usa ese evento (y no "close") porque el cleanup
            // del efecto también cierra el diálogo, y en StrictMode eso lo desmontaría.
            onCancel={onClose}
            onKeyDown={onKeyDown}
            onClick={onBackdropClick}
            className="lightbox fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 text-white backdrop:bg-[#0b0f14]/90 backdrop:backdrop-blur-sm"
        >
            <div onClick={onBackdropClick} className="flex h-full flex-col items-center justify-center gap-4 px-4 py-6 md:px-20">
                <div className="flex w-full max-w-6xl items-center justify-between">
                    <p className="urbanist text-sm font-semibold text-white/80 md:text-base">
                        {title} <span className="text-white/50">· {index + 1} / {total}</span>
                    </p>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Cerrar visor"
                        autoFocus
                        className="grid size-10 cursor-pointer place-items-center rounded-full bg-white/10 ring-1 ring-white/20 transition-colors hover:bg-white/25"
                    >
                        <CloseIcon className="h-5 w-5" />
                    </button>
                </div>

                <div className="relative flex w-full max-w-6xl flex-1 items-center justify-center overflow-hidden">
                    <img
                        key={images[index]}
                        src={images[index]}
                        alt={`${title} - captura ${index + 1} de ${total}`}
                        className="lightbox-img max-h-full max-w-full rounded-xl object-contain shadow-2xl"
                    />
                    {total > 1 && (
                        <>
                            <button type="button" onClick={prev} aria-label="Captura anterior" className={`${navButton} left-1`}>
                                <ChevronLeftIcon className="h-6 w-6" />
                            </button>
                            <button type="button" onClick={next} aria-label="Captura siguiente" className={`${navButton} right-1`}>
                                <ChevronRightIcon className="h-6 w-6" />
                            </button>
                        </>
                    )}
                </div>

                {total > 1 && (
                    <div className="flex gap-2">
                        {images.map((src, i) => (
                            <button
                                key={src}
                                type="button"
                                onClick={() => onChange(i)}
                                aria-label={`Ver captura ${i + 1}`}
                                aria-current={i === index ? "true" : undefined}
                                className={`h-12 w-20 cursor-pointer overflow-hidden rounded-lg ring-2 transition-[opacity,box-shadow] duration-200 md:h-14 md:w-24 ${i === index ? "opacity-100 ring-brand-dark" : "opacity-50 ring-transparent hover:opacity-80"}`}
                            >
                                <img src={src} alt="" className="h-full w-full object-cover" />
                            </button>
                        ))}
                    </div>
                )}
            </div>
        </dialog>
    );
}

export default Lightbox;
