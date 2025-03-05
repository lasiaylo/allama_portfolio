import { create } from "zustand";

type HoverState = {
  id?: string;
};

type BoundState = {
  bounds?: Record<string, Element>;
};

type SpotlightState = {
  hidden: boolean;
};

export const useHover = create<HoverState>(() => ({
  id: "",
}));

export const useBounds = create<BoundState>(() => ({}));

export const useSpotlight = create<SpotlightState>(() => ({
  hidden: false,
}));

export function setHover(id?: string) {
  useHover.setState(() => ({ id }));
}

export function getHoverBound(id?: string) {
  return id ? useBounds.getState().bounds?.[id]?.getBoundingClientRect() : null;
}

export function setBounds(bounds?: Record<string, Element>) {
  useBounds.setState(() => ({ bounds }));
}

export function setSpotlight(hidden: boolean) {
  console.log(hidden);
  useSpotlight.setState(() => ({ hidden }));
}
