// Datos personales y enlaces, centralizados para no repetirlos en cada componente.
export const PROFILE = {
    name: "Matías Buffa",
    firstName: "Matías",
    role: "Analista de Sistemas y Procesos · Desarrollador Full Stack",
    email: "matbuffa05@gmail.com",
    linkedin: "https://www.linkedin.com/in/mat%C3%ADas-buffa-b4b901358/",
    github: "https://github.com/matiibuffaRC",
    repo: "https://github.com/matiibuffaRC/portfolio-v3",
    cv: "/MatiasBuffaCVP.pdf",
    location: "San Francisco, Córdoba, Argentina",
    /** Inicio de la actividad freelance (se usa para calcular los años de experiencia) */
    freelanceSince: new Date(2024, 3, 1),
    /** Muestra el indicador "Disponible para nuevos proyectos" */
    available: true,
};

/** Años completos transcurridos desde una fecha (mínimo 1) */
export function yearsSince(date: Date, now = new Date()) {
    let years = now.getFullYear() - date.getFullYear();
    const beforeAnniversary =
        now.getMonth() < date.getMonth() ||
        (now.getMonth() === date.getMonth() && now.getDate() < date.getDate());
    if (beforeAnniversary) years--;
    return Math.max(1, years);
}
