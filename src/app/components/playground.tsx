"use client";

import { Flex } from "@radix-ui/themes";
import { PageData } from "@/app/page";
import Image from "next/image";
import { GetPageHref, PageSelect } from "@/app/components/pageSelect";
import React from "react";
import NextLink from "next/link";

export function Playground({
  tabNames,
  pages,
}: {
  tabNames: string[];
  pages: PageData[];
}) {
  console.log("PLAYGROUND");
  return (
    <>
      <PageSelect tabs={tabNames} pages={pages} />
      {/*<Flex*/}
      {/*  className={"debug-blue"}*/}
      {/*  // width={"100%"}*/}
      {/*  // height={"100%"}*/}
      {/*  top={"0"}*/}
      {/*  justify={"center"}*/}
      {/*  align={"center"}*/}
      {/*>*/}
      <Scatter pages={pages} />
      {/*</Flex>*/}
    </>
  );
}

function Scatter({ pages }: { pages: PageData[] }) {
  return (
    <Flex className={"debug-red"} gap={"8"} wrap={"wrap"}>
      {pages.map((page, i) => (
        <NextLink href={GetPageHref(page)} prefetch={true}>
          <Image
            className={"image"}
            key={i}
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
