import { SCENES } from '../data/portfolio';

export const scrollState = {
  progress: 0,
  velocity: 0,
  mouseX: 0,
  mouseY: 0,
  activeSceneId: 'hero',
};

type Listener = (sceneId: string) => void;
const listeners = new Set<Listener>();

export function setScrollProgress(progress: number, velocity = 0) {
  scrollState.progress = Math.max(0, Math.min(1, progress));
  scrollState.velocity = velocity;

  const matched =
    SCENES.find((s, idx) => {
      if (idx === SCENES.length - 1) return scrollState.progress >= s.scrollStart;
      return scrollState.progress >= s.scrollStart && scrollState.progress < s.scrollEnd;
    }) ?? SCENES[0];

  if (matched.id !== scrollState.activeSceneId) {
    scrollState.activeSceneId = matched.id;
    listeners.forEach((fn) => fn(matched.id));
  }
}

export function subscribeActiveScene(fn: Listener): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
