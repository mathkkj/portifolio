import { contactLinks } from "@portifolio/shared";
import { useLocale } from "../context/LocaleContext";
import { assetUrl } from "../utils/assetUrl";

interface Props {
  onImageView: (src: string, alt: string) => void;
}

export default function ContactSection({ onImageView }: Props) {
  const { t } = useLocale();
  const cardSrc = assetUrl("assets/documentos/cartao_de_visita.png");

  return (
    <section id="contato" className="contact-section scroll-reveal">
      <div className="contact-container scroll-reveal">
        <div className="contact-heading scroll-reveal">
          <span className="contact-label">{t({ pt: "CONTATO / 05", en: "CONTACT / 05" })}</span>
          <h2>{t({ pt: "Manda um zap", en: "Contact me" })}</h2>
          <p>{t({ pt: "Entre em contato comigo ou confira meus outros projetos.", en: "Get in touch with me or check out my other projects." })}</p>
        </div>

        <div className="contact-content scroll-reveal scroll-reveal--delay">
          <div className="contact-links">
            {contactLinks.map((link) => (
              <a
                key={link.numero}
                href={link.href}
                className="contact-item"
                {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                <span className="contact-number">{link.numero}</span>
                <div>
                  <span className="contact-type">{link.type}</span>
                  <strong>{link.label}</strong>
                </div>
                <span className="contact-arrow">↗</span>
              </a>
            ))}
          </div>

          <div className="contact-business-card">
            <div className="business-card-heading">
              <span>{t({ pt: "CARTÃO DE VISITAS / 06", en: "BUSINESS CARD / 06" })}</span>
              <span>↘</span>
            </div>
            <a
              href={cardSrc}
              className="business-card-preview"
              aria-label="Ampliar cartão de visitas"
              data-tilt
              onClick={(e) => {
                e.preventDefault();
                onImageView(cardSrc, "Cartão de visitas de Matheus Cabral");
              }}
            >
              <img src={cardSrc} alt="Cartão de visitas de Matheus Cabral" loading="lazy" />
            </a>
            <div className="business-card-footer">
              <span>
                {t({
                  pt: "se ficou ruim, é porque não sou designer (ainda).",
                  en: "If it looks bad, it's because I'm not a designer. (yet)",
                })}
              </span>
              <a href={cardSrc} download="matheus-cabral_cartao-de-visita.png">
                <span>{t({ pt: "Baixar cartão", en: "Download card" })}</span>
                <span>↓</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
