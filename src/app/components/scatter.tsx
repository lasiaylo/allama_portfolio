"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Box, Flex } from "@radix-ui/themes";
import { AspectRatio } from "@radix-ui/react-aspect-ratio";
import Image from "next/image";
import { PageData } from "@/app/types";
import { setBounds, setHover, setSpotlight } from "@/app/stores";
import {
  getPageForHash,
  isHashSet,
  setHash,
  useHash,
} from "@/app/hooks/useHashPage";
import { slug } from "@/app/util/slugUtil";
import classNames from "classnames";

export type Position = {
  x: number;
  y: number;
};

// Source: https://claude.ai/share/fdbee342-7dec-41c1-9397-ef9e8caac21a
function poissonDisk(
  width: number,
  height: number,
  minDist: number,
  n: number,
  maxTries: number = 500,
): Position[] {
  const cellSize = minDist / Math.SQRT2;
  const gridW = Math.ceil(width / cellSize);
  const gridH = Math.ceil(height / cellSize);

  const grid: (number | null)[][] = Array.from({ length: gridH }, () =>
    Array(gridW).fill(null),
  );
  const points: Position[] = [];
  const active: number[] = [];

  function toGrid(x: number, y: number): Position {
    return { x: Math.floor(x / cellSize), y: Math.floor(y / cellSize) };
  }

  function addPoint(x: number, y: number): void {
    const idx = points.length;
    points.push({ x, y });
    active.push(idx);
    const { x: gx, y: gy } = toGrid(x, y);
    grid[gy][gx] = idx;
  }

  function isFarEnough(x: number, y: number): boolean {
    const { x: gx, y: gy } = toGrid(x, y);
    const minGx = Math.max(0, gx - 2);
    const maxGx = Math.min(gridW - 1, gx + 2);
    const minGy = Math.max(0, gy - 2);
    const maxGy = Math.min(gridH - 1, gy + 2);

    for (let row = minGy; row <= maxGy; row++) {
      for (let col = minGx; col <= maxGx; col++) {
        const idx = grid[row][col];
        if (idx !== null) {
          const { x: px, y: py } = points[idx];
          const dx = px - x;
          const dy = py - y;
          if (dx * dx + dy * dy < minDist * minDist) return false;
        }
      }
    }
    return true;
  }

  addPoint(Math.random() * width, Math.random() * height);

  while (active.length > 0 && points.length < n) {
    const activeIdx = Math.floor(Math.random() * active.length);
    const { x: ax, y: ay } = points[active[activeIdx]];
    let found = false;

    for (let attempt = 0; attempt < maxTries; attempt++) {
      const angle = Math.random() * 2 * Math.PI;
      const radius = minDist * (1 + Math.random());
      const nx = ax + radius * Math.cos(angle);
      const ny = ay + radius * Math.sin(angle);

      if (nx < 0 || nx >= width || ny < 0 || ny >= height) continue;
      if (!isFarEnough(nx, ny)) continue;

      addPoint(nx, ny);
      found = true;
      break;
    }

    if (!found) addPoint(0, 0);
  }

  return points;
}

// Source - https://stackoverflow.com/a/45905199
function debounce(func: () => void, delay: number) {
  let timer: NodeJS.Timeout;
  return function () {
    if (timer) clearTimeout(timer);
    timer = setTimeout(func, delay);
  };
}

const MAX_IMAGES = 5;

export function Scatter({ pages }: { pages: PageData[] }) {
  const hash = useHash();
  const hasHash = isHashSet(hash);
  const htmlRef = useRef<Record<string, Element | null>>({});
  const selfRef = useRef<HTMLDivElement | null>(null);
  const [positions, setPositions] = useState<Position[]>(
    Array(MAX_IMAGES).fill({ x: 0, y: 0 }),
  );

  let images;
  const currPage = getPageForHash(pages, hash);
  if (hasHash) {
    // Reversing to put the main image on top
    images = currPage?.images.items.reverse();
  }

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const setImagePositions = useCallback(
    debounce(() => {
      if (htmlRef.current == null || selfRef.current == null) return;
      const { clientWidth, clientHeight } = selfRef.current;

      const img = htmlRef.current[Object.keys(htmlRef.current)[0]];
      if (img == null) return;
      const { clientWidth: imgWidth, clientHeight: imgHeight } = img;

      const width = clientWidth - imgWidth;
      const height = clientHeight - imgHeight;
      setPositions(
        poissonDisk(width, height, Math.max(imgWidth, imgHeight), MAX_IMAGES),
      );
    }, 100),
    [pages],
  );

  // Stores references to each image
  useEffect(() => {
    const bounds: Record<string, Element> = {};
    Object.keys(htmlRef.current).forEach((key) => {
      const el = htmlRef.current[key];
      if (el) bounds[key] = el;
    });
    setBounds(bounds);
  }, []);

  useEffect(() => {
    window.addEventListener("resize", setImagePositions);
    setImagePositions();
    return () => {
      window.removeEventListener("resize", setImagePositions);
    };
  }, [setImagePositions]);

  return (
    <Flex
      position={"relative"}
      ref={selfRef}
      flexGrow={"1"}
      onMouseEnter={() => setSpotlight(true)}
      onMouseLeave={() => setSpotlight(false)}
      onClick={() => setHash()}
    >
      {pages.map((page, idx) => (
        <Flex
          className={classNames({
            invisible: hasHash ? hash !== slug(page.title) : false,
          })}
          position={"absolute"}
          width={"40%"}
          maxWidth={"375px"}
          key={idx}
          bottom={`${positions[idx].y}px`}
          left={`${positions[idx].x}px`}
          onClick={(e) => {
            setHash(page.title);
            e.stopPropagation();
          }}
          align={"center"}
          justify={"center"}
        >
          <AspectRatio ratio={16 / 9}>
            <Image
              ref={(ref) => {
                htmlRef.current[slug(page.title)] = ref;
              }}
              src={page.previewImage.url}
              alt={`${page.title} thumbnail`}
              fill={true}
            />
            <Box
              className={classNames("blurred-edge", "pointer")}
              onMouseEnter={() => setHover(slug(page.title))}
              onMouseLeave={() => setHover()}
            />
          </AspectRatio>
        </Flex>
      ))}
      {images &&
        currPage &&
        images.map((image, idx) => {
          const currPageIdx = pages.indexOf(currPage);
          const i = idx >= currPageIdx ? idx + 1 : idx;
          let pos = positions[i];
          const img = htmlRef.current[Object.keys(htmlRef.current)[0]];
          // if (
          //   idx === images.length - 1 &&
          //   selfRef.current !== null &&
          //   img !== null
          // ) {
          //   const { clientWidth, clientHeight } = selfRef.current;
          //   pos = {
          //     x: clientWidth / 2 - img.clientWidth / 2,
          //     y: clientHeight / 2 - img.clientHeight / 2,
          //   };
          // }
          return (
            <Flex
              className={"fade-in"}
              position={"absolute"}
              width={"40%"}
              maxWidth={"375px"}
              key={i}
              bottom={`${pos.y}px`}
              left={`${pos.x}px`}
              align={"center"}
              justify={"center"}
            >
              <AspectRatio ratio={16 / 9}>
                <Image
                  src={image.url}
                  alt={`${currPage.title} thumbnail`}
                  fill={true}
                />
                <Box className={"blurred-edge"} />
              </AspectRatio>
            </Flex>
          );
        })}
    </Flex>
  );
}
