import useMousePosition from "@/app/hooks/useMousePosition";
import { animated, useSpring } from "react-spring";
import React, { useEffect } from "react";

// const NICE = "255, 254, 248";
const COLOR = `255, 254, 248`;
const SIZE = 40;

export function Spotlight() {
  const config = {
    mass: 1,
    tension: 170,
    friction: 26,
    clamp: false,
    precision: 0.01,
    velocity: 0,
  };
  const [{ pos }, api] = useSpring(() => ({ pos: [0, 0], config }), [config]);

  useEffect(() => {
    const updateMousePos = (e: MouseEvent) => {
      api.start({
        pos: [e.clientX, e.clientY],
      });
    };
    window.addEventListener("mousemove", updateMousePos);
    return () => {
      window.removeEventListener("mousemove", updateMousePos);
    };
  });
  return (
    <animated.div
      className={"debug-green spotlight no-select"}
      style={{
        background: pos.to(
          (x, y) =>
            `radial-gradient(${SIZE}px circle at ${x}px ${y}px, rgba(${COLOR},0), rgba(${COLOR},0.3) 85%, rgba(${COLOR},1)`,
        ),
      }}
    />
  );
}
