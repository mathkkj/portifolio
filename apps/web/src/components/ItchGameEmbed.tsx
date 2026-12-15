
import { useState } from "react";
import { useLocale } from "../context/LocaleContext";

interface ItchGameEmbedProps {
  src: string;
  title: string;
  previewVideo?: string;
  aspectRatio?: string;
}

export default function ItchGameEmbed({
  src,
  title,
  previewVideo,
  aspectRatio = "16 / 9",
}: ItchGameEmbedProps) {
  const { t } = useLocale();
  const [isPlaying, setIsPlaying] = useState(false);

  // Preview e iframe usam a mesma proporcao (16/9 por padrao):
  // a previa nao vira uma faixa esticada e nao ha salto de altura
  // ao trocar o video de fundo pelo jogo.
  return (
    <section className="itch-game">
      {!isPlaying ? (
        <div className="itch-game__preview" style={{ aspectRatio }}>
          {previewVideo && (
            <video
              className="itch-game__preview-video"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-hidden="true"
            >
              <source src={previewVideo} type="video/mp4" />
            </video>
          )}

          <div className="itch-game__meta">
            <span>
              {t({
                pt: "BUILD PARA NAVEGADOR",
                en: "BROWSER BUILD",
              })}
            </span>

            <span>HTML5 / ITCH.IO</span>
          </div>

          <div className="itch-game__main">
            <div className="itch-game__details">
              <h4>{title}</h4>

              <p>
                {t({
                  pt: "Versão executável diretamente no navegador.",
                  en: "Playable version running directly in the browser.",
                })}
              </p>
            </div>

            <button
              type="button"
              className="itch-game__play"
              onClick={() => setIsPlaying(true)}
            >
              <span aria-hidden="true">▶</span>

              {t({
                pt: "Executar jogo",
                en: "Run game",
              })}

              <span
                className="itch-game__arrow"
                aria-hidden="true"
              >
                ↗
              </span>
            </button>
          </div>
        </div>
      ) : (
        <div
          className="itch-game__frame"
          style={{ aspectRatio }}
        >
          <iframe
            src={src}
            title={t({
              pt: `Jogar ${title}`,
              en: `Play ${title}`,
            })}
            allow="autoplay; fullscreen; gamepad"
            allowFullScreen
          />
        </div>
      )}

      <aside className="itch-game__notice">
        <span>
          {t({
            pt: "COMPATIBILIDADE",
            en: "COMPATIBILITY",
          })}
        </span>

        <p>
          {t({
            pt: "Recomendado jogar em um computador. No celular, alguns controles podem não funcionar corretamente.",
            en: "Playing on a computer is recommended. Some controls may not work properly on mobile devices.",
          })}
        </p>
      </aside>
    </section>
  );
}
