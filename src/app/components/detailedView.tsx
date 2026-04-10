"use client";

import { Flex, Heading, Text } from "@radix-ui/themes";
import React from "react";
import { PageData } from "@/app/types";
import useHashPage, { setHash } from "@/app/hooks/useHashPage";
import { setSpotlight, useHover } from "@/app/stores";
import { Markdown } from "@/app/components/markdown";

export function DetailedView({ pages }: { pages: PageData[] }) {
  const page = useHashPage(pages);
  const { id } = useHover();

  const title = (
    <Heading as={"h2"} size={"8"}>
      {page ? page.title : pages.find((page) => page.sys.id === id)?.title}
    </Heading>
  );

  return (
    <Flex
      className={"float"}
      height={"650px"}
      gap={"5"}
      onClick={() => setHash()}
      direction={"column"}
      onMouseEnter={() => setSpotlight(true)}
      onMouseLeave={() => setSpotlight(false)}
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
    <Flex className="page-details fade-in" gap="6">
      <Text as={"p"}>{yearLabel}</Text>
      <Markdown text={description1} />
    </Flex>
  );
}
