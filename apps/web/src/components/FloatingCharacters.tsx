import { useEffect, useMemo, useRef, useState } from "react";
import { orbitIcons } from "@portifolio/shared";
import type { OrbitIcon } from "@portifolio/shared";
import { prefersReducedMotion } from "../hooks/useReducedMotion";
import { assetUrl } from "../utils/assetUrl";

function playOrbit(icons: OrbitIcon[]) {
  return icons.map((item, index) => {
    const total = icons.length;
    // angulos padrao: primeiro icone no topo, resto igualmente espacado, sem jitter
    const angle = (((360 / total) * index - 90) * Math.PI) / 180;
    const distance = 43;
    return {
      ...item,
      left: `${50 + Math.cos(angle) * distance}%`,
      top: `${50 + Math.sin(angle) * distance}%`,
    };
  });
}

function OrbitIcons({ id, icons }: { id: string; icons: OrbitIcon[] }) {
  const placed = useMemo(() => playOrbit(icons), [icons]);
  const [failed, setFailed] = useState<Set<string>>(new Set());
  return (
    <div className="orbit-icons scroll-reveal" id={id}>
      {placed
        .filter((item) => !failed.has(item.icone))
        .map((item) => (
          <span
            key={item.icone}
            className={`orbit-icon${item.fundo ? " orbit-icon-com-fundo" : ""}`}
            title={item.nome}
            style={{ left: item.left, top: item.top }}
          >
            <img 
              src={`https://api.iconify.design/${item.icone.replace(":", "/")}.svg?color=%23${item.cor}`}
              alt=""
              draggable={false}
              onError={() => setFailed((prev) => new Set(prev).add(item.icone))}
            />
          </span>
        ))}
    </div>
  );
}

interface CharacterProps {
  className: string;
  orbitId: string;
  icons: OrbitIcon[];
  src: string;
  depth: number;
  registerRef: (el: HTMLDivElement | null) => void;
}

function FloatingCharacter({ className, orbitId, icons, src, depth, registerRef }: CharacterProps) {
  const [clicking, setClicking] = useState(false);
  const [highlighted, setHighlighted] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const replayClick = () => {
    setClicking(false);
    // reflow forcado reinicia a animacao (equivalente ao void offsetWidth antigo)
    requestAnimationFrame(() => setClicking(true));
  };

  // soltar o toque (ou o navegador cancelar o gesto porque virou rolagem)
  const endPress = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setHighlighted(false), 900);
  };

  return (
    <div
      ref={registerRef}
      className={`floating-character ${className}${highlighted ? " is-highlighted" : ""}`}
      data-tilt
      data-depth={depth}
      onPointerDown={() => {
        clearTimeout(timer.current);
        setHighlighted(true);
        replayClick();
      }}
      onPointerUp={endPress}
      onPointerCancel={endPress}
      onAnimationEnd={(e) => {
        if (e.animationName === "character-click") setClicking(false);
      }}
    >
      <OrbitIcons id={orbitId} icons={icons} />
      <img src={src} alt="" draggable={false} className={clicking ? "click-tween" : undefined} />
    </div>
  );
}

export default function FloatingCharacters() {
  const refs = useRef<Array<HTMLDivElement | null>>([]);
    // divide metade/metade na ordem da lista (sem embaralhar)
  const halves = useMemo(() => {
      const half = Math.ceil(orbitIcons.length / 2);
      return [orbitIcons.slice(0, half), orbitIcons.slice(half)] as const;
  }, []);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let pending = false;
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || pending) return;
      pending = true;
      requestAnimationFrame(() => {
        const mouseX = (event.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
        const mouseY = (event.clientY - window.innerHeight / 2) / (window.innerHeight / 2);
        refs.current.forEach((el) => {
          if (!el) return;
          const depth = Number(el.dataset.depth) || 0.5;
          el.style.setProperty("--mouse-x", `${mouseX * 16 * depth}px`);
          el.style.setProperty("--mouse-y", `${mouseY * 16 * depth}px`);
        });
        pending = false;
      });
    };
    const onLeave = () => {
      refs.current.forEach((el) => {
        el?.style.setProperty("--mouse-x", "0px");
        el?.style.setProperty("--mouse-y", "0px");
      });
    };
    window.addEventListener("pointermove", onMove);
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  const register = (idx: number) => (el: HTMLDivElement | null) => {
    refs.current[idx] = el;
  };

  return (
    <div className="floating-characters scroll-reveal">
      <FloatingCharacter
        className="character-one"
        orbitId="orbit-web"
        icons={halves[0]}
        src={assetUrl("assets/desenhos/personagem-01.png")}
        depth={0.7}
        registerRef={register(0)}
      />
      <FloatingCharacter
        className="character-two"
        orbitId="orbit-games"
        icons={halves[1]}
        src={assetUrl("assets/desenhos/personagem-02.png")}
        depth={0.4}
        registerRef={register(1)}
      />
    </div>
  );
}
