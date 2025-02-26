"use client";

import { Flex } from "@radix-ui/themes";
import { PageData } from "@/app/page";
import { PageSelect } from "@/app/components/pageSelect";
import React, { useRef, useState } from "react";
import { PageDetailedView } from "@/app/components/pageDetailedView";
import useHash from "@/app/hooks/useHash";
import { Scatter } from "@/app/components/scatter";
import { slug } from "@/app/util/slugUtil";
import { useParams } from "next/navigation";
import { Spotlight } from "@/app/components/spotlight";

export function Playground({
  tabNames,
  pages,
}: {
  tabNames: string[];
  pages: PageData[];
}) {
  const hoverElementRef = useRef<Element>(null);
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
      <Scatter
        ref={hoverElementRef}
        pages={pages}
        hoverId={hoverId}
        setHover={setHoverId}
      />
      <Spotlight hoverRef={hoverElementRef} hover={hoveredPage != null} />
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
