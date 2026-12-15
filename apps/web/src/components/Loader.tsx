import { useEffect, useState } from "react";
import { useLocale } from "../context/LocaleContext";

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {

  const { t } = useLocale();
  const [progress, setProgress] = useState(0);
  const [hidden, setHidden] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const startedAt = performance.now();
    let finished = false;
    let fadeTimer: ReturnType<typeof setTimeout> | undefined;
    let removeTimer: ReturnType<typeof setTimeout> | undefined;
    let interval: ReturnType<typeof setInterval> | undefined;

    const finish = () => {
      if (finished) return;
      finished = true;

      setProgress(100);
      if (interval) clearInterval(interval);

      window.removeEventListener("load", onLoad);

      fadeTimer = setTimeout(() => setHidden(true), 250);

      removeTimer = setTimeout(() => {
        setGone(true);
        onComplete();
      }, 250 + 100);
    };

    // termina quando a pagina carregar (min. ~0,7s de tela) ou, no maximo, em 1,8s
    const onLoad = () => {
      const elapsed = performance.now() - startedAt;
      if (elapsed >= 700) finish();
    };

    interval = setInterval(() => {
      const elapsed = performance.now() - startedAt;
      setProgress(Math.min(100, Math.round((elapsed / 1800) * 100)));
      onLoad();
      if (elapsed >= 1800) finish();
    }, 50);

    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad);

    return () => {
      finished = true;
      if (interval) clearInterval(interval);
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
      window.removeEventListener("load", onLoad);
    };
  }, []);

  if (gone) return null;
  return (
    <div id="site-loader" className={hidden ? "loader-hidden" : undefined} aria-hidden={hidden}>
      <div className="loader-content">
        <h1 className="loader-logo">
          mathdev<span>.</span>
        </h1>
        <p>{t({ pt: "Carregando projetos...", en: "Loading projects..." })}</p>
        <div className="loader-bar">
          <div className="loader-progress" />
        </div>
        <span className="loader-percentage">{hidden ? "LOADING..." : `${progress}%`}</span>
      </div>
    </div>
  );
}
