import { useEffect, useMemo, useRef } from "react";

// Importamos el arreglo con todos los proyectos:
import projects from "../../../data/projects";

// Importamos componentes
import ProjectCard from "./ProjectCard";

// Tipamos los props que pasamos a este componente
type ProjectListProps = {
  optionSelected: string;
};
//

// Retraso entre tarjetas que aparecen al mismo tiempo (efecto cascada)
const STAGGER_MS = 70;

function ProjectList({ optionSelected }: ProjectListProps) {
  const listRef = useRef<HTMLDivElement | null>(null);

  const filteredProjects = useMemo(
    () =>
      projects.filter(
        (project) => optionSelected === "Todos" || project.category === optionSelected,
      ),
    [optionSelected],
  );

  // Un único IntersectionObserver para todas las tarjetas.
  // - Marca la tarjeta con data-visible directamente en el DOM (sin setState → sin re-render).
  // - El retraso en cascada se calcula sólo entre las tarjetas que entran en el mismo
  //   lote, así al hacer scroll cada tarjeta aparece al instante y no "espera su turno".
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const observer = new IntersectionObserver(
      (entries) => {
        let batchIndex = 0;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          el.style.setProperty("--reveal-delay", `${batchIndex * STAGGER_MS}ms`);
          el.dataset.visible = "true";
          batchIndex++;
          observer.unobserve(el);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -5% 0px" },
    );

    list.querySelectorAll<HTMLElement>(".project-card:not([data-visible])").forEach((card) =>
      observer.observe(card),
    );

    return () => observer.disconnect();
  }, [filteredProjects]);

  return (
    // La key en el contenedor reinicia la lista al cambiar de filtro,
    // y la clase hace un fundido corto del bloque completo.
    <div ref={listRef} key={optionSelected} className="project-list flex flex-col">
      {filteredProjects.map((project, index) => (
        <ProjectCard key={project.id} project={project} index={index} />
      ))}
    </div>
  );
}

export default ProjectList;
