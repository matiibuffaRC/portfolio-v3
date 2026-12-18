import { useEffect, useRef } from "react";
import { LINKS, scrollToSection } from "./navigation";
import { ThemeButton, type ThemeOrigin } from "./headerShared";
import { DownloadIcon, GithubLogo, LinkedinLogo, MailIcon } from "../icons";
import { PROFILE } from "../../assets/data/profile";
import profileImage from "../../assets/profileImg.jpg";

type SidebarProps = {
    open: boolean;
    setOpen: React.Dispatch<React.SetStateAction<boolean>>;
    active?: string;
    dark: boolean;
    toggleTheme: (origin?: ThemeOrigin) => void;
};

const FOCUSABLE = "a[href], button:not([disabled])";

const socialClass =
    "grid size-10 place-items-center rounded-full bg-gray-200 text-ink transition-colors hover:bg-brand hover:text-white dark:bg-[#252C34] dark:text-[#D1D7E0] dark:hover:bg-brand-dark dark:hover:text-ink";

function Sidebar({ open, setOpen, active, dark, toggleTheme }: SidebarProps) {
    const panelRef = useRef<HTMLDivElement>(null);
    const wasOpen = useRef(false);

    // Foco: al abrir va al primer link; al cerrar vuelve al botón del menú.
    // Escape cierra y Tab queda atrapado dentro del panel mientras está abierto.
    useEffect(() => {
        if (!open) {
            if (wasOpen.current) document.getElementById("boton-menu")?.focus();
            wasOpen.current = false;
            return;
        }
        wasOpen.current = true;
        panelRef.current?.querySelector<HTMLElement>("nav button")?.focus();

        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setOpen(false);
                return;
            }
            if (e.key !== "Tab" || !panelRef.current) return;
            const items = panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE);
            const first = items[0];
            const last = items[items.length - 1];
            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
        };
        document.addEventListener("keydown", onKeyDown);
        return () => document.removeEventListener("keydown", onKeyDown);
    }, [open, setOpen]);

    // Si se agranda la pantalla a desktop con el menú abierto, se cierra
    useEffect(() => {
        const mq = window.matchMedia("(min-width: 1024px)");
        const onChange = () => mq.matches && setOpen(false);
        mq.addEventListener("change", onChange);
        return () => mq.removeEventListener("change", onChange);
    }, [setOpen]);

    const handleNav = (id: string) => {
        wasOpen.current = false; // el foco va a la sección, no al botón del menú
        setOpen(false);
        scrollToSection(id);
    };

    return (
        <>
            {open && (
                <div aria-hidden="true" onClick={() => setOpen(false)} className="fixed inset-0 z-140 bg-black/50 backdrop-blur-[2px] animate-fade-in" />
            )}

            <div
                ref={panelRef}
                id="menu-navegacion"
                role="dialog"
                aria-modal="true"
                aria-label="Menú de navegación"
                // Cerrado queda fuera de pantalla: `inert` evita que se pueda tabular o leer
                inert={!open}
                className={`fixed left-0 top-0 z-250 flex h-full w-72 transform flex-col bg-gray-100 p-5 text-ink transition-transform duration-300 dark:bg-[#151B23] dark:text-[#D1D7E0] ${open ? "translate-x-0" : "-translate-x-full"}`}
            >
                <div className="mb-5 flex items-center gap-3 border-b border-gray-300 pb-4 dark:border-gray-700">
                    <img src={profileImage} alt="" width={44} height={44} decoding="async" className="size-11 rounded-full shadow" />
                    <div className="urbanist leading-tight">
                        <p className="text-lg font-bold">{PROFILE.name}</p>
                        <p className="text-sm font-semibold text-gray-600 dark:text-gray-400">{PROFILE.role}</p>
                    </div>
                </div>

                <nav aria-label="Navegación principal" className="urbanist flex flex-col gap-1 text-lg font-semibold">
                    {LINKS.map(({ id, label }, index) => (
                        <button
                            key={id}
                            type="button"
                            aria-current={active === id ? "location" : undefined}
                            onClick={() => handleNav(id)}
                            className={`group flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2 text-left hover:bg-gray-200 dark:hover:bg-[#252C34] aria-[current]:bg-brand/10 aria-[current]:text-brand dark:aria-[current]:bg-brand-dark/10 dark:aria-[current]:text-brand-dark ${open ? "sidebar-item-enter" : ""}`}
                            style={{ animationDelay: `${index * 70}ms` }}
                        >
                            <span aria-hidden="true" className="w-5 font-mono text-xs text-gray-400 group-aria-[current]:text-current">
                                0{index + 1}
                            </span>
                            {label}
                        </button>
                    ))}
                </nav>

                <div className="mt-auto flex flex-col gap-4 border-t border-gray-300 pt-5 dark:border-gray-700">
                    <a
                        href={PROFILE.cv}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="urbanist flex items-center justify-center gap-2 rounded-full bg-brand px-4 py-2.5 font-bold text-white transition-colors hover:bg-[#066686] dark:bg-brand-dark dark:text-ink dark:hover:bg-[#3998B6]"
                    >
                        <DownloadIcon className="h-4.5 w-4.5" />
                        Ver CV<span className="sr-only"> (PDF, se abre en una pestaña nueva)</span>
                    </a>
                    <div className="flex items-center justify-between">
                        <div className="flex gap-2">
                            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub (se abre en una pestaña nueva)" className={socialClass}>
                                <GithubLogo className="h-4.5 w-4.5" />
                            </a>
                            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (se abre en una pestaña nueva)" className={socialClass}>
                                <LinkedinLogo className="h-4.5 w-4.5" />
                            </a>
                            <a href={`mailto:${PROFILE.email}`} aria-label="Enviar un correo" className={socialClass}>
                                <MailIcon className="h-4.5 w-4.5" />
                            </a>
                        </div>
                        <ThemeButton dark={dark} toggleTheme={toggleTheme} />
                    </div>
                </div>
            </div>
        </>
    );
}

export default Sidebar;
