"use client";

import { Box, Flex } from "@radix-ui/themes";
import { PageData } from "@/app/page";
import { PageSelect } from "@/app/components/pageSelect";
import React, { useState } from "react";
import { PageDetailedView } from "@/app/components/pageDetailedView";
import useHash from "@/app/hooks/useHash";
import useMousePosition from "@/app/hooks/useMousePosition";
import { Scatter } from "@/app/components/scatter";
import { slug } from "@/app/util/slugUtil";
import { useParams } from "next/navigation";

// const NICE = "255, 254, 248";
const COLOR = `255, 254, 248`;
const SIZE = 40;

export function Playground({
  tabNames,
  pages,
}: {
  tabNames: string[];
  pages: PageData[];
}) {
  const [hoverId, setHoverId] = useState<string>();
  const hoveredPage = pages.find((page) => page.sys.id === hoverId);

  const params = useParams().slug;
  const selectedTab = Array.isArray(params) ? params[0] : params;

  const hash = useHash().replace("#", "");
  const selectedPage = hash
    ? pages.find((page) => slug(page.title) === hash)
    : undefined;

  return (
    <Flex
      position={"relative"}
      className={"playground"}
      width={"100%"}
      height={"100%"}
      justify={"center"}
      align={"center"}
    >
      <Scatter pages={pages} setHover={setHoverId} />
      <Spotlight />
      <PageSelect
        tabs={tabNames}
        pages={pages}
        selectedTab={selectedTab}
        selectedPage={selectedPage?.sys.id}
        setHover={setHoverId}
      />
      <PageDetailedView page={selectedPage} hover={hoveredPage?.title} />
    </Flex>
  );
}

function Spotlight() {
  const { x, y } = useMousePosition();
  return (
    <Box
      className={"no-select"}
      position={"absolute"}
      height={"100%"}
      width={"100%"}
      style={{
        background: `radial-gradient(${SIZE}px circle at ${x ?? 0}px ${y ?? 0}px, rgba(${COLOR},0), rgba(${COLOR},0.3) 85%, rgba(${COLOR},1)`,
      }}
    />
  );
}
