import ScrollIndicator from "./ScrollIndicator";
import Typewriter from "./hero/Typewriter";
import CodeWindow from "./hero/CodeWindow";
import { scrollToSection } from "../header/navigation";
import { ArrowRightIcon, DownloadIcon, GithubLogo, LinkedinLogo, MailIcon } from "../icons";
import { PROFILE } from "../../assets/data/profile";
import { copyToClipboard } from "../ui/toast";

const WORDS = [
    "sistemas de turnos online",
    "paneles de administración",
    "sitios web para negocios",
    "tiendas online a medida",
    "APIs REST con Node.js",
];

const buttonBase =
    "urbanist inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-base font-bold transition-[background-color,color,box-shadow,translate] duration-300 select-none hover:-translate-y-0.5 active:translate-y-0";

const socialClass =
    "grid size-11 place-items-center rounded-full border border-gray-200 bg-white/70 text-ink transition-[color,background-color,border-color,translate] duration-300 hover:-translate-y-0.5 hover:border-brand hover:text-brand dark:border-gray-700 dark:bg-[#151B23]/70 dark:text-[#D1D7E0] dark:hover:border-brand-dark dark:hover:text-brand-dark";

function Inicie() {
    return (
        <section
            id="inicio"
            className="spotlight spotlight-lg relative isolate flex min-h-svh scroll-mt-18 items-center justify-center overflow-hidden bg-white px-5 pb-24 pt-32 dark:bg-[#121820] lg:pt-36"
        >
            {/* Fondo: grilla con máscara + manchas de color que flotan lento */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
                <div className="hero-blob hero-blob-1" />
                <div className="hero-blob hero-blob-2" />
            </div>

            <div className="mx-auto grid w-full max-w-5xl items-center gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-10">
                <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
                    {PROFILE.available && (
                        <p className="animate-fade-in-up urbanist mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-600/25 bg-emerald-50 px-3.5 py-1.5 text-sm font-semibold text-emerald-800 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-300">
                            <span className="relative flex size-2.5">
                                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                                <span className="relative inline-flex size-2.5 rounded-full bg-emerald-500" />
                            </span>
                            Disponible para nuevos proyectos
                        </p>
                    )}

                    <p className="animate-fade-in-up open-sans text-lg font-semibold text-muted [animation-delay:80ms] dark:text-[#D1D7E0]/80">
                        Hola, soy
                    </p>
                    <h1 className="animate-fade-in-up urbanist text-5xl font-extrabold leading-[1.05] tracking-tight text-ink [animation-delay:150ms] dark:text-[#E3F6F5] sm:text-6xl md:text-7xl">
                        <span className="text-gradient">{PROFILE.name}</span>
                    </h1>
                    <p className="animate-fade-in-up open-sans mt-3 text-xl font-semibold text-ink [animation-delay:220ms] dark:text-[#D1D7E0] md:text-2xl">
                        {PROFILE.role}
                    </p>

                    <p className="animate-fade-in-up open-sans mt-5 max-w-xl text-base leading-relaxed text-muted [animation-delay:300ms] dark:text-[#D1D7E0]/80 md:text-lg">
                        Construyo{" "}
                        <strong className="block min-h-[1.65em] text-lg font-bold text-brand dark:text-brand-dark md:text-xl">
                            <Typewriter words={WORDS} />
                        </strong>
                        que resuelven problemas reales de negocio, desde la idea hasta el deploy.
                    </p>

                    {/* El texto visible coincide con el nombre accesible; el contexto extra va en sr-only. */}
                    <div className="animate-fade-in-up mt-8 flex w-full flex-col items-stretch gap-3 [animation-delay:400ms] sm:w-auto sm:flex-row sm:items-center">
                        <button
                            type="button"
                            onClick={() => scrollToSection("proyectos")}
                            className={`${buttonBase} group cursor-pointer bg-brand text-white shadow-lg shadow-brand/25 hover:bg-[#066686] hover:shadow-xl hover:shadow-brand/30 dark:bg-brand-dark dark:text-ink dark:shadow-brand-dark/20 dark:hover:bg-[#3998B6]`}
                        >
                            Ver proyectos
                            <ArrowRightIcon className="h-4.5 w-4.5 transition-transform duration-300 group-hover:translate-x-1" />
                        </button>
                        <a
                            href={PROFILE.cv}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`${buttonBase} border border-gray-300 bg-white/70 text-ink hover:border-brand hover:text-brand dark:border-gray-600 dark:bg-transparent dark:text-white dark:hover:border-brand-dark dark:hover:text-brand-dark`}
                        >
                            <DownloadIcon className="h-4.5 w-4.5" />
                            Ver CV
                            <span className="sr-only"> de {PROFILE.name} (PDF, se abre en una pestaña nueva)</span>
                        </a>
                    </div>

                    <ul aria-label="Redes y contacto" className="animate-fade-in-up mt-6 flex items-center gap-3 [animation-delay:480ms]">
                        <li>
                            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub (se abre en una pestaña nueva)" title="GitHub" className={socialClass}>
                                <GithubLogo />
                            </a>
                        </li>
                        <li>
                            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (se abre en una pestaña nueva)" title="LinkedIn" className={socialClass}>
                                <LinkedinLogo />
                            </a>
                        </li>
                        <li>
                            <button
                                type="button"
                                onClick={() => copyToClipboard(PROFILE.email, "Correo copiado al portapapeles")}
                                aria-label={`Copiar correo: ${PROFILE.email}`}
                                title="Copiar correo"
                                className={`${socialClass} cursor-pointer`}
                            >
                                <MailIcon />
                            </button>
                        </li>
                    </ul>
                </div>

                <div className="animate-fade-in-up flex justify-center [animation-delay:350ms] lg:justify-end">
                    <CodeWindow />
                </div>
            </div>
            <ScrollIndicator />
        </section>
    );
}

export default Inicie;
