import { useRef, useState } from "react";
import { A11y, EffectCoverflow } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { SwiperClass } from "swiper/react";
import { projectNumber } from "@portifolio/shared";
import type { Project } from "@portifolio/shared";
import { useLocale } from "../context/LocaleContext";
import ProjectCard from "./ProjectCard";
import "swiper/css";
import "swiper/css/a11y";

interface Props {
  projects: Project[];
  onOpen: (project: Project, trigger: HTMLElement) => void;
}

export default function WebProjectCarousel({ projects, onOpen }: Props) {
  const { t } = useLocale();
  const [activeIndex, setActiveIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(projects.length > 1);
  const swiperRef = useRef<SwiperClass | null>(null);
  const multi = projects.length > 1;

  const syncNavigation = (swiper: SwiperClass) => {
    setActiveIndex(swiper.realIndex);
    setCanPrev(!swiper.isBeginning);
    setCanNext(!swiper.isEnd);
  };

  const goTo = (index: number) => {
    swiperRef.current?.slideTo(index);
  };

  const activateSlide = (project: Project, trigger: HTMLElement, index: number) => {
    if (index === activeIndex) onOpen(project, trigger);
    else goTo(index);
  };

  if (projects.length === 0) return null;

  return (
    <div className="web-carousel">
      {multi && (
        <div className="web-carousel__toolbar">
          <span className="web-carousel__counter" aria-live="polite">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(projects.length).padStart(2, "0")}
          </span>
        </div>
      )}

      <Swiper
        className={`web-carousel__swiper${multi ? "" : " web-carousel__swiper--single"}`}
        modules={[A11y, EffectCoverflow]}
        // Coverflow centrado: a largura de cada slide vem do CSS
        // (.web-carousel__slide), com slidesPerView em modo automatico.
        effect="coverflow"
        coverflowEffect={{
          rotate: 40,
          // Sem stretch negativo: os vizinhos nao sao puxados para baixo
          // do slide ativo. Com o projeto recem-centralizado pelo clique,
          // os cantos superiores ficam separados em vez de apertados.
          stretch: "0%",
          depth: 190,
          modifier: 1,
          scale: 0.9,
          slideShadows: false,
        }}
        grabCursor
        centeredSlides
        slidesPerView="auto"
        spaceBetween={multi ? 20 : 0}
        breakpoints={{
          0: { spaceBetween: 16 },
          561: { spaceBetween: 26 },
          900: { spaceBetween: 36 },
        }}
        speed={650}
        slideToClickedSlide={false}
        a11y
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
          syncNavigation(swiper);
        }}
        onSlideChange={syncNavigation}
        onResize={syncNavigation}
      >
        {projects.map((project, index) => (
          <SwiperSlide key={project.id} className="web-carousel__slide">
            <ProjectCard
              project={project}
              numero={projectNumber(project)}
              onOpen={onOpen}
              onActivate={(p, trigger) => activateSlide(p, trigger, index)}
              onDoubleActivate={onOpen}
              actionLabel={
                index === activeIndex
                  ? t({
                      pt: `Ver detalhes do projeto ${project.title}`,
                      en: `View details of project ${project.title}`,
                    })
                  : t({
                      pt: `Ir para o projeto ${project.title} no carrossel`,
                      en: `Go to project ${project.title} in the carousel`,
                    })
              }
            />
          </SwiperSlide>
        ))}
      </Swiper>

      {multi && (
        <div className="web-carousel__controls">
          <button
            type="button"
            className="web-carousel__nav-button"
            disabled={!canPrev}
            onClick={() => swiperRef.current?.slidePrev()}
            aria-label={t({ pt: "Projeto anterior", en: "Previous project" })}
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              focusable="false"
            >
              <path
                d="M15 5l-7 7 7 7"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <div className="web-carousel__dots">
            {projects.map((project, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={project.id}
                  type="button"
                  className={`web-carousel__dot${isActive ? " is-active" : ""}`}
                  onClick={() => goTo(index)}
                  aria-label={t({
                    pt: `Ir para o projeto ${project.title}`,
                    en: `Go to project ${project.title}`,
                  })}
                  aria-current={isActive || undefined}
                />
              );
            })}
          </div>

          <button
            type="button"
            className="web-carousel__nav-button"
            disabled={!canNext}
            onClick={() => swiperRef.current?.slideNext()}
            aria-label={t({ pt: "Próximo projeto", en: "Next project" })}
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              focusable="false"
            >
              <path
                d="M9 5l7 7-7 7"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
