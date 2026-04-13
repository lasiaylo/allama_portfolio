"use client";

import { Flex, Heading } from "@radix-ui/themes";
import React from "react";
import { PageData } from "@/app/types";
import { setHash, useHash } from "@/app/hooks/useHashPage";
import { useHover } from "@/app/stores";
import { RadixMarkdown } from "./RadixMarkdown";
import { slug } from "@/app/util/slugUtil";

export function DetailedView({ pages }: { pages: PageData[] }) {
  const hash = useHash();
  const page = pages.find((page) => slug(page.title) === hash);
  const { slug: hoverSlug } = useHover();

  const title = (
    <Heading as={"h2"} size={"6"}>
      {page
        ? page.title
        : pages.find((page) => page.sys.id === hoverSlug)?.title}
    </Heading>
  );

  return (
    <Flex
      className={"float"}
      flexBasis={"650px"}
      gap={"4"}
      onClick={() => setHash()}
      direction={"column"}
    >
      {title}
      {page && <PageDetails page={page} />}
    </Flex>
  );
}

function PageDetails({ page }: { page: PageData }) {
  const { description1, year } = page;
  const yearLabel = new Date(year).getFullYear();

  return (
    <div className="page-details fade-in">
      <RadixMarkdown text={description1} />
    </div>
  );
}
