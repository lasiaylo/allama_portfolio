"use client";

import Image from "next/image";
import { Box, Flex, Heading, Text } from "@radix-ui/themes";
import React from "react";
import NextLink from "next/link";
import { PageSelect } from "@/app/components/pageSelect";
import { TabMeta } from "@/app/types";
import { useBounds } from "@/app/stores";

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
      className={"sidebar transparent"}
      p={"2"}
      direction={"column"}
      width={`${INFO_WIDTH}px`}
      mt={"20vh"}
      ml={"25%"}
      gap={"4"}
    >
      <Image
        ref={(ref) => {
          if (ref == null) return;
          useBounds.setState((bounds) => ({
            bounds: { ...bounds.bounds, al: ref },
          }));
        }}
        className={"float-sink"}
        src={profilePicUrl}
        alt={"Allamaprabhu picture"}
        height={"200"}
        width={"200"}
      />
      <Flex className="float-1" direction={"column"} gap={"4"} flexGrow={"1"}>
        <NextLink href={"/"}>
          <Heading>{name}</Heading>
        </NextLink>
        <Flex direction={"column"} gap={"4"}>
          <PageSelect tabs={tabs} />
        </Flex>
        <Box mt={"auto"}>
          <Text size={"2"}>{contact}</Text>
        </Box>
      </Flex>
    </Flex>
  );
}
