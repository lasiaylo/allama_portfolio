import { animated, useSpring } from "react-spring";
import React, { useEffect, useRef } from "react";
import { Position } from "@/app/components/scatter";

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
      const { clientX, clientY } = e;
      let pos;
      let config;
      if (hoverRef.current) {
        const bound = hoverRef.current?.getBoundingClientRect();
        const { x, y, width, height } = bound;
        const centerX = x + width / 2;
        const centerY = y + height / 2;
        const isInBounds = IsInBounds({ x: clientX, y: clientY }, bound);
        pos = getPos(
          isInBounds ? centerX + (clientX - centerX) / 4 : centerX,
          isInBounds ? centerY + (clientY - centerY) / 4 : centerY,
          BIG_SIZE,
        );
      } else {
        pos = getPos(clientX, clientY, SIZE);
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

function IsInBounds(position: Position, domRect: DOMRect) {
  const [clientX, clientY] = [position.x, position.y];
  const { x, y, width, height } = domRect;
  return (
    clientX >= x &&
    clientX <= x + width &&
    clientY >= y &&
    clientY <= y + height
  );
}

// DEBUG Circle
// `radial-gradient(${s}px circle at ${x}px ${y}px, rgba(255, 0, 0, 1), rgba(${COLOR},0) 1%`,

//
