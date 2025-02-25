"use client";

import { Box, Flex } from "@radix-ui/themes";
import { PageData } from "@/app/page";
import Image from "next/image";
import { GetPageHref, PageSelect } from "@/app/components/pageSelect";
import React, { Children, ReactNode, useEffect, useState } from "react";
import NextLink from "next/link";
import useMousePosition from "@/effects/useMousePosition";

// const NICE = "255, 254, 248";
const COLOR = `255, 254, 248`;
const SIZE = 200;

const onClick = () => console.log("CLICK");

export function Playground({
  tabNames,
  pages,
}: {
  tabNames: string[];
  pages: PageData[];
}) {
  const [pos, setPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const { x, y } = pos;
  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    setPos((_) => ({ x: e.clientX, y: e.clientY }));
  };
  return (
    <Flex
      // position={"absolute"}
      top={"0"}
      left={"0"}
      width={"100%"}
      height={"100%"}
    >
      <Flex
        position={"relative"}
        className={"debug-blue"}
        width={"100%"}
        height={"100%"}
        onMouseMove={onMouseMove}
      >
        <Scatter pages={pages} />
        <Spotlight x={x} y={y} />
        <PageSelect tabs={tabNames} pages={pages} />
      </Flex>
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
        background: `radial-gradient(${SIZE}px circle at ${x}px ${y}px, rgba(${COLOR},0), rgba(${COLOR},1))`,
      }}
    />
  );
}

function Scatter({ pages }: { pages: PageData[] }) {
  return (
    <Flex className={"debug-red scatter"} gap={"8"} wrap={"wrap"}>
      {pages.map((page, i) => (
        <NextLink key={i} href={GetPageHref(page)} prefetch={true}>
          <Image
            className={"image"}
            src={page.previewImage.url}
            alt={`${page.title} thumbnail`}
            height={"150"}
            width={"250"}
          />
        </NextLink>
      ))}
    </Flex>
  );
}
