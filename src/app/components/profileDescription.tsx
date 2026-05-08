"use client";
import useWindowDimensions from "@/app/util/useWindowDimension";
import { PROFILE_SIZE, TOP_OFFSET } from "@/app/components/sidebar";
import { Box, Flex, Heading } from "@radix-ui/themes";
import { RadixMarkdown } from "@/app/components/RadixMarkdown";
import React from "react";

export default function ProfileDescription({
  description,
}: {
  description: string;
}) {
  // const { height } = useWindowDimensions();
  const height = 0;
  const top = (height * TOP_OFFSET) / 100 + PROFILE_SIZE + 54;

  return (
    <Flex
      className={"fill float-1"}
      position={"relative"}
      direction={"column"}
      justify={"center"}
      align={"center"}
    >
      <Flex className={"scroll fill"} gap={"4"} justify="center">
        <Flex
          className={"fill"}
          maxWidth={"750px"}
          direction={"column"}
          gap={"4"}
        >
          <Heading
            mt={`40vh`}
            className="transparent fade-in"
            as={"h2"}
            size={"6"}
          >
            About
          </Heading>
          <Flex direction={"column"} width={"60%"} flexShrink={"0"}>
            <RadixMarkdown text={description} />
          </Flex>
        </Flex>
      </Flex>
    </Flex>
  );
}
