import { projectCategories, projectNumber, projectsOfCategory } from "@portifolio/shared";
import type { Project } from "@portifolio/shared";
import { useLocale } from "../context/LocaleContext";
import ProjectCard from "./ProjectCard";
import WebProjectCarousel from "./WebProjectCarousel";

interface Props {
  onOpen: (project: Project, trigger: HTMLElement) => void;
}

/**
 * Uma secao por categoria registrada em `@portifolio/shared`
 * (`projectCategories`). Categorias sem projetos nao geram secao.
 * A primeira secao visivel mantem id="projetos" (ancora da navegacao);
 * as demais usam id="projetos-<categoria>".
 */
export default function ProjectsSection({ onOpen }: Props) {
  const { t } = useLocale();
  const visibleCategories = projectCategories
    .map((category) => ({ category, items: projectsOfCategory(category.id) }))
    .filter(({ items }) => items.length > 0);

  return (
    <>
      {visibleCategories.map(({ category, items }, categoryIndex) => (
        <section
          key={category.id}
          id={categoryIndex === 0 ? "projetos" : `projetos-${category.id}`}
          className="projects-section"
        >
          <div className="projects-container scroll-reveal">
            <div className="projects-heading">
              <span className="projects-label ">{t(category.label)}</span>
              <h2>{t(category.title)}</h2>
              <p>{t(category.description)}</p>
            </div>
            {category.id === "web" ? (
              /* Projetos web nao entram na grade comum: sao exibidos no
                 carrossel Swiper, que fica sempre aberto (WebProjectCarousel). */
              <WebProjectCarousel projects={items} onOpen={onOpen} />
            ) : (
              <div className="projects-grid" id={categoryIndex === 0 ? "projects-grid" : undefined}>
                {items.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    numero={projectNumber(project)}
                    onOpen={onOpen}
                  />
                ))}
              </div>
            )}
          </div>
        </section>
      ))}
    </>
  );
}
