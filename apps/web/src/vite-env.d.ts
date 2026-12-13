/// <reference types="vite/client" />

declare module "vanilla-tilt" {
  interface TiltOptions {
    max?: number;
    perspective?: number;
    scale?: number;
    speed?: number;
    transition?: boolean;
    glare?: boolean;
    "max-glare"?: number;
    gyroscope?: boolean;
  }
  interface VanillaTilt {
    init(elements: NodeListOf<Element> | Element[], options?: TiltOptions): void;
    destroy?: (elements: NodeListOf<Element> | Element[]) => void;
  }
  const VanillaTilt: VanillaTilt;
  export default VanillaTilt;
}

interface ItchApi {
  attachBuyButton(el: HTMLElement, opts: { user: string; game: string }): void;
}

interface Window {
  Itch?: ItchApi;
}
