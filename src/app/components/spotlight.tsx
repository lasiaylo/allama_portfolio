"use client";

import { animated, useSpring } from "react-spring";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { debounce } from "@/app/util/debounce";
import { getHoverBound, useHover } from "@/app/stores";
import { useHash } from "@/app/hooks/useHashPage";
import { easings, to } from "@react-spring/core";

const FULL_SIZE = 2000;

const WHITE = [255, 255, 255];

const SLOW = {
  mass: 1,
  tension: 80,
  friction: 50,
  clamp: true,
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

enum SpotlightState {
  PROFILE,
  HOVER,
  HASH,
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
  const lastPos = useRef(getRandomPos());
  const state = useRef<SpotlightState>(SpotlightState.PROFILE);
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

  const FocusSpotlight = useCallback(
    (profileBound: DOMRect, transition: boolean) => {
      state.current = SpotlightState.PROFILE;
      const { centerX, centerY } = getCenter(profileBound);
      const { x, y } = getPos(centerX, centerY);
      const closeConfig = { x, y, size: 0 };
      const profileConfig = {
        size: profileBound.height / 2.1,
        config: config(NORMAL),
      };

      if (transition) {
        api.start({
          to: async (next) => {
            await next({
              size: 0,
              color: WHITE,
              config: config(FAST),
            });
            api.set(closeConfig);
            await next(profileConfig);
          },
        });
      } else {
        api.set(closeConfig);
        api.start(profileConfig);
      }
    },
    [api],
  );

  const debouncedFocusProfile = useMemo(
    () =>
      debounce(() => {
        const profileBound = getHoverBound("al");
        if (profileBound == undefined) return;
        FocusSpotlight(profileBound, true);
      }, 1000),
    [FocusSpotlight],
  );

  const MoveSpotlight = useCallback(
    (bound: DOMRect, isFull: boolean) => {
      debouncedFocusProfile.cancel();
      const { centerX, centerY } = getCenter(bound);
      const pos = getPos(centerX, centerY);
      const spotlightSize = isFull ? FULL_SIZE : bound.height / 2.1;
      const speed = isFull ? SLOW : NORMAL;
      api.start({
        ...pos,
        size: spotlightSize,
        color: WHITE,
        config: config(speed),
      });
    },
    [api, debouncedFocusProfile],
  );

  useEffect(() => {
    const timeout = setTimeout(() => {
      debouncedFocusProfile.cancel();
      const profileBound = getHoverBound("al");
      if (profileBound == undefined) return;

      FocusSpotlight(profileBound, false);
    }, 600);
    if (window.location.hash) clearTimeout(timeout);
    return () => {
      clearTimeout(timeout);
    };
  }, [FocusSpotlight, debouncedFocusProfile]);

  if (hashBound) {
    MoveSpotlight(hashBound, true);
    state.current = SpotlightState.HASH;
  } else if (hoverBound) {
    MoveSpotlight(hoverBound, false);
    state.current = SpotlightState.HOVER;
  } else {
    if (state.current === SpotlightState.HASH) {
      const profileBound = getHoverBound("al");
      if (profileBound == undefined) return;
      FocusSpotlight(profileBound, false);
    } else if (state.current === SpotlightState.HOVER) {
      debouncedFocusProfile();
    }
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
