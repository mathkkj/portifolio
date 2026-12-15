import { useEffect, useRef, useState } from "react";
import type { Project, ProjectLinkKind, ProjectStats } from "@portifolio/shared";
import { useLocale } from "../context/LocaleContext";
import { fetchProjectStats } from "../services/statsService";
import { prefersReducedMotion } from "../hooks/useReducedMotion";
import ProjectChart from "./ProjectChart";
import { assetUrl } from "../utils/assetUrl";
import ItchGameEmbed from "./ItchGameEmbed";

interface Props {
  project: Project & { itchEmbedUrl?: string };
  /** numero exibido (01, 02...), unico no site inteiro (ver projectNumber) */
  numero: string;
  open: boolean;
  onClose: () => void;
  onImageView: (src: string, alt: string) => void;
}

// Um icone por ProjectLinkKind: tipo Record garante que nenhum tipo
// de link fique sem icone ao ser adicionado em types.ts.
const LINK_ICONS: Record<ProjectLinkKind, string> = {
  github: "https://cdn.simpleicons.org/github/a6e8ba",
  itch: "https://cdn.simpleicons.org/itchdotio/a6e8ba",
  // "web" nao e uma marca, entao nao esta no Simple Icons:
  // globo mdi:web via Iconify (mesmo padrao de FloatingCharacters),
  // na mesma cor dos demais icones.
  web: "https://api.iconify.design/mdi/web.svg?color=%23a6e8ba",
};



export default function ProjectDialog({ project, numero, open, onClose, onImageView }: Props) {
  const { t, locale } = useLocale();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [stats, setStats] = useState<ProjectStats | null>(null);
  const [closing, setClosing] = useState(false);
  const closingTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // abrir/fechar controlado pelo estado do App (selected project)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.classList.remove("is-closing");
      dialog.showModal();
      requestAnimationFrame(() => requestAnimationFrame(() => dialog.classList.add("is-visible")));
    } else if (!open && dialog.open) {
      dialog.classList.remove("is-visible");
      dialog.close();
    }
  }, [open]);

  // estatísticas ao abrir (API do Express ou fallback estático)
  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    fetchProjectStats(project, locale)
      .then((s) => {
        if (!cancelled) setStats(s);
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [open, project, locale]);

  const closeAnimated = () => {
    const dialog = dialogRef.current;
    if (!dialog?.open || closing) return;
    dialog.classList.remove("is-visible");
    dialog.classList.add("is-closing");
    setClosing(true);
    const duration = prefersReducedMotion() ? 0 : 450;
    closingTimer.current = setTimeout(() => {
      dialog.close();
      dialog.classList.remove("is-closing");
      setClosing(false);
      onClose();
    }, duration);
  };

  useEffect(() => () => clearTimeout(closingTimer.current), []);

  const fmtDownloads =
    stats?.downloads != null
      ? new Intl.NumberFormat(locale === "en" ? "en-US" : "pt-BR").format(stats.downloads)
      : "—";

  return (
    <dialog
      ref={dialogRef}
      id={`${project.id}-details`}
      className="project-dialog"
      aria-labelledby={`${project.id}-title`}
      onCancel={(e) => {
        e.preventDefault();
        closeAnimated();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) closeAnimated();
      }}
      onClose={() => {
        dialogRef.current
          ?.querySelectorAll("video")
          .forEach((v) => {
            v.pause();
            if (v.readyState > 0) v.currentTime = 0;
          });
      }}
    >
      <div className="project-dialog-content">
        <button className="project-dialog-close" type="button" aria-label="Fechar detalhes" onClick={closeAnimated}>
          ×
        </button>

        <div className="project-dialog-heading">
          <span className="projects-label">PROJETO / {numero}</span>
          <h2 id={`${project.id}-title`}>{project.title}</h2>
          <p>{t(project.description)}</p>

          {project.links.length > 0 && (
            <div className="project-actions">
              {project.links.map((link) => (
                <a
                  key={link.url}
                  id={link.kind === "itch" && project.id === "rogue-nave" ? "rogue-nave-itch" : undefined}
                  className="project-link"
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img className="project-link-icon" src={LINK_ICONS[link.kind]} alt="" aria-hidden="true" />
                  <span>{t(link.label)}</span>
                  <span className="project-arrow">↗</span>
                </a>
              ))}
            </div>
          )}
        </div>

{open && project.itchEmbedUrl && (
  <section className="project-dialog__playable">
    <div className="project-media-heading">
      <div>
        <span className="projects-label">
          PLAY
        </span>

        <h3>
          {t({
            pt: "Versão para navegador",
            en: "Browser version",
          })}
        </h3>
      </div>
    </div>

    <ItchGameEmbed
      src={project.itchEmbedUrl}
      title={project.title}
      previewVideo={
        project.previewVideo
          ? assetUrl(project.previewVideo)
          : undefined
      }
      aspectRatio="16 / 9"
    />
  </section>
)}

        <section className="project-media-section">
          <div className="project-media-heading">
            <div>
              <span className="projects-label">MEDIA</span>
              <h3>{t({ pt: "Galeria de imagens", en: "Image gallery" })}</h3>
            </div>
          </div>
          <div className="project-media-grid">
            {project.gallery.map((item) => {
              const src = assetUrl(item.src);
              return (
                <figure key={item.src} className="project-media-item" data-tilt>
                  {item.type === "video" ? (
                    <video controls playsInline preload="metadata">
                      <source src={src} type="video/mp4" />
                      Seu navegador não suporta vídeos.
                    </video>
                  ) : (
                    <a
                      href={src}
                      onClick={(e) => {
                        e.preventDefault();
                        onImageView(src, item.alt);
                      }}
                    >
                      <img src={src} alt={item.alt} loading="lazy" />
                    </a>
                  )}
                  <figcaption>{t(item.caption)}</figcaption>
                </figure>
              );
            })}
          </div>
        </section>

        <div className="project-tags">
          {project.tags.map((tag) => (
            <span key={tag.pt}>{t(tag)}</span>
          ))}
        </div>

        <div className="project-stats" data-project-stats={project.id}>
          <div className="project-stat">
            <span className="stat-symbol">&lt;/&gt;</span>
            <div>
              <strong>{stats?.commits ?? "—"}</strong>
              <span>commits</span>
            </div>
          </div>
          {project.category === "games" && (
          <div className="project-stat">
            <span className="stat-symbol">↓</span>
            <div>
              <strong>{fmtDownloads}</strong>
              <span>{t({ pt: "downloads no itch.io", en: "itch.io downloads" })}</span>
            </div>
          </div>
          )}
        </div>

        {project.github && (
          <div className="project-chart" data-project-chart={project.id}>
            <div className="project-chart-heading">
              <h4>{t({ pt: "Atividade no GitHub", en: "GitHub activity" })}</h4>
              <span>{t({ pt: "Distribuição dos últimos 100 commits", en: "Distribution of the latest 100 commits" })}</span>
            </div>
            <div className="project-chart-container">
              <ProjectChart stats={stats} active={open} />
            </div>
          </div>
        )}
      </div>
    </dialog>
    
  );
}
