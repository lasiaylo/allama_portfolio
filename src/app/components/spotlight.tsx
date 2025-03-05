"use client";

import { animated, useSpring } from "react-spring";
import React, { useCallback, useEffect, useRef } from "react";
import { Position } from "@/app/components/scatter";
import { getHoverBound, useHover, useSpotlight } from "@/app/stores";
import { isHashSet, useHash } from "@/app/hooks/useHashPage";
import { easings, to } from "@react-spring/core";
import { TOP_OFFSET } from "@/app/components/detailedView";

// const NICE = "255, 254, 248";
const COLOR = `255, 254, 248`;
const BIG_SIZE = 120;
const SIZE = 40;

const WHITE = [255, 254, 248];
const BLACK = [0, 0, 0];

const SLOW = {
  mass: 1,
  tension: 80,
  friction: 25,
  clamp: false,
  precision: 0.01,
};

const NORMAL = {
  mass: 3,
  tension: 100,
  friction: 25,
  clamp: false,
  precision: 0.01,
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
  if (typeof window === "undefined") return { x: 0, y: 0 };
  return {
    x: Math.random() * (window.innerWidth / 2) + window.innerWidth / 4,
    y: Math.random() * (window.innerHeight / 2) + window.innerHeight / 4,
  };
}

enum SpotlightState {
  FOLLOW,
  HIDDEN,
  PREVIEW,
  VIGNETTE,
}

const RAND_RANGE = 200;
const VIGNETTE_SIZE = 400;

export function Spotlight() {
  function getPos(xPos: number, yPos: number) {
    const offsetBound = offset.current?.getBoundingClientRect();
    return {
      x: xPos - (offsetBound?.x ?? 0),
      y: yPos - (offsetBound?.y ?? 0),
    };
  }

  function getCenter(rect: DOMRect) {
    const { x, y, width, height } = rect;
    return { centerX: x + width / 2, centerY: y + height / 2 };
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
      config: NORMAL,
      immediate: false,
    }),
    [NORMAL],
  );
  const reset = useCallback(() => {
    api.set({
      x: lastPos.current.x - RAND_RANGE / 2 + Math.random() * RAND_RANGE,
      y: lastPos.current.y - RAND_RANGE / 2 + Math.random() * RAND_RANGE,
      size: 0,
    });
    api.start({
      ...getPos(lastPos.current.x, lastPos.current.y),
      color: WHITE,
      size: SIZE,
      config: config(NORMAL),
    });
    state.current = SpotlightState.FOLLOW;
  }, [api]);

  useEffect(() => {
    const updateMousePos = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      lastPos.current = { x: clientX, y: clientY };
      if (state.current !== SpotlightState.FOLLOW) return;

      let pos;
      if (bound) {
        const { centerX, centerY } = getCenter(bound);
        const isInBounds = IsInBounds({ x: clientX, y: clientY }, bound);
        pos = getPos(
          isInBounds ? centerX + (clientX - centerX) / 1.7 : centerX,
          isInBounds ? centerY + (clientY - centerY) / 1.7 : centerY,
        );
      } else {
        pos = getPos(clientX, clientY);
      }
      api.start({
        ...pos,
        size: bound ? BIG_SIZE : SIZE,
        config: (key) => (key === "size" ? SLOW : NORMAL),
        color: WHITE,
      });
    };

    window.addEventListener("mousemove", updateMousePos);
    return () => {
      window.removeEventListener("mousemove", updateMousePos);
    };
  }, [api, bound, hashSet]);

  const timeout = useRef<NodeJS.Timeout | undefined>();
  useEffect(() => {
    if (state.current === SpotlightState.VIGNETTE) return;

    clearTimeout(timeout.current);
    if (hidden) {
      if (bound) {
        const { centerX, centerY } = getCenter(bound);
        const pos = getPos(centerX, centerY);
        if (state.current === SpotlightState.HIDDEN) {
          api.set(pos);
        }
        state.current = SpotlightState.PREVIEW;
        api.start({
          ...pos,
          size: BIG_SIZE,
          color: WHITE,
          config: config(NORMAL),
        });
      } else if (
        state.current === SpotlightState.FOLLOW ||
        state.current === SpotlightState.PREVIEW
      ) {
        state.current = SpotlightState.HIDDEN;
        api.start({
          size: 0,
          color: WHITE,
          config: config(FASTEST),
        });
      }
      return;
    }

    if (state.current === SpotlightState.HIDDEN) {
      timeout.current = setTimeout(reset, 350);
      return () => {
        clearTimeout(timeout.current);
      };
    }
    state.current = SpotlightState.FOLLOW;
  }, [api, reset, hidden, bound]);

  useEffect(() => {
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
            size: VIGNETTE_SIZE,
            config: config(NORMAL),
          });
        },
      });
      return;
    }
    reset();
  }, [api, reset, hashSet]);

  return (
    <>
      <animated.div
        // @ts-ignore
        ref={offset}
        className={"spotlight no-select"}
        style={{
          // @ts-ignore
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
