import { Box, Flex, Heading, Text } from "@radix-ui/themes";
import Image from "next/image";
import { Markdown } from "@/app/components/markdown";
import React from "react";
import NextLink from "next/link";
import { PageSelect } from "@/app/components/pageSelect";
import { TabMeta } from "@/app/types";

export const INFO_WIDTH = 300;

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
      className={"float"}
      p={"2"}
      direction={"column"}
      width={`${INFO_WIDTH}px`}
      gap={"4"}
    >
      <NextLink href={"/"}>
        <Heading>{name}</Heading>
      </NextLink>
      <Image
        src={profilePicUrl}
        alt={"Allamaprabhu picture"}
        height={"125"}
        width={"125"}
      />
      <Markdown text={description} />
      <PageSelect tabs={tabs} />
      <Box mt={"auto"}>
        <Text>{contact}</Text>
      </Box>
    </Flex>
  );
}
