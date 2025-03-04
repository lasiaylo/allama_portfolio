"use client";

import { Box, Flex, Text } from "@radix-ui/themes";
import Image from "next/image";
import { PageTitle } from "@/app/components/pageTitle";
import React from "react";
import classNames from "classnames";
import { PageData } from "@/app/types";
import useHashPage, { isHashSet, setHash } from "@/app/hooks/useHashPage";
import { useHover } from "@/app/stores";
import { animated, useSpring } from "react-spring";
import { Markdown } from "@/app/components/markdown";

const COLOR = `0, 0, 0`;

export function DetailedView({ pages }: { pages: PageData[] }) {
  const page = useHashPage(pages);
  const { id } = useHover();
  if (page === undefined && !isHashSet(id)) return;

  const onlyHover = page === undefined && id;
  return (
    <Flex
      className={classNames("debug-blue", "float", {
        "no-select": onlyHover,
      })}
      position={"absolute"}
      width={"100%"}
      height={"100%"}
      justify={"center"}
      onClick={() => setHash()}
    >
      <animated.div />
      <Flex
        direction={"column"}
        position={"absolute"}
        align={"center"}
        top={"30%"}
        maxWidth={"600px"}
      >
        {onlyHover && (
          <Flex
            height={"360px"}
            width={"600px"}
            justify={"center"}
            align={"center"}
          >
            <PageTitle
              hover={pages.find((page) => page.sys.id === id)?.title}
            />
          </Flex>
        )}
        {page && (
          <a href={page.link}>
            <Flex justify={"center"} align={"center"}>
              <Image
                className={"image"}
                src={page?.previewImage.url}
                alt={`${page.title} preview`}
                height={"360"}
                width={"600"}
              />
              <PageTitle selected={page} />
            </Flex>
          </a>
        )}
        {page && <PageDetails page={page} />}
      </Flex>
    </Flex>
  );
}

function PageDetails({ page }: { page: PageData }) {
  const { description, yearStart, yearFinished, roles } = page;
  const formattedFinished = new Date(yearFinished).getFullYear();
  const formattedStart = yearStart ? new Date(yearStart).getFullYear() : null;
  return (
    <Flex className="card page-details" p="2" pt="4" gap="6" width={"100%"}>
      <Flex direction={"column"} gap={"3"}>
        <Text>
          {formattedStart == null
            ? formattedFinished
            : `${formattedStart} – ${formattedFinished}`}
        </Text>
        <ul>
          {roles.map((role, i) => (
            <li key={i}>{role}</li>
          ))}
        </ul>
      </Flex>
      <Box>
        <Markdown text={description} />
      </Box>
    </Flex>
  );
}
