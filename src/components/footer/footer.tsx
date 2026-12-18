import { LINKS, scrollToSection } from "../header/navigation";
import { ArrowUpIcon, GithubLogo, LinkedinLogo, MailIcon } from "../icons";
import { PROFILE } from "../../assets/data/profile";
import profileImage from "../../assets/profileImg.jpg";

const iconLinkClass =
    "grid size-10 place-items-center rounded-full border border-gray-300 text-ink transition-[color,border-color,background-color,translate] duration-300 hover:-translate-y-0.5 hover:border-brand hover:bg-brand hover:text-white dark:border-gray-700 dark:text-[#D1D7E0] dark:hover:border-brand-dark dark:hover:bg-brand-dark dark:hover:text-ink";

const linkClass =
    "cursor-pointer text-sm font-semibold text-ink/70 transition-colors hover:text-brand dark:text-[#D1D7E0]/70 dark:hover:text-brand-dark";

function Footer() {
    return (
        <footer className="urbanist border-t border-gray-200 bg-gray-100 px-5 pb-8 pt-14 text-ink dark:border-gray-800 dark:bg-[#0f141a] dark:text-white">
            <div className="mx-auto grid w-full max-w-5xl gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
                <div>
                    <div className="flex items-center gap-3">
                        <img src={profileImage} alt="" width={44} height={44} loading="lazy" decoding="async" className="size-11 rounded-full shadow" />
                        <div className="leading-tight">
                            <p className="text-lg font-bold">{PROFILE.name}</p>
                            <p className="text-sm font-semibold text-gray-600 dark:text-gray-400">{PROFILE.role}</p>
                        </div>
                    </div>
                    <p className="open-sans mt-4 max-w-xs text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                        Construyo sistemas web a medida que ayudan a negocios reales a vender más y organizarse mejor.
                    </p>
                </div>

                <nav aria-label="Navegación del pie de página">
                    <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500 dark:text-gray-400">Secciones</h2>
                    <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
                        {LINKS.map(({ id, label }) => (
                            <li key={id}>
                                <button type="button" onClick={() => scrollToSection(id)} className={linkClass}>
                                    {label}
                                </button>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div>
                    <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500 dark:text-gray-400">Conectemos</h2>
                    {/* El texto accesible lo da aria-label; los íconos son decorativos */}
                    <ul aria-label="Redes y contacto" className="mt-4 flex items-center gap-2">
                        <li>
                            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub de Matías Buffa (se abre en una pestaña nueva)" title="GitHub" className={iconLinkClass}>
                                <GithubLogo className="h-4.5 w-4.5" />
                            </a>
                        </li>
                        <li>
                            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn de Matías Buffa (se abre en una pestaña nueva)" title="LinkedIn" className={iconLinkClass}>
                                <LinkedinLogo className="h-4.5 w-4.5" />
                            </a>
                        </li>
                        <li>
                            <a href={`mailto:${PROFILE.email}`} aria-label="Enviar correo a Matías Buffa" title="Correo" className={iconLinkClass}>
                                <MailIcon className="h-4.5 w-4.5" />
                            </a>
                        </li>
                    </ul>
                    <a href={PROFILE.cv} target="_blank" rel="noopener noreferrer" className={`${linkClass} mt-4 inline-block`}>
                        Descargar CV<span className="sr-only"> (PDF, se abre en una pestaña nueva)</span>
                    </a>
                </div>
            </div>

            <div className="mx-auto mt-12 flex w-full max-w-5xl flex-col items-center justify-between gap-4 border-t border-gray-300 pt-6 text-sm text-gray-600 dark:border-gray-800 dark:text-gray-400 md:flex-row">
                <p>© {new Date().getFullYear()} {PROFILE.name}. Todos los derechos reservados.</p>
                <p className="text-center text-xs">
                    Hecho con React, TypeScript y Tailwind CSS ·{" "}
                    <a href={PROFILE.repo} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2 hover:text-brand dark:hover:text-brand-dark">
                        Ver código<span className="sr-only"> del sitio en GitHub (se abre en una pestaña nueva)</span>
                    </a>
                </p>
                <button
                    type="button"
                    onClick={() => scrollToSection("inicio")}
                    className="group inline-flex cursor-pointer items-center gap-1.5 font-semibold transition-colors hover:text-brand dark:hover:text-brand-dark"
                >
                    Volver arriba
                    <ArrowUpIcon className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
                </button>
            </div>
        </footer>
    );
}

export default Footer;
