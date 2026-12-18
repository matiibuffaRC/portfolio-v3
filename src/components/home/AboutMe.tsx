import skills from "../../data/skills.ts";
import { PROFILE, yearsSince } from "../../data/profile";
import { useInView } from "../../hooks/useInView";
import { BriefcaseIcon, GraduationIcon, MapPinIcon, RocketIcon, SearchIcon, SparklesIcon, CodeIcon } from "../icons";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import profileImage from "../../assets/profileImg.jpg";

const FACTS = [
    { icon: MapPinIcon, label: "Ubicación", value: "San Francisco, Córdoba" },
    { icon: GraduationIcon, label: "Formación", value: "Ing. en Sistemas · UTN" },
    { icon: BriefcaseIcon, label: "Experiencia", value: `Freelance hace ${yearsSince(PROFILE.freelanceSince)}+ años` },
    { icon: RocketIcon, label: "Actualmente", value: "Analista en Bardó" },
];

const VALUES = [
    {
        icon: SearchIcon,
        title: "Entender antes de construir",
        text: "Relevo requerimientos y analizo el proceso del negocio para resolver el problema correcto, no solo el que se ve.",
    },
    {
        icon: CodeIcon,
        title: "Código que se puede mantener",
        text: "TypeScript, componentes reutilizables y modelos de datos claros para que el proyecto pueda crecer sin romperse.",
    },
    {
        icon: SparklesIcon,
        title: "Siempre aprendiendo",
        text: "Incorporo herramientas nuevas, como la IA aplicada al desarrollo, para trabajar mejor y más rápido.",
    },
];

const cardClass =
    "spotlight card-lift h-full rounded-3xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-[#151B23] md:p-7";

function AboutMe() {
    const [skillsRef, skillsVisible] = useInView<HTMLDivElement>({ threshold: 0.2 });

    return (
        <section
            id="sobre-mi"
            aria-labelledby="sobre-mi-titulo"
            className="scroll-mt-18 bg-[#F3F4F6] px-5 py-20 text-ink dark:bg-[#212830] dark:text-[#D1D7E0] md:py-24"
        >
            <div className="mx-auto w-full max-w-5xl">
                <SectionHeading
                    id="sobre-mi-titulo"
                    eyebrow="Sobre mí"
                    title={
                        <>
                            Un poco <span className="text-gradient">sobre mí</span>
                        </>
                    }
                />

                <div className="grid gap-5 lg:grid-cols-2">
                    <div className="flex flex-col gap-5">
                        {/* Biografía */}
                        <Reveal direction="left">
                            <article className={cardClass}>
                                <div className="flex items-center gap-4">
                                    <div className="relative shrink-0">
                                        <div aria-hidden="true" className="avatar-ring absolute -inset-1 rounded-full" />
                                        <img
                                            src={profileImage}
                                            alt={`Foto de ${PROFILE.name}`}
                                            width={72}
                                            height={72}
                                            loading="lazy"
                                            decoding="async"
                                            className="relative size-18 rounded-full border-3 border-white object-cover dark:border-[#151B23]"
                                        />
                                    </div>
                                    <div>
                                        <h3 className="urbanist text-2xl font-bold text-ink dark:text-white">{PROFILE.name}</h3>
                                        <p className="urbanist font-semibold text-brand dark:text-brand-dark">{PROFILE.role}</p>
                                    </div>
                                </div>

                                <div className="open-sans mt-5 space-y-3 text-sm leading-relaxed text-muted dark:text-gray-300 md:text-base">
                                    <p>
                                        Soy Analista de Sistemas y Procesos, desarrollador Full Stack y estudiante avanzado de{" "}
                                        <strong className="font-semibold text-brand dark:text-brand-dark">Ingeniería en Sistemas de Información</strong>{" "}
                                        en la UTN. Desde 2024 construyo sistemas web para negocios reales: reservas de turnos,
                                        tiendas online, paneles de gestión y sitios institucionales.
                                    </p>
                                    <p>
                                        Actualmente trabajo como Analista de Sistemas y Procesos en Bardó Colchones y Sommiers, donde
                                        optimizo procesos productivos con BPMN y SAP ERP y desarrollo herramientas internas. Me gusta
                                        participar de todo el proceso: del diagnóstico del problema a la implementación de la solución.
                                    </p>
                                </div>

                                <dl className="mt-6 grid grid-cols-2 gap-3">
                                    {FACTS.map(({ icon: Icon, label, value }) => (
                                        <div key={label} className="rounded-2xl bg-[#f9fafc] p-3 dark:bg-[#121820]">
                                            <dt className="open-sans flex items-center gap-1.5 text-xs font-semibold text-gray-500 dark:text-gray-400">
                                                <Icon className="h-3.5 w-3.5 text-brand dark:text-brand-dark" />
                                                {label}
                                            </dt>
                                            <dd className="urbanist mt-0.5 text-sm font-bold text-ink dark:text-white">{value}</dd>
                                        </div>
                                    ))}
                                </dl>
                            </article>
                        </Reveal>

                        {/* Enfoque */}
                        <Reveal direction="left" delay={150}>
                            <article className={cardClass}>
                                <h3 className="urbanist text-2xl font-bold text-ink dark:text-white">Cómo pienso el desarrollo</h3>
                                <ul className="mt-5 space-y-4">
                                    {VALUES.map(({ icon: Icon, title, text }) => (
                                        <li key={title} className="flex gap-3">
                                            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand dark:bg-brand-dark/10 dark:text-brand-dark">
                                                <Icon className="h-5 w-5" />
                                            </span>
                                            <div>
                                                <h4 className="urbanist font-bold text-ink dark:text-white">{title}</h4>
                                                <p className="open-sans text-sm leading-relaxed text-muted dark:text-gray-400">{text}</p>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </article>
                        </Reveal>
                    </div>

                    {/* Habilidades */}
                    <Reveal direction="right" delay={200}>
                        <article className={cardClass}>
                            <h3 className="urbanist text-2xl font-bold text-ink dark:text-white">Habilidades técnicas</h3>
                            <p className="open-sans mt-1 text-sm text-muted dark:text-gray-400">
                                Las herramientas que uso para llevar un proyecto de la idea a producción.
                            </p>
                            <div ref={skillsRef} className="mt-6 flex flex-col gap-6">
                                {skills.map((skill) => {
                                    const CategoryIcon = skill.icon;
                                    return (
                                        <div key={skill.id}>
                                            <h4 className="urbanist flex items-center gap-2 pb-2 text-lg font-bold text-[#535b64] dark:text-[#D1D7E0]">
                                                <CategoryIcon className="h-5 w-5 text-brand dark:text-brand-dark" />
                                                {skill.categoryName}
                                            </h4>
                                            <ul className="flex flex-wrap gap-2">
                                                {skill.technologies.map((technology, technologyIndex) => (
                                                    <li
                                                        key={technology}
                                                        style={{ animationDelay: `${technologyIndex * 70}ms` }}
                                                        className={`skill-chip ${skillsVisible ? "skill-chip-show" : ""} group flex cursor-default items-center rounded-full bg-gray-200 px-3.5 py-1.5 transition-[color,background-color,translate] duration-300 ease-out hover:-translate-y-0.5 hover:bg-brand dark:bg-[#1e242c] dark:hover:bg-brand-dark`}
                                                    >
                                                        <span className="open-sans text-xs font-bold text-ink transition-colors duration-300 group-hover:text-white dark:text-[#D1D7E0] dark:group-hover:text-ink">
                                                            {technology}
                                                        </span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    );
                                })}
                            </div>
                        </article>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}

export default AboutMe;
