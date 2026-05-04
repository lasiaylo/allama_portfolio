"use client";

import { Box, Flex, Heading, IconButton } from "@radix-ui/themes";
import React from "react";
import { PageData } from "@/app/types";
import { getPageForHash, setHash, useHash } from "@/app/hooks/useHashPage";
import { RadixMarkdown } from "./RadixMarkdown";
import { AspectRatio } from "@radix-ui/react-aspect-ratio";
import Image from "next/image";
import { Cross2Icon } from "@radix-ui/react-icons";
import classNames from "classnames";
export function DetailedView({ pages }: { pages: PageData[] }) {
  const hash = useHash();
  const page = pages.length === 1 ? pages[0] : getPageForHash(pages, hash);
  const images = page?.images.items;
  const isSinglePage = pages.length === 1;

  return (
    <Flex
      className={classNames("scroll", "fill", { "float-1": isSinglePage })}
      gap={"4"}
      justify="center"
    >
      {!isSinglePage && (
        <Flex position={"sticky"} top={"0"}>
          <IconButton
            className={"button"}
            variant={"soft"}
            size={"3"}
            radius={"full"}
            color={"gray"}
            highContrast
            onClick={() => setHash()}
          >
            <Cross2Icon />
          </IconButton>
        </Flex>
      )}
      <Flex
        className={"fill"}
        maxWidth={"750px"}
        direction={"column"}
        gap={"3"}
      >
        <Flex
          flexShrink={"0"}
          position={"relative"}
          height={"40%"}
          justify={"end"}
        >
          {page && !isSinglePage && (
            <Image
              src={page.previewImage.url}
              alt={`${page.title} thumbnail`}
              fill
              objectFit={"contain"}
              objectPosition={"bottom"}
            />
          )}
        </Flex>
        <Flex
          flexBasis={"220px"}
          flexShrink={"0"}
          flexGrow={"0"}
          gap={"4"}
          direction={"column"}
        >
          {page && (
            <Heading className="transparent fade-in" as={"h2"} size={"6"}>
              {page.title}
            </Heading>
          )}
          {page && <PageDetails page={page} />}
        </Flex>
        {page &&
          images &&
          images.map((image, i) => (
            <Box key={i}>
              <AspectRatio ratio={16 / 9}>
                <Image
                  src={image.url}
                  alt={`${page.title} screen grab ${i}`}
                  fill={true}
                  objectFit={"contain"}
                />
              </AspectRatio>
            </Box>
          ))}
      </Flex>
    </Flex>
  );
}

function PageDetails({ page }: { page: PageData }) {
  const { description1 } = page;

  return (
    <div className="page-details fade-in">
      <RadixMarkdown text={description1} />
    </div>
  );
}
