"use client";

import { animated, useSpring } from "react-spring";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { debounce } from "@/app/util/debounce";
import {
  getHoverBound,
  useHover,
  useBounds,
  SINGLE_PREVIEW_KEY,
} from "@/app/stores";
import { useHash } from "@/app/hooks/useHashPage";
import { easings, to } from "@react-spring/core";

const FULL_SIZE = 1500;
const BIG_SIZE = 120;
const PROFILE_SIZE = 100;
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
  const previewBound = getHoverBound(SINGLE_PREVIEW_KEY);

  const offset = useRef<Element>(null);
  const lastPos = useRef(getRandomPos());
  const initialLoadDone = useRef(false);
  const [, forceUpdate] = useState(0);

  useEffect(() => {
    const onResize = debounce(() => forceUpdate((n) => n + 1), 100);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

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

  useEffect(() => {
    const timeout = setTimeout(() => {
      const previewBound = getHoverBound(SINGLE_PREVIEW_KEY);
      if (previewBound) {
        const { centerX, centerY } = getCenter(previewBound);
        const { x, y } = getPos(centerX, centerY);
        api.set({ x, y, size: 0 });
        FocusSpotlight(previewBound, BIG_SIZE);
        initialLoadDone.current = true;
        return;
      }
      const profileBound = getHoverBound("al");
      if (profileBound == undefined) return;
      const { centerX, centerY } = getCenter(profileBound);
      const { x, y } = getPos(centerX, centerY);
      api.set({ x, y, size: 0 });
      FocusSpotlight(profileBound, PROFILE_SIZE);
      initialLoadDone.current = true;
    }, 600);
    return () => {
      clearTimeout(timeout);
    };
  }, [api]);

  const FocusSpotlight = useCallback(
    (bound: DOMRect, spotlightSize: number) => {
      const { centerX, centerY } = getCenter(bound);
      const pos = getPos(centerX, centerY);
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
  } else if (hoverBound) {
    FocusSpotlight(hoverBound, BIG_SIZE);
  } else if (previewBound && initialLoadDone.current) {
    FocusSpotlight(previewBound, BIG_SIZE);
  } else {
    const al = getHoverBound("al");
    if (al == null) CloseSpotlight();
    else if (initialLoadDone.current) FocusSpotlight(al, BIG_SIZE);
  }

  return (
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
  );
}
