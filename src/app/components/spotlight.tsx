"use client";

import { animated, useSpring } from "react-spring";
import React, { useCallback, useEffect, useRef } from "react";
import { getHoverBound, useHover } from "@/app/stores";
import { useHash } from "@/app/hooks/useHashPage";
import { easings, to } from "@react-spring/core";

const FULL_SIZE = 1500;
const BIG_SIZE = 120;
const SIZE = 40;

const WHITE = [255, 255, 255];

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
  HIDDEN,
  PREVIEW,
  FOCUSED,
}

const RAND_RANGE = 200;

function getCenter(rect: DOMRect) {
  const { x, y, width, height } = rect;
  return { centerX: x + width / 2, centerY: y + height / 2 };
}

export function Spotlight() {
  function getPos(xPos: number, yPos: number) {
    const offsetBound = offset.current?.getBoundingClientRect();
    return {
      x: xPos - (offsetBound?.x ?? 0),
      y: yPos - (offsetBound?.y ?? 0),
    };
  }

  const hash = useHash();
  const hashBound = getHoverBound(hash);
  const hoverBound = getHoverBound(useHover().slug);

  const offset = useRef<Element>(null);
  const state = useRef(SpotlightState.HIDDEN);
  const lastPos = useRef(getRandomPos());

  const [{ x, y, size, color }, api] = useSpring(
    () => ({
      ...lastPos.current,
      size: 0,
      color: WHITE,
      config: NORMAL,
      immediate: false,
    }),
    [NORMAL],
  );

  const SpawnSpotlight = useCallback(() => {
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
  }, [api]);

  const FocusSpotlight = useCallback(
    (bound: DOMRect, spotlightSize: number) => {
      const { centerX, centerY } = getCenter(bound);
      const pos = getPos(centerX, centerY);
      if (state.current === SpotlightState.HIDDEN && !size.isAnimating) {
        api.set(pos);
      }
      api.start({
        ...pos,
        size: spotlightSize,
        color: WHITE,
        config: config(NORMAL),
      });
    },
    [api, size.isAnimating],
  );

  const CloseSpotlight = useCallback(() => {
    api.start({
      size: 0,
      color: WHITE,
      config: config(FAST),
    });
  }, [api]);

  if (hashBound) {
    FocusSpotlight(hashBound, FULL_SIZE);
    state.current = SpotlightState.FOCUSED;
  } else if (hoverBound) {
    FocusSpotlight(hoverBound, BIG_SIZE);
    state.current = SpotlightState.PREVIEW;
  } else {
    CloseSpotlight();
    state.current = SpotlightState.HIDDEN;
  }

  {
    useEffect(() => {
      if (state.current == SpotlightState.HIDDEN) {
        const timeout = setTimeout(() => {
          SpawnSpotlight();
        }, 320);
        return () => clearTimeout(timeout);
      }
    }, [SpawnSpotlight]);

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
              return `radial-gradient(${size}px circle at ${x}px ${y}px, rgba(${rgb},0), rgba(${rgb},0.2) 85%, rgba(${rgb})`;
            }),
          }}
        />
      </>
    );
  }
}
