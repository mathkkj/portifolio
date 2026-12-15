import { useEffect, useRef, useState } from "react";
import { skillGroups } from "@portifolio/shared";
import { useLocale } from "../context/LocaleContext";
import { assetUrl } from "../utils/assetUrl";

export default function AboutSection() {
  const { t } = useLocale();
  const [showPhoto, setShowPhoto] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);

  // reveal on scroll (antigo about.js)
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !("IntersectionObserver" in window)) return;
    section.classList.add("about-reveal-ready");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 },
    );
    [profileRef.current, skillsRef.current].forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="sobre-mim" className="about-section" ref={sectionRef}>
      <div className="about-container">
        <div className="about-profile" ref={profileRef}>
          <div className="about-heading">
            <span className="about-label">{t({ pt: "SOBRE / 03", en: "ABOUT / 03" })}</span>
            <h2>{t({ pt: "Sobre mim", en: "About me" })}</h2>
          </div>

          <div className="about-photo">
            <button
              className="about-photo-toggle"
              id="about-photo-toggle"
              type="button"
              aria-label={showPhoto ? "Mostrar meu desenho" : "Mostrar minha foto real"}
              aria-pressed={showPhoto}
              onClick={() => setShowPhoto((v) => !v)}
            >
              <img src={assetUrl("assets/sobre/desenho.png")} className={`about-photo-image${showPhoto ? "" : " is-active"}`} alt="Meu desenho" />
              <img src={assetUrl("assets/sobre/eu.jpg")} className={`about-photo-image${showPhoto ? " is-active" : ""}`} alt="Minha foto" />
            </button>
            <span className="about-photo-hint">
              {t({ pt: "Clique na imagem para alternar", en: "Click the image to switch" })}
            </span>
          </div>

          <div className="about-description">
            <h3>{t({ pt: "Opa, eu sou Matheus.", en: "Hey, I'm Matheus." })}</h3>
            <p>
              {t({
                pt: "Sou estudante concluinte do Ensino Médio integrado ao Técnico em Programação no CEJLL-NAVE, com experiência prática em desenvolvimento de jogos e aplicações web. Trabalho principalmente com programação, Game Design e sistemas de jogo, e também idealizo e lidero projetos, colaborando com equipes de diferentes áreas. Este portfólio reúne projetos que desenvolvi ao longo da minha formação e experimentos que continuo explorando.",
                en: "I'm in my final year of a high school program integrated with technical training in Programming at CEJLL-NAVE, with hands-on experience in game development and web applications. I mainly work with programming, Game Design, and game systems, while also coming up with and leading projects alongside cross-disciplinary teams. This portfolio brings together projects I've developed during my studies and experiments I'm still exploring.",
              })}
            </p>
          </div>
        </div>

        <div className="about-skills" ref={skillsRef}>
          <div className="about-heading">
            <span className="about-label">{t({ pt: "HABILIDADES / 04", en: "ABILITIES / 04" })}</span>
            <h2>Soft &amp; Hard Skills</h2>
          </div>

          {skillGroups.map((group) => (
            <div className="skill-group" key={group.numero}>
              <div className="skill-group-heading">
                <span className="skill-group-number">{group.numero}</span>
                <h3>{t(group.title)}</h3>
              </div>
              <div className={`skill-list${group.tools ? " skill-list-tools" : ""}`}>
                {group.items.map((item) => (
                  <span key={item.pt}>{t(item)}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
