"use client";

import { Flex, Heading, Text } from "@radix-ui/themes";
import React from "react";
import { PageData } from "@/app/types";
import useHashPage, { setHash } from "@/app/hooks/useHashPage";
import { useHover } from "@/app/stores";
import Markdown from "react-markdown";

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
      <Text as={"p"}>yearLabel</Text>
      <Markdown
        components={{
          p: ({ children }) => <p>{children}</p>,
          a: ({ href, children }) => <link href={href}>{children}</link>,
        }}
      >
        {description1}
      </Markdown>
    </div>
  );
}
