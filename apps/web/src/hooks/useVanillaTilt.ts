import { useEffect } from "react";
import VanillaTilt from "vanilla-tilt";

/** aplica VanillaTilt em todos os [data-tilt] (equivalente ao init global antigo) */
export function useVanillaTilt() {
  useEffect(() => {
    // em tela de toque o tilt nao funciona direito e fazia a imagem se
    // mexer estranho no meio da rolagem; so inicializa com mouse de verdade
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const baseOptions = {
      max: 8,
      perspective: 1000,
      scale: 1.03,
      speed: 500,
      transition: true,
      "max-glare": 0.15,
      gyroscope: false,
    };

    // elementos comuns (fotos/cards retangulares): glare ligado
    const normal = document.querySelectorAll("[data-tilt]:not(.floating-character)");
    if (normal.length) VanillaTilt.init(normal, { ...baseOptions, glare: true });

    // personagens: sem glare — ele desenhava um retangulo sobre o PNG
    // transparente; a sombra deles vem de drop-shadow na <img> (personagem.css)
    const characters = document.querySelectorAll(".floating-character[data-tilt]");
    if (characters.length) VanillaTilt.init(characters, { ...baseOptions, glare: false });

    const elements = document.querySelectorAll("[data-tilt]");
    if (!elements.length) return;
    return () => {
      // limpeza defensiva: tilt e apenas decorativo, nunca deve derrubar a pagina
      try {
        if (typeof VanillaTilt.destroy === "function") {
          VanillaTilt.destroy(elements);
        } else {
          elements.forEach((el) => {
            const inst = (el as HTMLElement & { vanillaTilt?: { destroy?: () => void } }).vanillaTilt;
            inst?.destroy?.();
          });
        }
      } catch {
        /* ignora: sem tilt o site continua funcionando */
      }
    };
  }, []);
}
