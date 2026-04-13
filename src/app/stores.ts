import { create } from "zustand";

type HoverState = {
  slug?: string;
};

type BoundState = {
  bounds?: Record<string, Element>;
};

type SpotlightState = {
  onCanvas: boolean;
};

export const useHover = create<HoverState>(() => ({
  slug: "",
}));

export const useBounds = create<BoundState>(() => ({}));

export const useSpotlight = create<SpotlightState>(() => ({
  onCanvas: false,
}));

export function setHover(slug?: string) {
  useHover.setState(() => ({ slug }));
}

export function getHoverBound(id?: string) {
  return id ? useBounds.getState().bounds?.[id]?.getBoundingClientRect() : null;
}

export function setBounds(bounds?: Record<string, Element>) {
  useBounds.setState(() => ({ bounds }));
}

export function setSpotlight(onCanvas: boolean) {
  useSpotlight.setState(() => ({ onCanvas }));
}
