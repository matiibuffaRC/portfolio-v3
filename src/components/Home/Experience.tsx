import { useEffect, useRef, useState } from "react";

type ExperienceItem = {
    title: string;
    company: string;
    date: string;
    desc: string;
    highlights?: string[];
};

// Ordenada de la más reciente / actual a la más antigua
const experiences: ExperienceItem[] = [
    {
        title: "Desarrollador Web Freelance",
        company: "Proyectos para clientes",
        date: "Agosto 2024 - Actualidad",
        desc: "Diseño y desarrollo sitios y sistemas web a medida para negocios locales, desde el relevamiento de requerimientos y el modelado de datos hasta el deploy.",
        highlights: [
            "Sistemas de reserva de turnos para peluquerías y predios deportivos con Next.js, PostgreSQL y Prisma, con panel de administración y confirmaciones por email.",
            "Tienda online con catálogo y filtros, panel de gestión de productos, autenticación por roles con JWT y finalización del pedido por WhatsApp.",
            "Landing pages responsivas y accesibles con Tailwind CSS, con formularios de contacto que envían correos automáticamente.",
        ],
    },
    {
        title: "Estudiante investigador",
        company: "Universidad Tecnológica Nacional",
        date: "Abril 2025 - Diciembre 2025",
        desc: "Formé parte de un grupo de investigación que relevó, analizó y documentó procesos de negocio de empresas locales para detectar oportunidades de mejora y digitalización.",
    },
];

function Experience() {
    const sectionRef = useRef<HTMLElement>(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) setVisible(true);
            },
            { threshold: 0.2 },
        );

        if (sectionRef.current) observer.observe(sectionRef.current);

        return () => observer.disconnect();
    }, []);

    return (
        <section id="experiencia" ref={sectionRef} className="scroll-mt-18 dark:bg-[#121820] bg-[#f9fafc] py-17.5 px-5">
            <div className="m-auto flex flex-col items-center lg:max-w-5xl">
                <h2 className="urbanist font-bold text-[#087EA4] dark:text-[#58C4DC] text-4xl uppercase w-full pb-3">
                    Experiencia
                </h2>

                {/* Línea de tiempo hecha con Tailwind (antes @mui/lab) */}
                <ol className="w-full md:max-w-200 pt-4">
                    {experiences.map((exp, index) => (
                        <li
                            key={exp.title}
                            className={`timeline-item ${visible ? "show" : ""} relative pl-8 pb-10 last:pb-0`}
                            style={{ transitionDelay: `${index * 0.15}s` }}
                        >
                            {/* Conector (no se dibuja después del último ítem) */}
                            {index < experiences.length - 1 && (
                                <span aria-hidden="true" className="absolute left-[5px] top-4 bottom-0 w-0.5 bg-[#087EA4] dark:bg-[#58C4DC]" />
                            )}
                            {/* Punto */}
                            <span aria-hidden="true" className="absolute left-0 top-1.5 h-3 w-3 rounded-full bg-[#087EA4] dark:bg-[#58C4DC]" />

                            <h3 className="urbanist font-bold text-xl md:text-2xl text-[#243054] dark:text-white">
                                {exp.title}
                            </h3>

                            <p className="urbanist font-bold text-base md:text-lg text-[#087EA4] dark:text-[#58C4DC]">
                                {exp.company}
                            </p>

                            <p className="urbanist font-semibold text-base md:text-lg text-gray-600 dark:text-gray-400">
                                {exp.date}
                            </p>

                            <p className="urbanist text-sm md:text-base font-semibold leading-relaxed text-gray-600 dark:text-gray-300">
                                {exp.desc}
                            </p>

                            {exp.highlights && (
                                <ul className="urbanist mt-2 list-disc space-y-1 pl-5 text-sm md:text-base leading-relaxed text-gray-600 marker:text-[#087EA4] dark:text-gray-300 dark:marker:text-[#58C4DC]">
                                    {exp.highlights.map((item) => (
                                        <li key={item}>{item}</li>
                                    ))}
                                </ul>
                            )}
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}

export default Experience;
