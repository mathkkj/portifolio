import type { MouseEvent } from "react";
import { useState } from "react";
import { useLocale } from "../context/LocaleContext";
import { assetUrl } from "../utils/assetUrl";

export default function Header() {
  const { t } = useLocale();
  const [open, setOpen] = useState(false);

  const close = () => setOpen(false);

  // Scrollo manual para a ancora: o topo da secao nao serve, porque cada
  // secao tem um padding-top diferente (65/100/120px) e o titulo acabava
  // parando muito (ou pouco) abaixo do header fixo. Em vez disso, alinho
  // o rotulo/titulo da secao logo abaixo do header, em qualquer tela.
  const goTo = (event: MouseEvent, id: string) => {
    event.preventDefault();
    close();
    const target = document.getElementById(id);
    if (!target) return;

    const headerHeight =
      document.querySelector(".site-header")?.getBoundingClientRect().height ?? 72;
    const gapBelowHeader = 24;

    let top: number;
    if (id === "inicio") {
      top = 0;
    } else {
      const anchor =
        target.querySelector('[class$="label"]') ??
        target.querySelector("h2") ??
        target;
      top =
        anchor.getBoundingClientRect().top +
        window.scrollY -
        headerHeight -
        gapBelowHeader;
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({
      top: Math.max(top, 0),
      behavior: reducedMotion ? "auto" : "smooth",
    });
    window.history.pushState(null, "", `#${id}`);
  };

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a href="#inicio" className="site-brand" onClick={(e) => goTo(e, "inicio")}>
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
          <a href="#projetos" onClick={(e) => goTo(e, "projetos")}>
            {t({ pt: "Projetos", en: "Projects" })}
          </a>
          <a href="#sobre-mim" onClick={(e) => goTo(e, "sobre-mim")}>
            {t({ pt: "Sobre mim", en: "About me" })}
          </a>
          <a href="#contato" className="nav-contact" onClick={(e) => goTo(e, "contato")}>
            {t({ pt: "Contato", en: "Contact" })}
          </a>
        </nav>
      </div>
    </header>
  );
}
