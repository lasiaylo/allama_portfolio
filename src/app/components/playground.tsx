"use client";

import { Box, Flex } from "@radix-ui/themes";
import { PageData } from "@/app/page";
import { PageSelect } from "@/app/components/pageSelect";
import React, { useState } from "react";
import { PageExpandedView } from "@/app/components/pageExpandedView";
import useHash from "@/app/hooks/useHash";
import useMousePosition from "@/app/hooks/useMousePosition";
import { Scatter } from "@/app/components/scatter";
import { slug } from "@/app/util/slugUtil";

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
  const hash = useHash().replace("#", "");
  const [hover, setHover] = useState<string>();
  const selected = hash
    ? pages.find((page) => slug(page.title) === hash)
    : undefined;
  console.log(selected);
  console.log(hash);

  return (
    <Flex
      position={"relative"}
      className={"playground"}
      width={"100%"}
      height={"100%"}
      justify={"center"}
      align={"center"}
    >
      <Scatter pages={pages} setHover={setHover} />
      <Spotlight />
      <PageSelect
        tabs={tabNames}
        pages={pages}
        selected={selected?.sys.id}
        setHover={setHover}
      />
      <PageExpandedView page={selected} hover={"things fall apart"} />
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
