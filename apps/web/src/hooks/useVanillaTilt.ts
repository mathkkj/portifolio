import { useEffect } from "react";
import VanillaTilt from "vanilla-tilt";

/** aplica VanillaTilt em todos os [data-tilt] (equivalente ao init global antigo) */
export function useVanillaTilt() {
  useEffect(() => {
    const elements = document.querySelectorAll("[data-tilt]");
    if (!elements.length) return;
    VanillaTilt.init(elements, {
      max: 8,
      perspective: 1000,
      scale: 1.03,
      speed: 500,
      transition: true,
      glare: true,
      "max-glare": 0.15,
      gyroscope: false,
    });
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
