"use client";

import { animated, useSpring } from "react-spring";
import React, { useCallback, useEffect, useRef } from "react";
import { Position } from "@/app/components/scatter";
import { getHoverBound, useHover, useSpotlight } from "@/app/stores";
import { isHashSet, useHash } from "@/app/hooks/useHashPage";
import { easings, to } from "@react-spring/core";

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
  HIDDEN,
  FOLLOW,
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

  const { onCanvas } = useSpotlight();
  const hash = useHash();
  const hashSet = isHashSet(hash);
  const hashBound = getHoverBound(hash);
  const hoverBound = getHoverBound(useHover().slug);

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
    state.current = SpotlightState.FOLLOW;
  }, [api]);

  const FollowMouse = useCallback(
    (e: MouseEvent) => {
      const { clientX, clientY } = e;
      lastPos.current = { x: clientX, y: clientY };

      let pos;
      if (hoverBound) {
        const { centerX, centerY } = getCenter(hoverBound);
        const isInBounds = IsInBounds({ x: clientX, y: clientY }, hoverBound);
        pos = getPos(
          isInBounds ? centerX + (clientX - centerX) / 1.7 : centerX,
          isInBounds ? centerY + (clientY - centerY) / 1.7 : centerY,
        );
      } else {
        pos = getPos(clientX, clientY);
      }
      api.start({
        ...pos,
        size: hoverBound ? BIG_SIZE : SIZE,
        config: (key) => (key === "size" ? SLOW : NORMAL),
        color: WHITE,
      });
    },
    [api, hoverBound],
  );

  const FocusSpotlight = useCallback(
    (bound: DOMRect) => {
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
    },
    [api],
  );

  const CloseSpotlight = useCallback(() => {
    state.current = SpotlightState.HIDDEN;
    api.start({
      size: 0,
      color: WHITE,
      config: config(FASTEST),
    });
  }, [api]);

  useEffect(() => {
    const updateMousePos = (e: MouseEvent) => {
      if (state.current !== SpotlightState.FOLLOW) return;
      FollowMouse(e);
    };

    window.addEventListener("mousemove", updateMousePos);
    return () => {
      window.removeEventListener("mousemove", updateMousePos);
    };
  }, [FollowMouse]);

  const timeout = useRef<NodeJS.Timeout | undefined>();

  if (hashBound) {
    FocusSpotlight(hashBound);
    state.current = SpotlightState.FOCUSED;
  } else if (!onCanvas && hoverBound) {
    FocusSpotlight(hoverBound);
    state.current = SpotlightState.PREVIEW;
  } else if (!onCanvas) {
    CloseSpotlight();
    state.current = SpotlightState.HIDDEN;
  }
  useEffect(() => {
    clearTimeout(timeout.current);
    if (state.current === SpotlightState.HIDDEN && onCanvas) {
      console.log("START TIMEOUT");
      timeout.current = setTimeout(SpawnSpotlight, 350);
      state.current = SpotlightState.FOLLOW;
      return () => {
        clearTimeout(timeout.current);
      };
    }
  }, [SpawnSpotlight, onCanvas]);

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
