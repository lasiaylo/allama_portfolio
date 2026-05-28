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
  return (
    <Flex
      className={"fill float1"}
      position={"relative"}
      direction={"column"}
      justify={"center"}
      align={"center"}
      style={{ marginLeft: "var(--heading-left)" }}
    >
      <Flex className={"fade-in scroll fill"} gap={"4"} justify="center">
        <Flex
          className={"fill "}
          maxWidth={"750px"}
          direction={"column"}
          gap={"4"}
          justify={"center"}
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
