"use client";

import Image from "next/image";
import { Box, Flex, Heading, Text } from "@radix-ui/themes";
import React from "react";
import NextLink from "next/link";
import { PageSelect } from "@/app/components/pageSelect";
import { TabMeta } from "@/app/types";
import { useBounds } from "@/app/stores";

export const INFO_WIDTH = 200;
export const PROFILE_SIZE = 200;
export const TOP_OFFSET = 20;

export function Sidebar({
  name,
  profilePicUrl,
  tabs,
}: {
  name: string;
  profilePicUrl: string;
  tabs: Map<string, TabMeta>;
}) {
  return (
    <Flex
      className={"sidebar transparent"}
      p={"2"}
      direction={"column"}
      width={`${INFO_WIDTH}px`}
      mt={`${TOP_OFFSET}vh`}
      gap={"4"}
    >
      <Image
        ref={(ref) => {
          if (ref == null) return;
          useBounds.setState((bounds) => ({
            bounds: { ...bounds.bounds, al: ref },
          }));
        }}
        className={"float-sink circle"}
        src={profilePicUrl}
        alt={"Allamaprabhu picture"}
        height={PROFILE_SIZE}
        width={PROFILE_SIZE}
      />
      <Flex className="float-1" direction={"column"} gap={"4"} flexGrow={"1"}>
        <NextLink href={"/"}>
          <Heading>{name}</Heading>
        </NextLink>
        <Flex direction={"column"} gap={"4"}>
          <PageSelect tabs={tabs} />
        </Flex>
      </Flex>
    </Flex>
  );
}
