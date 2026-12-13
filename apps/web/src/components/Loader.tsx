import { useEffect, useState } from "react";
import { useLocale } from "../context/LocaleContext";

export default function Loader() {
  const { t } = useLocale();
  const [hidden, setHidden] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    // mesma sequencia do loader antigo: pausa -> fade (0.8s no CSS) -> remove
    const fade = setTimeout(() => setHidden(true), 300);
    const remove = setTimeout(() => setGone(true), 300 + 850);
    return () => {
      clearTimeout(fade);
      clearTimeout(remove);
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
        <span className="loader-percentage">LOADING...</span>
      </div>
    </div>
  );
}
