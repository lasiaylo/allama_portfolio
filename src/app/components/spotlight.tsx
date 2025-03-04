"use client";

import { animated, useSpring } from "react-spring";
import React, { useEffect, useRef } from "react";
import { Position } from "@/app/components/scatter";
import { getHoverBound, useHover } from "@/app/stores";
import { isHashSet, useHash } from "@/app/hooks/useHashPage";
import { to, easings, AnimationConfig } from "@react-spring/core";

// const NICE = "255, 254, 248";
const COLOR = `255, 254, 248`;
const BIG_SIZE = 120;
const SIZE = 40;

const WHITE = [255, 254, 248];
const BLACK = [0, 0, 0];

const CONFIG = {
  mass: 3,
  tension: 100,
  friction: 25,
  clamp: false,
  precision: 0.01,
  velocity: 0,
};

const FAST = {
  mass: 1,
  tension: 10,
  friction: 0,
  clamp: true,
};

const EASE = {
  easing: easings.easeInCubic,
  duration: 500,
  clamp: true,
};

// @ts-ignore
function config(cfg) {
  return (key: string) => {
    return key === "color" ? EASE : cfg;
  };
}

export function Spotlight() {
  function getPos(xPos: number, yPos: number) {
    const offsetBound = offset.current?.getBoundingClientRect();
    return {
      x: xPos - (offsetBound?.x ?? 0),
      y: yPos - (offsetBound?.y ?? 0),
    };
  }

  const { id } = useHover();
  const bound = getHoverBound(id);
  const hashSet = isHashSet(useHash());
  const offset = useRef<Element>(null);
  const isExpand = useRef(false);

  const [{ x, y, size, color }, api] = useSpring(
    () => ({
      x: 0,
      y: 0,
      size: 40,
      color: WHITE,
      config: CONFIG,
    }),
    [CONFIG],
  );

  useEffect(() => {
    const updateMousePos = (e: MouseEvent) => {
      let pos, size;
      const { clientX, clientY } = e;
      if (bound) {
        const { x, y, width, height } = bound;
        const [centerX, centerY] = [x + width / 2, y + height / 2];
        const isInBounds = IsInBounds({ x: clientX, y: clientY }, bound);
        pos = getPos(
          isInBounds ? centerX + (clientX - centerX) / 4 : centerX,
          isInBounds ? centerY + (clientY - centerY) / 4 : centerY,
        );
        size = BIG_SIZE;
      } else {
        pos = getPos(clientX, clientY);
        size = SIZE;
      }
      api.start({ ...pos, size, color: WHITE, config: config(CONFIG) });
    };
    if (hashSet) {
      api.start({
        to: async (next) => {
          await next({
            size: 0,
            color: BLACK,
            config: config(FAST),
          });
          isExpand.current = true;
          await next({
            ...getPos(window.innerWidth / 2, window.innerHeight / 2),
            size: 60,
            config: config(CONFIG),
          });
        },
      });
    } else {
      isExpand.current = false;
      window.addEventListener("mousemove", updateMousePos);
    }
    return () => {
      window.removeEventListener("mousemove", updateMousePos);
    };
  }, [api, bound, hashSet]);

  return (
    <animated.div
      // @ts-ignore
      ref={offset}
      className={"spotlight no-select"}
      style={{
        background: to([x, y, size, color], (x, y, size, color) => {
          const rgb = `${color[0]}, ${color[1]}, ${color[2]}`;
          return !isExpand.current
            ? `radial-gradient(${size}px circle at ${x}px ${y}px, rgba(${rgb},0), rgba(${rgb},0.2) 85%, rgba(${rgb})`
            : `radial-gradient(ellipse at center, rgb(${COLOR}), rgb(${BLACK})${size}%)`;
        }),
      }}
    />
  );
}

// `radial-gradient(${size}px circle at ${x}px ${y}px, rgba(${rgb},0), rgba(${rgb},0.2) 85%, rgba(${rgb})`
// : `radial-gradient(ellipse at center, rgb(${COLOR}), rgb(0, 0, 0)${size}%)`;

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
