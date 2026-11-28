import { useEffect, useRef, useState } from "react";
import skills from "../../assets/data/skills.ts";

function AboutMe() {
    const sectionRef = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                setVisible(true);
                }
            },
            {
                threshold: 0.15, // con 0.5 en pantallas bajas la sección nunca llegaba a verse
            },
        );

        if (sectionRef.current) {
        observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    const printSkills = skills.map((skill) => {
        const CategoryIcon = skill.icon;
        return (
        <div key={skill.id}>
            <h4 className="urbanist font-bold text-lg pb-2 dark:text-[#D1D7E0] text-[#535b64] flex flex-row items-center gap-2">
            <CategoryIcon className="h-5 w-5 text-[#087EA4] dark:text-[#58C4DC]" />
            {skill.categoryName}
            </h4>

            <ul className="flex flex-row flex-wrap gap-2">
            {skill.technologies.map((technology, technologyIndex) => {
                return (
                <li key={technology} style={{ animationDelay: `${technologyIndex * 70}ms` }} className={`skill-chip ${visible ? "skill-chip-show" : ""} flex flex-row items-center px-3.5 py-1.5 dark:bg-[#1e242c] bg-gray-300 rounded-full transition-[color,background-color,transform,translate,scale] duration-300 ease-out hover:scale-103 hover:bg-[#087EA4] dark:hover:bg-[#58C4DC] hover:-translate-y-0.5 cursor-default group`} >
                    <span className="dark:text-[#D1D7E0] text-[#151B23] text-xs font-bold open-sans transition-colors duration-300 group-hover:text-white dark:group-hover:text-[#151B23]">
                        {technology}
                    </span>
                </li>
                );
            })}
            </ul>
        </div>
        );
    });

    return (
        <section id="sobre-mi" ref={sectionRef} className="scroll-mt-18 dark:bg-[#121820] bg-[#f9fafc] pt-20 pb-20 px-5 dark:text-[#D1D7E0] text-[#151B23] flex flex-col items-center" >
            <div>
                <h2 className="urbanist font-bold text-[#087EA4] dark:text-[#58C4DC] text-4xl uppercase w-full pb-3">
                    Un poco sobre mí
                </h2>
                <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2 md:grid-rows-2 max-w-5xl">
                    {/* Card izquierda 1 */}
                    <div className={`border dark:border-gray-800 border-gray-200 p-4 py-5 rounded-2xl shadow md:col-start-1 md:row-start-1 transition-[opacity,translate] duration-700 ease-out ${visible ? "md:opacity-100 md:translate-x-0" : "md:opacity-0 md:-translate-x-20"}`} >
                        <h3 className="urbanist font-semibold text-2xl w-full dark:text-white">
                            Biografía
                        </h3>

                        <p className="urbanist text-sm md:text-lg">
                            Soy desarrollador Full Stack y estudiante avanzado de
                            <span className="text-[#087EA4] dark:text-[#58C4DC] font-semibold"> Ingeniería en Sistemas de Información </span>
                            en la Universidad Tecnológica Nacional (UTN). Desde 2024 construyo sistemas web
                            para negocios reales: reservas de turnos, tiendas online y sitios institucionales.
                        </p>

                        <p className="urbanist text-sm md:text-lg pt-2">
                            Vivo en San Francisco, Córdoba, Argentina, y busco sumarme a un equipo de
                            desarrollo donde aportar y seguir aprendiendo.
                        </p>
                    </div>

                    {/* Card izquierda 2 */}
                    <div className={` border dark:border-gray-800 border-gray-200 p-4 py-5 rounded-2xl shadow md:col-start-1 md:row-start-2 transition-[opacity,translate] duration-700 ease-out delay-200 ${visible ? "md:opacity-100 md:translate-x-0" : "md:opacity-0 md:-translate-x-20"} `} >
                        <h3 className="urbanist font-semibold text-2xl dark:text-white">
                            Ingeniería en Sistemas de Información
                        </h3>

                        <p className="urbanist text-sm md:text-lg">
                            La carrera me dio bases sólidas en algoritmos, estructuras de datos,
                            modelado de sistemas y bases de datos. También me enseñó a relevar
                            requerimientos y a analizar procesos de negocio antes de escribir código.
                        </p>
                    </div>

                    {/* Card derecha */}
                    <div className={`border dark:border-gray-800 border-gray-200 p-4 py-5 rounded-2xl shadow md:col-start-2 md:row-start-1 md:row-span-2 transition-[opacity,translate] duration-700 ease-out delay-300 ${visible ? "md:opacity-100 md:translate-x-0" : "md:opacity-0 md:translate-x-20"} `} >
                        <h3 className="urbanist font-bold text-2xl dark:text-white">
                            Habilidades técnicas
                        </h3>
                        <div className="mt-4 flex flex-col gap-6">
                            {printSkills}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default AboutMe;
