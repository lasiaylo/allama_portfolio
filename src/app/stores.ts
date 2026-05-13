import { create } from "zustand";

type HoverState = {
  slug?: string;
  recentHovers: string[];
};

type BoundState = {
  bounds?: Record<string, Element>;
};

type SpotlightState = {
  onCanvas: boolean;
};

export const useHover = create<HoverState>(() => ({
  slug: "",
  recentHovers: [],
}));

export const useBounds = create<BoundState>(() => ({}));

export const useSpotlight = create<SpotlightState>(() => ({
  onCanvas: false,
}));

export function clearRecentHovers() {
  useHover.setState({ recentHovers: [] });
}

export function setHover(slug?: string) {
  useHover.setState((state) => {
    const recentHovers = slug
      ? [slug, ...state.recentHovers.filter((s) => s !== slug)].slice(0, 3)
      : state.recentHovers;
    return { slug, recentHovers };
  });
}

export function getHoverBound(id?: string) {
  return id ? useBounds.getState().bounds?.[id]?.getBoundingClientRect() : null;
}

export function setBounds(bounds?: Record<string, Element>) {
  useBounds.setState((state) => ({
    bounds: { ...state.bounds, ...bounds },
  }));
}
