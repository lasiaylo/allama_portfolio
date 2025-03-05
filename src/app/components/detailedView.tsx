"use client";

import { Box, Flex, Text } from "@radix-ui/themes";
import Image from "next/image";
import { PageTitle } from "@/app/components/pageTitle";
import React, { useEffect, useRef } from "react";
import classNames from "classnames";
import { PageData } from "@/app/types";
import useHashPage, { isHashSet, setHash } from "@/app/hooks/useHashPage";
import { useHover } from "@/app/stores";
import { animated } from "react-spring";
import { Markdown } from "@/app/components/markdown";

export const TOP_OFFSET = "25";

export function DetailedView({ pages }: { pages: PageData[] }) {
  const page = useHashPage(pages);
  const { id } = useHover();
  if (page === undefined && !isHashSet(id)) return;

  const onlyHover = page === undefined && id;
  return (
    <Flex
      className={classNames("float", {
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
        top={`${TOP_OFFSET}%`}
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
            <Flex className={"fade-in"} direction={"column"} gap={"4"}>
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
              <PageDetails page={page} />
            </Flex>
          </a>
        )}
      </Flex>
    </Flex>
  );
}

function PageDetails({ page }: { page: PageData }) {
  const ref = useRef();
  const { description, yearStart, yearFinished, roles } = page;
  const formattedFinished = new Date(yearFinished).getFullYear();
  const formattedStart = yearStart ? new Date(yearStart).getFullYear() : null;

  return (
    <Flex className="page-details dark" gap="9" width={"100%"}>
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
      <Box
        ref={(el) => {
          if (el == null) return;
          setOverflowClasses(el);
        }}
        className={"overflow"}
        overflowY={"scroll"}
        maxHeight={"200px"}
      >
        <Markdown text={description} />
      </Box>
    </Flex>
  );
}

// Sourced from : https://stackoverflow.com/questions/70970529/css-div-fade-scroll-styling
function setOverflowClasses(element: Element) {
  function setClasses({ currentTarget }: Event) {
    if (currentTarget == null) return;
    const el = currentTarget as Element;

    const isScrollable = el.scrollHeight > el.clientHeight;

    // GUARD: If element is not scrollable, remove all classes
    if (!isScrollable) {
      el.classList.remove("bottom-overflowing", "top-overflowing");
      return;
    }

    // Otherwise, the element is overflowing!
    // Now we just need to find out which direction it is overflowing to (can be both).
    // One pixel is added to the height to account for non-integer heights.
    const isScrolledToBottom =
      el.scrollHeight < el.clientHeight + el.scrollTop + 1;
    const isScrolledToTop = isScrolledToBottom ? false : el.scrollTop === 0;
    el.classList.toggle("bottom-overflowing", !isScrolledToBottom);
    el.classList.toggle("top-overflowing", !isScrolledToTop);
  }

  element.addEventListener("scroll", setClasses);
}
