import { create } from "zustand";

type HoverState = {
  id?: string;
};

type BoundState = {
  bounds?: Record<string, Element>;
};

export const useHover = create<HoverState>((set) => ({
  id: "",
}));

export const useBounds = create<BoundState>(() => ({}));

export function setHoverId(id?: string) {
  useHover.setState(() => ({ id }));
}

export function getHoverBound(id?: string) {
  return id ? useBounds.getState().bounds?.[id]?.getBoundingClientRect() : null;
}

export function setBounds(bounds?: Record<string, Element>) {
  useBounds.setState(() => ({ bounds }));
}
