import { useEffect } from "react";

export function useScrollReveal(enabled: boolean) {
  // Prepara os elementos desde o início da página.
  useEffect(() => {
    document.documentElement.classList.add("scroll-reveal-ready");

    return () => {
      document.documentElement.classList.remove("scroll-reveal-ready");
    };
  }, []);

  // Inicia a observação somente depois do Loader.
  useEffect(() => {
    if (!enabled) return;

    const elements = document.querySelectorAll<HTMLElement>(".scroll-reveal");

    if (!elements.length) return;

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => {
        element.classList.add("is-visible");
      });

      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.05,
      }
    );

    // Aguarda dois quadros para garantir que o estado inicial
    // de opacidade e posição seja aplicado antes da revelação.
    let secondFrame = 0;

    const frame = requestAnimationFrame(() => {
      elements.forEach((element) => observer.observe(element));
    });

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [enabled]);
}