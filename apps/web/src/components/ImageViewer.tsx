import { useEffect, useRef } from "react";

export interface ViewerImage {
  src: string;
  alt: string;
}

interface Props {
  image: ViewerImage | null;
  onClose: () => void;
}

export default function ImageViewer({ image, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (image && !dialog.open) dialog.showModal();
    if (!image && dialog.open) dialog.close();
  }, [image]);

  return (
    <dialog
      ref={dialogRef}
      id="image-viewer"
      className="image-viewer"
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      onClose={onClose}
    >
      <button className="image-viewer-close" type="button" aria-label="Fechar imagem" onClick={onClose}>
        ×
      </button>
      {image && <img className="image-viewer-image" src={image.src} alt={image.alt} />}
    </dialog>
  );
}
