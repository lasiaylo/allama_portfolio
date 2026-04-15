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

  const titleLabel = page
    ? page.title
    : pages.find((page) => slug(page.title) === hoverSlug)?.title;

  return (
    <Flex
      className={"float transparent"}
      flexBasis={"220px"}
      flexShrink={"0"}
      gap={"4"}
      onClick={() => setHash()}
      direction={"column"}
    >
      {titleLabel && (
        <Heading className="fade-in" as={"h2"} size={"6"}>
          {titleLabel}
        </Heading>
      )}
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
