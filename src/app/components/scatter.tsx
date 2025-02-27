import React, { Ref, RefObject, useEffect, useState } from "react";
import { Box, Grid } from "@radix-ui/themes";
import NextLink from "next/link";
import { GetPageHref } from "@/app/components/pageSelect";
import Image from "next/image";
import { PageData } from "@/app/types";

export type Position = {
  x: number;
  y: number;
};

export function Scatter({
  ref,
  pages,
  hoverId,
  setHover,
}: {
  ref: Ref<HTMLDivElement>;
  pages: PageData[];
  hoverId?: string;
  setHover: (
    value?: ((prevState: string | undefined) => string | undefined) | string,
  ) => void;
}) {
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
                ref={page.sys.id === hoverId ? ref : undefined}
                className={"image"}
                src={page.previewImage.url}
                alt={`${page.title} thumbnail`}
                height={"225"}
                width={"375"}
                onMouseOver={() => setHover(page.sys.id)}
                onMouseLeave={() => setHover()}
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
