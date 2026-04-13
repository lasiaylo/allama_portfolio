"use client";

import React, { useEffect, useRef, useState } from "react";
import { Flex, Grid } from "@radix-ui/themes";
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

export function Scatter({ pages }: { pages: PageData[] }) {
  const hasHash = isHashSet(useHash());
  const htmlRef = useRef<Record<string, Element | null>>({});

  useEffect(() => {
    const bounds: Record<string, Element> = {};
    Object.keys(htmlRef.current).forEach((key) => {
      const el = htmlRef.current[key];
      if (el) bounds[key] = el;
    });
    setBounds(bounds);
  }, []);

  const [positions, setPositions] = useState<Position[]>([]);
  useEffect(() => {
    const possible: Position[] = [];
    for (let x = 1; x < 4; x++) {
      for (let y = 1; y <= 4; y++) {
        if (BANNED.find((ban) => x === ban.x && y === ban.y)) {
          continue;
        }
        possible.push({ x, y });
      }
    }

    const newPositions: Position[] = [];
    pages.forEach(() => {
      const rand = getRandomInt(0, possible.length - 1);
      newPositions.push(possible[rand]);
      possible.splice(rand, 1);
    });

    setPositions(newPositions);
  }, [pages]);

  return (
    <Grid
      className={"debug-green"}
      flexGrow={"0"}
      flexBasis={"10px"}
      columns={"4"}
      rows={"4"}
      onMouseEnter={() => setSpotlight(true)}
      onMouseLeave={() => setSpotlight(false)}
      onClick={() => setHash()}
    >
      {pages.map((page, idx) => {
        return (
          <Flex
            position={"relative"}
            key={idx}
            gridColumn={`${positions[idx]?.x}`}
            gridRow={`${positions[idx]?.y}`}
            onClick={(e) => {
              if (hasHash) return;
              setHash(page.title);
              e.stopPropagation();
            }}
            align={"center"}
            justify={"center"}
          >
            <Image
              ref={(ref) => {
                htmlRef.current[slug(page.title)] = ref;
              }}
              className={classNames({ pointer: hasHash })}
              src={page.previewImage.url}
              alt={`${page.title} thumbnail`}
              height={"225"}
              width={"375"}
              onMouseEnter={() => setHover(slug(page.title))}
              onMouseLeave={() => setHover()}
            />
          </Flex>
        );
      })}
    </Grid>
  );
}

function getRandomInt(min: number, max: number) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
