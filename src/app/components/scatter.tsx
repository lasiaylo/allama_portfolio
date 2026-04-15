"use client";

import React, { useEffect, useRef, useState } from "react";
import { Flex } from "@radix-ui/themes";
import { AspectRatio } from "@radix-ui/react-aspect-ratio";
import Image from "next/image";
import { PageData } from "@/app/types";
import { setBounds, setHover, setSpotlight } from "@/app/stores";
import { isHashSet, setHash, useHash } from "@/app/hooks/useHashPage";
import { slug } from "@/app/util/slugUtil";
import classNames from "classnames";

export type Position = {
  x: number;
  y: number;
};

const BANNED = [
  { x: 1, y: 1 },
  { x: 2, y: 1 },
  { x: 1, y: 2 },
  { x: 2, y: 2 },
];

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
export function Scatter({ pages }: { pages: PageData[] }) {
  const hasHash = isHashSet(useHash());
  const htmlRef = useRef<Record<string, Element | null>>({});
  const selfRef = useRef<HTMLDivElement | null>(null);

  // Stores the locations of each thumbnail
  useEffect(() => {
    const bounds: Record<string, Element> = {};
    Object.keys(htmlRef.current).forEach((key) => {
      const el = htmlRef.current[key];
      if (el) bounds[key] = el;
    });
    setBounds(bounds);
  }, []);

  useEffect(() => {
    if (htmlRef.current == null || selfRef.current == null) return;
    const { clientWidth, clientHeight } = selfRef.current;

    const img = htmlRef.current[Object.keys(htmlRef.current)[0]];
    if (img == null) return;
    const { clientWidth: imgWidth, clientHeight: imgHeight } = img;

    const width = clientWidth - imgWidth;
    const height = clientHeight - imgHeight;
    console.log("yahoo", width, height, imgWidth, imgHeight);
    setPositions(
      poissonDisk(
        width,
        height,
        Math.max(imgWidth, imgHeight) + 20,
        pages.length,
      ),
    );
  }, [pages]);

  const [positions, setPositions] = useState<Position[]>(
    Array(pages.length).fill({ x: 0, y: 0 }),
  );

  console.log("positions", positions);
  return (
    <Flex
      position={"relative"}
      ref={selfRef}
      className={"debug-green"}
      flexGrow={"1"}
      onMouseEnter={() => setSpotlight(true)}
      onMouseLeave={() => setSpotlight(false)}
      onClick={() => setHash()}
    >
      {pages.map((page, idx) => {
        return (
          <Flex
            position={"absolute"}
            width={"40%"}
            maxWidth={"375px"}
            key={idx}
            bottom={`${positions[idx].y}px`}
            left={`${positions[idx].x}px`}
            onClick={(e) => {
              if (hasHash) return;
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
                className={classNames({ pointer: hasHash })}
                src={page.previewImage.url}
                alt={`${page.title} thumbnail`}
                fill={true}
                onMouseEnter={() => setHover(slug(page.title))}
                onMouseLeave={() => setHover()}
              />
            </AspectRatio>
          </Flex>
        );
      })}
    </Flex>
  );
}
