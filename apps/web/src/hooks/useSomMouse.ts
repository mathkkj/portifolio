
import { useEffect, useState } from "react";

interface MouseSoundOptions {
  src?: string;
  volume?: number;
}

export function useMouseSound({
  src = "/assets/audio/mouse_click.wav",
  volume = 0.25,
}: MouseSoundOptions = {}) {
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    if (!enabled) return;

    const audio = new Audio(src);
    audio.preload = "auto";
    audio.volume = Math.max(0, Math.min(1, volume));

    function handleMouseClick() {
      audio.currentTime = 0;
      audio.play().catch(() => {});
    }

    document.addEventListener("mousedown", handleMouseClick);

    return () => {
      document.removeEventListener("mousedown", handleMouseClick);
      audio.pause();
    };
  }, [enabled, src, volume]);

  return {
    enabled,
    setEnabled,
  };
}
