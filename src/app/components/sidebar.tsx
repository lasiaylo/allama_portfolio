import { Box, Flex, Heading, Text } from "@radix-ui/themes";
import Image from "next/image";
import React from "react";
import NextLink from "next/link";
import { PageSelect } from "@/app/components/pageSelect";
import { TabMeta } from "@/app/types";
import { RadixMarkdown } from "@/app/components/RadixMarkdown";

export const INFO_WIDTH = 200;

export function Sidebar({
  name,
  profilePicUrl,
  description,
  tabs,
  contact,
}: {
  name: string;
  profilePicUrl: string;
  description: string;
  tabs: Map<string, TabMeta>;
  contact: string;
}) {
  return (
    <Flex
      className={"float transparent"}
      p={"2"}
      direction={"column"}
      flexGrow={"0"}
      flexShrink={"0"}
      flexBasis={`${INFO_WIDTH}px`}
      gap={"4"}
    >
      <NextLink href={"/"}>
        <Heading>{name}</Heading>
      </NextLink>
      <Image
        src={profilePicUrl}
        alt={"Allamaprabhu picture"}
        height={"150"}
        width={"150"}
      />
      <RadixMarkdown text={description} />
      <Flex mt={"3"} direction={"column"} gap={"4"}>
        <PageSelect tabs={tabs} />
      </Flex>
      <Box mt={"auto"}>
        <Text size={"2"}>{contact}</Text>
      </Box>
    </Flex>
  );
}
