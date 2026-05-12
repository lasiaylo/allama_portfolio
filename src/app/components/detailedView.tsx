"use client";

import { Box, Flex, Heading, IconButton } from "@radix-ui/themes";
import React from "react";
import { PageData } from "@/app/types";
import { getPageForHash, setHash, useHash } from "@/app/hooks/useHashPage";
import { RadixMarkdown } from "./RadixMarkdown";
import { AspectRatio } from "@radix-ui/react-aspect-ratio";
import Image from "next/image";
import { Cross2Icon } from "@radix-ui/react-icons";

export function DetailedView({ pages }: { pages: PageData[] }) {
  const hash = useHash();
  const page = pages.length === 1 ? pages[0] : getPageForHash(pages, hash);
  if (page == undefined) return;
  const images = page?.images.items;

  return (
    <Flex className={"scroll fill"} gap={"4"} justify="center">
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
      <Flex
        className={"fill heading-top"}
        maxWidth={"750px"}
        direction={"column"}
        gap={"3"}
        position={"relative"}
      >
        <Flex
          position={"absolute"}
          top={"0"}
          left={"0"}
          right={"0"}
          height={"40%"}
          justify={"end"}
        >
          {images && images?.length > 0 && (
            <Image
              src={images[0].url}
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
          <Heading className="transparent fade-in" as={"h2"} size={"6"}>
            {page.title}
          </Heading>
          <PageDetails
            description1={page.description1}
            description2={page.description2}
          />
        </Flex>
        {images &&
          images.length > 1 &&
          images.slice(1).map((image, i) => (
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

export function PageDetails({
  description1,
  description2,
}: {
  description1: string;
  description2: string;
}) {
  return (
    <Flex className="fade-in" gap={"6"}>
      <Flex direction={"column"} width={"60%"} flexShrink={"0"}>
        <RadixMarkdown text={description1} />
      </Flex>
      <Flex direction={"column"}>
        <RadixMarkdown text={description2} />
      </Flex>
    </Flex>
  );
}
