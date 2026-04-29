"use client";

import { Box, Flex, Heading, IconButton } from "@radix-ui/themes";
import React from "react";
import { PageData } from "@/app/types";
import { getPageForHash, setHash, useHash } from "@/app/hooks/useHashPage";
import { useHover } from "@/app/stores";
import { RadixMarkdown } from "./RadixMarkdown";
import { AspectRatio } from "@radix-ui/react-aspect-ratio";
import Image from "next/image";
import { Cross2Icon } from "@radix-ui/react-icons";

export function DetailedView({ pages }: { pages: PageData[] }) {
  const hash = useHash();
  const page = getPageForHash(pages, hash);
  const { slug: hoverSlug } = useHover();

  const titleLabel = page
    ? page.title
    : getPageForHash(pages, hoverSlug)?.title;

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
          {page && (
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
          {titleLabel && (
            <Heading
              className="float-1 transparent fade-in"
              as={"h2"}
              size={"6"}
            >
              {titleLabel}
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
  const { description1, year } = page;

  return (
    <div className="page-details fade-in">
      <RadixMarkdown text={description1} />
    </div>
  );
}
