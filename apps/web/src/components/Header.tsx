import { useState } from "react";
import { useLocale } from "../context/LocaleContext";
import { assetUrl } from "../utils/assetUrl";

export default function Header() {
  const { t } = useLocale();
  const [open, setOpen] = useState(false);

  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a href="#inicio" className="site-brand">
          mathdev<span>.</span>
        </a>
        <button
          className="nav-toggle"
          type="button"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
        <nav className={`site-nav${open ? " is-open" : ""}`} id="main-nav">
          <a href={assetUrl("cv/matheus_cabral_cv.pdf")} download="Matheus_Cabral_CV.pdf" onClick={close}>
            {t({ pt: "Baixar CV", en: "Download CV" })}
          </a>
          <a href="#projetos" onClick={close}>
            {t({ pt: "Projetos", en: "Projects" })}
          </a>
          <a href="#sobre-mim" onClick={close}>
            {t({ pt: "Sobre mim", en: "About me" })}
          </a>
          <a href="#contato" className="nav-contact" onClick={close}>
            {t({ pt: "Contato", en: "Contact" })}
          </a>
        </nav>
      </div>
    </header>
  );
}
