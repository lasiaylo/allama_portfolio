"use client";

import React, { useEffect, useRef, useState } from "react";
import { Box, Grid } from "@radix-ui/themes";
import NextLink from "next/link";
import { GetPageHref } from "@/app/components/pageSelect";
import Image from "next/image";
import { PageData } from "@/app/types";
import { setBounds, setHoverId } from "@/app/stores";

export type Position = {
  x: number;
  y: number;
};

export function Scatter({ pages }: { pages: PageData[] }) {
  const htmlRef = useRef<Record<string, Element | null>>({});

  useEffect(() => {
    const bounds: Record<string, DOMRect> = {};
    Object.keys(htmlRef.current).forEach((key) => {
      bounds[key] = htmlRef.current[key];
    });
    setBounds(bounds);
  }, []);

  const [positions, setPositions] = useState<Position[]>([]);
  useEffect(() => {
    const possible: Position[] = [];
    for (let x = 0; x < 4; x++) {
      for (let y = 0; y < 4; y++) {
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
      className={"scatter fill"}
      ml={"90px"}
      mr={"90px"}
      pb={"20px"}
      columns={"4"}
      rows={"4"}
    >
      {pages.map((page, idx) => {
        return (
          <Box
            key={idx}
            gridColumn={`${positions[idx]?.x}`}
            gridRow={`${positions[idx]?.y}`}
          >
            <NextLink href={GetPageHref(page)} prefetch={true}>
              <Image
                ref={(ref) => {
                  htmlRef.current[page.sys.id] = ref;
                }}
                className={"image"}
                src={page.previewImage.url}
                alt={`${page.title} thumbnail`}
                height={"225"}
                width={"375"}
                onMouseOver={() => setHoverId(page.sys.id)}
                onMouseLeave={() => setHoverId()}
              />
            </NextLink>
          </Box>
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
