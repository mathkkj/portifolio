import { useRef, useState } from "react";
import type { Project } from "@portifolio/shared";
import { useLocale } from "../context/LocaleContext";
import { prefersReducedMotion } from "../hooks/useReducedMotion";
import { assetUrl } from "../utils/assetUrl";

interface Props {
  project: Project;
  /** numero exibido (01, 02...), unico no site inteiro (ver projectNumber) */
  numero: string;
  onOpen: (project: Project, trigger: HTMLElement) => void;
  /**
   * Substitui o clique padrao (abrir o dialog). Usado pelo carrossel web:
   * clicar em um slide lateral centraliza o projeto no carrossel.
   */
  onActivate?: (project: Project, trigger: HTMLElement) => void;
  /** Disparo em clique duplo, quando informado (ex.: carrossel web). */
  onDoubleActivate?: (project: Project, trigger: HTMLElement) => void;
  hint?: string;
  actionLabel?: string;
}

export default function ProjectCard({ project, numero, onOpen, onActivate, onDoubleActivate, hint = "↗", actionLabel }: Props) {
  const { t } = useLocale();
  const videoRef = useRef<HTMLVideoElement>(null);
  const loadedRef = useRef(false);
  // erros transitórios de rede não devem matar o preview: só desliga
  // depois de algumas falhas seguidas de carregamento
  const failedLoadsRef = useRef(0);
  const [noPreview, setNoPreview] = useState(false);

  const handlePreviewError = () => {
    failedLoadsRef.current += 1;
    // libera o src para o próximo hover carregar do zero
    loadedRef.current = false;
    videoRef.current?.removeAttribute("src");
    if (failedLoadsRef.current >= 2) setNoPreview(true);
  };

  const playPreview = async () => {
    if (!project.previewVideo || noPreview || prefersReducedMotion()) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const video = videoRef.current;
    if (!video) return;
    if (!loadedRef.current) {
      video.src = assetUrl(project.previewVideo);
      video.load();
      loadedRef.current = true;
    }
    try {
      await video.play();
    } catch (error) {
      // AbortError: o pause() do pointerleave interrompeu um play()
      // ainda pendente (comum com a rede da Vercel, o vídeo demora a
      // carregar). Não é falha do preview — só ignora e deixa o
      // próximo hover tentar de novo.
      // NotAllowedError: bloqueio momentâneo de autoplay, idem.
      if (
        error instanceof DOMException &&
        (error.name === "AbortError" || error.name === "NotAllowedError")
      ) {
        return;
      }
      // demais erros (ex.: codec não suportado) são permanentes
      setNoPreview(true);
    }
  };

  const stopPreview = () => {
    const video = videoRef.current;
    if (!video) return;
    video.pause();
    if (video.readyState > 0) video.currentTime = 0;
  };

  return (
    <article className={`project-tile${noPreview ? " no-preview-video" : ""}`}>
      <button
        className="project-tile-button"
        type="button"
        id={`open-${project.id}`}
        aria-haspopup={onActivate ? undefined : "dialog"}
        aria-controls={onActivate ? undefined : `${project.id}-details`}
        aria-label={actionLabel ?? `Ver detalhes do ${project.title}`}
        onClick={(e) => {
          stopPreview();
          if (onActivate) onActivate(project, e.currentTarget);
          else onOpen(project, e.currentTarget);
        }}
        onDoubleClick={
          onDoubleActivate
            ? (e) => onDoubleActivate(project, e.currentTarget)
            : undefined
        }
        onPointerEnter={() => void playPreview()}
        onPointerLeave={stopPreview}
      >
        <span className="project-tile-media">
          <img className="project-tile-image" src={assetUrl(project.cover)} alt="" loading="lazy" />
          {project.previewVideo && (
            // poster e a capa (imagem), o video so carrega no hover
            <video
              ref={videoRef}
              className="project-tile-video"
              poster={assetUrl(project.cover)}
              muted
              loop
              autoPlay
              playsInline
              tabIndex={-1}
              onError={handlePreviewError}
            />
          )}
          <span className="project-tile-shade" />
          <span className="project-tile-number">{numero}</span>
          <span className="project-tile-hint" aria-hidden="true">
            {hint}
          </span>
          <span className="project-tile-copy">
            <span className="project-tile-title">{project.title}</span>
            <span className="project-tile-summary">{t(project.summary)}</span>
          </span>
        </span>
      </button>
    </article>
  );
}
