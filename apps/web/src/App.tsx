import { useCallback, useEffect, useRef, useState } from "react";
import { projectNumber, projects } from "@portifolio/shared";
import type { Project } from "@portifolio/shared";
import { LocaleProvider } from "./context/LocaleContext";
import { useVanillaTilt } from "./hooks/useVanillaTilt";
import { initItchBuyButton } from "./services/itch";
import Loader from "./components/Loader";
import ParticlesBackground from "./components/ParticlesBackground";
import FloatingCharacters from "./components/FloatingCharacters";
import Header from "./components/Header";
import ProjectsSection from "./components/ProjectsSection";
import ProjectDialog from "./components/ProjectDialog";
import AboutSection from "./components/AboutSection";
import ContactSection from "./components/ContactSection";
import ImageViewer from "./components/ImageViewer";
import type { ViewerImage } from "./components/ImageViewer";
import { useMouseSound } from "./hooks/useSomMouse";
import { useScrollReveal } from "./hooks/useScrollReveal";




function Site() {
  const [selected, setSelected] = useState<Project | null>(null);
  const [viewerImage, setViewerImage] = useState<ViewerImage | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const { enabled, setEnabled } = useMouseSound();
  const [isLoading, setIsLoading] = useState(true);

  useVanillaTilt()
  useScrollReveal(!isLoading)
  

  useEffect(() => {
    initItchBuyButton();
  }, []);

  const openProject = useCallback((project: Project, trigger: HTMLElement) => {
    triggerRef.current = trigger;
    setSelected(project);
  }, []);

  const closeProject = useCallback(() => {
    setSelected(null);
    triggerRef.current?.focus();
  }, []);

  const openImage = useCallback((src: string, alt: string) => setViewerImage({ src, alt }), []);

  return (
    <>
      <button
        type="button"
        onClick={() => setEnabled((current) => !current)}
        aria-pressed={enabled}
      >
        {enabled ? "Desativar sons" : "Ativar sons"}
      </button>
      <Loader onComplete={() => setIsLoading(false)} />
      <ParticlesBackground />
      <FloatingCharacters />
      <Header />
      <main id="inicio">
        <ProjectsSection onOpen={openProject} />
        <AboutSection />
        <ContactSection onImageView={openImage} />
      </main>

      {projects.map((project) => (
        <ProjectDialog
          key={project.id}
          project={project}
          numero={projectNumber(project)}
          open={selected?.id === project.id}
          onClose={closeProject}
          onImageView={openImage}
        />
      ))}

      <ImageViewer image={viewerImage} onClose={() => setViewerImage(null)} />
    </>
  );
}

export default function App() {
  return (
    <LocaleProvider>
      <Site />
    </LocaleProvider>
  );
}
