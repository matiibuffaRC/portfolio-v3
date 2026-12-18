import { processSteps, services } from "../../assets/data/services";
import { useInView } from "../../hooks/useInView";
import { scrollToSection } from "../header/navigation";
import { ArrowRightIcon, CheckIcon } from "../icons";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

function Process() {
    const [ref, inView] = useInView<HTMLOListElement>({ threshold: 0.3 });

    return (
        <ol ref={ref} className="relative grid gap-8 md:grid-cols-4 md:gap-6">
            {/* Línea que conecta los pasos y se "dibuja" al entrar en pantalla (solo desktop) */}
            <span
                aria-hidden="true"
                className={`process-line absolute left-6 top-6 w-[calc((100%-4.5rem)*0.75+4.5rem)] hidden h-0.5 origin-left bg-linear-to-r from-brand to-[#259E93] dark:from-brand-dark dark:to-[#62c9c0] md:block ${inView ? "is-drawn" : ""}`}
            />
            {processSteps.map((step, i) => (
                <li
                    key={step.title}
                    className={`process-step relative flex gap-4 md:flex-col ${inView ? "is-shown" : ""}`}
                    style={{ transitionDelay: `${150 + i * 180}ms` }}
                >
                    <span className="urbanist relative z-10 grid size-12 shrink-0 place-items-center rounded-full border-2 border-brand bg-white text-lg font-bold text-brand shadow-md dark:border-brand-dark dark:bg-[#151B23] dark:text-brand-dark">
                        {i + 1}
                    </span>
                    <div>
                        <h4 className="urbanist text-lg font-bold text-ink dark:text-white">{step.title}</h4>
                        <p className="open-sans mt-1 text-sm leading-relaxed text-muted dark:text-gray-400">{step.description}</p>
                    </div>
                </li>
            ))}
        </ol>
    );
}

function Services() {
    return (
        <section
            id="servicios"
            aria-labelledby="servicios-titulo"
            className="relative scroll-mt-18 overflow-hidden bg-white px-5 py-20 dark:bg-[#151B23] md:py-24"
        >
            <div className="mx-auto w-full max-w-5xl">
                <SectionHeading
                    id="servicios-titulo"
                    eyebrow="Servicios"
                    title={
                        <>
                            ¿En qué te puedo <span className="text-gradient">ayudar</span>?
                        </>
                    }
                    description="Desarrollo soluciones web a medida para negocios que quieren vender más, organizarse mejor o dejar atrás las planillas y los mensajes sueltos."
                />

                <ul className="grid gap-5 sm:grid-cols-2">
                    {services.map((service, i) => {
                        const Icon = service.icon;
                        return (
                            <li key={service.title}>
                                <Reveal delay={i * 90} className="h-full">
                                    <article className="spotlight card-lift group h-full rounded-3xl border border-gray-200 bg-[#f9fafc] p-6 dark:border-gray-800 dark:bg-[#121820] md:p-7">
                                        <span className="grid size-12 place-items-center rounded-2xl bg-brand/10 text-brand transition-[background-color,color,rotate] duration-300 group-hover:-rotate-6 group-hover:bg-brand group-hover:text-white dark:bg-brand-dark/10 dark:text-brand-dark dark:group-hover:bg-brand-dark dark:group-hover:text-ink">
                                            <Icon className="h-6 w-6" />
                                        </span>
                                        <h3 className="urbanist mt-5 text-xl font-bold text-ink dark:text-white md:text-2xl">{service.title}</h3>
                                        <p className="open-sans mt-2 text-sm leading-relaxed text-muted dark:text-gray-400 md:text-base">
                                            {service.description}
                                        </p>
                                        <ul className="mt-5 space-y-2">
                                            {service.features.map((feature) => (
                                                <li key={feature} className="open-sans flex items-start gap-2 text-sm text-ink/80 dark:text-[#D1D7E0]/90">
                                                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#259E93] dark:text-[#62c9c0]" />
                                                    {feature}
                                                </li>
                                            ))}
                                        </ul>
                                    </article>
                                </Reveal>
                            </li>
                        );
                    })}
                </ul>

                <div className="mt-20">
                    <Reveal>
                        <h3 className="urbanist mb-8 text-center text-2xl font-bold text-ink dark:text-white md:text-3xl">
                            Cómo trabajo
                        </h3>
                    </Reveal>
                    <Process />
                </div>

                <Reveal className="mt-16">
                    <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-brand to-[#176b68] p-8 text-center text-white shadow-xl shadow-brand/20 dark:from-[#0b5c78] dark:to-[#134e4c] md:p-10">
                        <div aria-hidden="true" className="cta-shine absolute inset-0" />
                        <p className="urbanist relative text-2xl font-bold md:text-3xl">¿Tenés un proyecto en mente?</p>
                        <p className="open-sans relative mx-auto mt-2 max-w-lg text-white/85">
                            Contame qué necesitás y armamos juntos la mejor solución para tu negocio.
                        </p>
                        <button
                            type="button"
                            onClick={() => scrollToSection("contacto")}
                            className="urbanist group relative mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-brand shadow-lg transition-[translate,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-xl dark:text-[#0b5c78]"
                        >
                            Hablemos
                            <ArrowRightIcon className="h-4.5 w-4.5 transition-transform duration-300 group-hover:translate-x-1" />
                        </button>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}

export default Services;
