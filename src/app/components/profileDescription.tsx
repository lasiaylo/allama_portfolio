"use client";
import { PROFILE_SIZE, TOP_OFFSET } from "@/app/components/sidebar";
import { Flex, Heading } from "@radix-ui/themes";
import React from "react";
import { PageDetails } from "@/app/components/detailedView";

export default function ProfileDescription({
  description1,
  description2,
}: {
  description1: string;
  description2: string;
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
      <Flex className={"fade-in scroll fill"} gap={"4"} justify="center">
        <Flex
          className={"fill heading-top"}
          maxWidth={"750px"}
          direction={"column"}
          gap={"4"}
        >
          <Heading as={"h2"} size={"6"}>
            About Me
          </Heading>
          <PageDetails
            description1={description1}
            description2={description2}
          ></PageDetails>
        </Flex>
      </Flex>
    </Flex>
  );
}
