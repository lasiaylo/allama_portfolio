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
import { to } from "@react-spring/core";

const FULL_SIZE = 2000;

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

// Safari gets made when Size = 0
const CLOSED = 0.01;

enum SpotlightState {
  PROFILE,
  HOVER,
  HASH,
}

export function Spotlight() {
  function getPos(rect: DOMRect) {
    const offsetBound = offset.current?.getBoundingClientRect();
    return {
      x: rect.x + rect.width / 2 - (offsetBound?.x ?? 0),
      y: rect.y + rect.height / 2 - (offsetBound?.y ?? 0),
    };
  }

  const hash = useHash();
  const hashBound = getHoverBound(hash);
  const hoverBound = getHoverBound(useHover().slug);
  const offset = useRef<Element>(null);
  const state = useRef<SpotlightState>(SpotlightState.PROFILE);
  const [, forceUpdate] = useState(0);

  const [{ x, y, size }, api] = useSpring(
    () => ({
      x: 0,
      y: 0,
      size: CLOSED,
      config: NORMAL,
      immediate: false,
    }),
    [NORMAL],
  );

  const FocusSpotlight = useCallback(
    (profileBound: DOMRect, transition: boolean) => {
      state.current = SpotlightState.PROFILE;
      const { x, y } = getPos(profileBound);
      const closeConfig = { x, y, size: 0 };
      const profileConfig = {
        size: profileBound.height / 2.1,
        config: NORMAL,
      };

      if (transition) {
        api.start({
          to: async (next) => {
            await next({
              size: CLOSED,
              config: FAST,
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
      const pos = getPos(bound);
      const spotlightSize = isFull ? FULL_SIZE : bound.height / 2.1;
      const speed = isFull ? SLOW : NORMAL;
      api.start({
        ...pos,
        size: spotlightSize,
        config: speed,
      });
    },
    [api, debouncedFocusProfile],
  );

  const FocusProfile = useCallback(() => {
    debouncedFocusProfile.cancel();
    const profileBound = getHoverBound("al");
    if (profileBound == undefined) return;

    FocusSpotlight(profileBound, false);
  }, [debouncedFocusProfile, FocusSpotlight]);

  useEffect(() => {
    const onResize = debounce(() => forceUpdate((n) => n + 1), 100);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const timeout = setTimeout(() => {
      FocusProfile();
    }, 1000);
    if (window.location.hash) clearTimeout(timeout);
    return () => {
      clearTimeout(timeout);
    };
  }, [FocusProfile]);

  if (hashBound) {
    MoveSpotlight(hashBound, true);
    state.current = SpotlightState.HASH;
  } else if (hoverBound) {
    MoveSpotlight(hoverBound, false);
    state.current = SpotlightState.HOVER;
  } else {
    if (state.current === SpotlightState.HASH) {
      FocusProfile();
    } else if (state.current === SpotlightState.HOVER) {
      debouncedFocusProfile();
    }
  }

  return (
    <animated.div
      // @ts-ignore
      ref={offset}
      className={"spotlight"}
      style={{
        // @ts-ignore
        background: to([x, y, size], (x, y, size) => {
          return `radial-gradient(${size}px circle at ${x}px ${y}px, rgba(255, 255, 255,0), rgba(255, 255, 255,0.2) 85%, rgba(255, 255, 255)`;
        }),
      }}
    />
  );
}
