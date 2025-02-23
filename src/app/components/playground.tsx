"use client";

import { Box, Flex } from "@radix-ui/themes";
import { PageData } from "@/app/page";
import Image from "next/image";
import { GetPageHref, PageSelect } from "@/app/components/pageSelect";
import React, { ReactNode, useEffect, useState } from "react";
import NextLink from "next/link";
import useMousePosition from "@/effects/useMousePosition";

export function Playground({
  tabNames,
  pages,
}: {
  tabNames: string[];
  pages: PageData[];
}) {
  return (
    <Flex
      // position={"absolute"}
      className={"debug-blue"}
      // width={"100%"}
      // height={"100%"}
      top={"0"}
      justify={"center"}
      align={"center"}
    >
      <PageSelect tabs={tabNames} pages={pages} />
      <Scatter pages={pages} />
      <Splotlight />
    </Flex>
  );
}

function Splotlight() {
  const [pos, setPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const { x, y } = pos;
  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    setPos((_) => ({ x: e.clientX, y: e.clientY }));
  };

  return (
    <Box
      className={"debug-green peephole-container no-select"}
      position={"fixed"}
      width={"100vw"}
      height={"100vh"}
      top={"0"}
      left={"0"}
      onMouseMove={onMouseMove}
      style={{
        background: `radial-gradient(600px circle at ${x}px ${y}px, rgba(255,255,255,0), rgba(255,255,255,1))`,
      }}
    />
  );
}

function Scatter({ pages }: { pages: PageData[] }) {
  return (
    <Flex className={"debug-red"} gap={"8"} wrap={"wrap"}>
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
