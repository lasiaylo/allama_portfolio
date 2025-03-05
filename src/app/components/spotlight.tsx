"use client";

import { animated, useSpring } from "react-spring";
import React, { useEffect, useRef } from "react";
import { Position } from "@/app/components/scatter";
import { getHoverBound, useSpotlight, useHover } from "@/app/stores";
import { isHashSet, useHash } from "@/app/hooks/useHashPage";
import { easings, to } from "@react-spring/core";
import { TOP_OFFSET } from "@/app/components/detailedView";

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

const FASTEST = {
  mass: 1,
  tension: 50,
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

function getRandomPos() {
  return {
    x: Math.random() * (window.innerWidth / 2) + window.innerWidth / 4,
    y: Math.random() * (window.innerHeight / 2) + window.innerHeight / 4,
  };
}

enum SpotlightState {
  FOLLOW,
  VIGNETTE,
  HIDDEN,
}

const RAND_RANGE = 200;

export function Spotlight() {
  function getPos(xPos: number, yPos: number) {
    const offsetBound = offset.current?.getBoundingClientRect();
    return {
      x: xPos - (offsetBound?.x ?? 0),
      y: yPos - (offsetBound?.y ?? 0),
    };
  }

  const { hidden } = useSpotlight();
  const bound = getHoverBound(useHover().id);
  const hashSet = isHashSet(useHash());

  const offset = useRef<Element>(null);
  const state = useRef(SpotlightState.HIDDEN);
  const lastPos = useRef(getRandomPos());

  const [{ x, y, size, color }, api] = useSpring(
    () => ({
      ...lastPos.current,
      size: 40,
      color: WHITE,
      config: CONFIG,
      immediate: false,
    }),
    [CONFIG],
  );

  useEffect(() => {
    const updateMousePos = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      lastPos.current = { x: clientX, y: clientY };
      if (state.current !== SpotlightState.FOLLOW) return;
      let pos, size;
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
      api.start({
        ...pos,
        size,
        color: WHITE,
        immediate: false,
      });
    };

    window.addEventListener("mousemove", updateMousePos);
    return () => {
      window.removeEventListener("mousemove", updateMousePos);
    };
  }, [api, bound, hashSet, hidden]);

  useEffect(() => {
    if (hidden) {
      state.current = SpotlightState.HIDDEN;
      api.start({
        size: 0,
        color: WHITE,
        config: config(FASTEST),
      });
      return;
    }
    if (hashSet) {
      api.start({
        to: async (next) => {
          await next({
            size: 0,
            color: BLACK,
            config: config(FAST),
          });
          state.current = SpotlightState.VIGNETTE;
          await next({
            ...getPos(window.innerWidth / 2, window.innerHeight / 2),
            size: 400,
            config: config(CONFIG),
          });
        },
      });
      return;
    }
    const timeout = setTimeout(() => {
      api.set({
        x: lastPos.current.x - RAND_RANGE / 2 + Math.random() * RAND_RANGE,
        y: lastPos.current.y - RAND_RANGE / 2 + Math.random() * RAND_RANGE,
        size: 0,
      });
      api.start({
        ...getPos(lastPos.current.x, lastPos.current.y),
        color: WHITE,
        size: SIZE,
        config: config(CONFIG),
      });
      state.current = SpotlightState.FOLLOW;
    }, 350);

    return () => clearTimeout(timeout);
  }, [api, hashSet, hidden]);

  return (
    <>
      <animated.div
        // @ts-ignore
        ref={offset}
        className={"spotlight no-select"}
        style={{
          background: to([x, y, size, color], (x, y, size, [r, g, b]) => {
            // @ts-ignore
            const rgb = `${r}, ${g}, ${b}`;
            return state.current !== SpotlightState.VIGNETTE
              ? `radial-gradient(${size}px circle at ${x}px ${y}px, rgba(${rgb},0), rgba(${rgb},0.2) 85%, rgba(${rgb})`
              : `radial-gradient(ellipse at center calc(${TOP_OFFSET}vh + ${180}px), rgb(${COLOR}), rgb(${BLACK})${size}px)`;
          }),
        }}
      />
    </>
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
