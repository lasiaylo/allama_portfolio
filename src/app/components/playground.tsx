"use client";

import { Box, Flex, Grid } from "@radix-ui/themes";
import { PageData } from "@/app/page";
import Image from "next/image";
import { GetPageHref, PageSelect } from "@/app/components/pageSelect";
import React, { useEffect, useState } from "react";
import NextLink from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { slug } from "@/app/util/slugUtil";
import { useParams } from "react-router";
import { PageExpandedView } from "@/app/components/pageExpandedView";
import { PageTitle } from "@/app/components/PageTitle";
import useHash from "@/app/hooks/useHash";

// const NICE = "255, 254, 248";
const COLOR = `255, 254, 248`;
const SIZE = 40;

const onClick = () => console.log("CLICK");

export function Playground({
  tabNames,
  pages,
}: {
  tabNames: string[];
  pages: PageData[];
}) {
  const [pos, setPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    setPos((_) => ({ x: e.clientX, y: e.clientY }));
  };

  const hash = useHash();
  console.log(hash);
  const [selected, setSelected] = useState<PageData>();

  const [hover, setHover] = useState<string>();

  return (
    <Flex
      position={"relative"}
      className={"debug-blue playground"}
      width={"100%"}
      height={"100%"}
      onMouseMove={onMouseMove}
      justify={"center"}
      align={"center"}
    >
      <Scatter pages={pages} setHover={setHover} />
      <Spotlight x={pos.x} y={pos.y} />
      <PageSelect
        tabs={tabNames}
        pages={pages}
        selected={selected?.sys.id}
        setHover={setHover}
      />
      <PageExpandedView page={pages[0]} />
    </Flex>
  );
}

function Spotlight({ x, y }: { x: number; y: number }) {
  return (
    <Box
      className={"no-select"}
      position={"absolute"}
      height={"100%"}
      width={"100%"}
      style={{
        background: `radial-gradient(${SIZE}px circle at ${x}px ${y}px, rgba(${COLOR},0), rgba(${COLOR},0.3) 85%, rgba(${COLOR},1)`,
      }}
    />
  );
}

function getRandomInt(min: number, max: number) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

type Position = {
  x: number;
  y: number;
};

function Scatter({
  pages,
  setHover,
}: {
  pages: PageData[];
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
            onMouseEnter={() => setHover(page.sys.id)}
            onMouseLeave={() => setHover()}
          >
            <NextLink href={GetPageHref(page)} prefetch={true}>
              <Image
                className={"image"}
                src={page.previewImage.url}
                alt={`${page.title} thumbnail`}
                height={"225"}
                width={"375"}
              />
            </NextLink>
          </Box>
        );
      })}
    </Grid>
  );
}
