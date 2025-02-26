import { animated, useSpring } from "react-spring";
import React, { useEffect, useRef } from "react";

// const NICE = "255, 254, 248";
const COLOR = `255, 254, 248`;
const BIG_SIZE = 120;
const SIZE = 40;

const CONFIG = {
  mass: 3,
  tension: 100,
  friction: 25,
  clamp: false,
  precision: 0.01,
  velocity: 0,
};

export function Spotlight({
  hoverRef,
  isHovered,
}: {
  hoverRef: React.RefObject<Element>;
  isHovered: boolean;
}) {
  const offset = useRef<Element>(null);
  const lastPos = useRef([0, 0, 40]);

  const getPos = (x: number, y: number, size: number) => {
    const bound = offset.current?.getBoundingClientRect();
    return [x - (bound?.x ?? 0), y - (bound?.y ?? 0), size];
  };
  const [{ pos }, api] = useSpring(
    () => ({ pos: lastPos.current, CONFIG }),
    [CONFIG],
  );

  if (hoverRef.current) {
  }

  useEffect(() => {
    const updateMousePos = (e: MouseEvent) => {
      let pos;
      if (hoverRef.current) {
        const { x, y, width, height } =
          hoverRef.current?.getBoundingClientRect();
        pos = getPos(x + width / 2, y + height / 2, BIG_SIZE);
      } else {
        pos = getPos(e.clientX, e.clientY, SIZE);
      }

      api.start({ pos });
      lastPos.current = pos;
    };
    window.addEventListener("mousemove", updateMousePos);
    return () => {
      window.removeEventListener("mousemove", updateMousePos);
    };
  });
  return (
    <animated.div
      ref={offset}
      className={"spotlight no-select"}
      style={{
        background: pos.to(
          (x, y, s) =>
            `radial-gradient(${s}px circle at ${x}px ${y}px, rgba(${COLOR},0), rgba(${COLOR},0.3) 85%, rgba(${COLOR},1)`,
        ),
      }}
    />
  );
}

// DEBUG Circle
// `radial-gradient(${s}px circle at ${x}px ${y}px, rgba(255, 0, 0, 1), rgba(${COLOR},0) 1%`,

//
