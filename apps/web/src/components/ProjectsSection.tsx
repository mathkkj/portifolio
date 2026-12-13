import { projects } from "@portifolio/shared";
import type { Project } from "@portifolio/shared";
import { useLocale } from "../context/LocaleContext";
import ProjectCard from "./ProjectCard";

interface Props {
  onOpen: (project: Project, trigger: HTMLElement) => void;
}

export default function ProjectsSection({ onOpen }: Props) {
  const { t } = useLocale();
  return (
    <section id="projetos" className="projects-section">
      <div className="projects-container">
        <div className="projects-heading">
          <span className="projects-label">PORTFÓLIO / 01</span>
          <h2>{t({ pt: "Desenvolvimento de jogos", en: "Game development" })}</h2>
          <p>
            {t({
              pt: "Uma seleção de projetos que desenvolvi ou participei, explorando programação, Game Design e criação de experiências interativas.",
              en: "A selection of projects I've developed or contributed to, exploring programming, Game Design and interactive experiences.",
            })}
          </p>
        </div>
        <div className="projects-grid" id="projects-grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} onOpen={onOpen} />
          ))}
        </div>
      </div>
    </section>
  );
}
