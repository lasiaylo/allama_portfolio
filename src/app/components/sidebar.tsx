"use client";

import { Box, Flex, Heading, Text } from "@radix-ui/themes";
import Image from "next/image";
import { Markdown } from "@/app/components/markdown";
import React from "react";
import NextLink from "next/link";
import { setSpotlight } from "@/app/stores";
import { TabSelector } from "@/app/components/pageSelect";
import { slug } from "@/app/util/slugUtil";

export const INFO_WIDTH = 220;

export function Sidebar({
  name,
  profilePicUrl,
  description,
  tabNames,
}: {
  name: string;
  profilePicUrl: string;
  description: string;
  tabNames: string[];
}) {
  return (
    <Flex
      className={GetCardStyle()}
      p={"2"}
      direction={"column"}
      width={`${INFO_WIDTH}px`}
      gap={"4"}
      onMouseEnter={() => setSpotlight(true)}
      onMouseLeave={() => setSpotlight(false)}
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
      <Box pt={"4"}>
        <TabSelector
          tabs={tabNames.map((tab) => ({
            href: `/${slug(tab)}`,
            label: tab.toUpperCase(),
            id: slug(tab),
          }))}
        />
      </Box>
    </Flex>
  );
}

export function ContactInfo({ email }: { email: string }) {
  return (
    <Box
      className={GetCardStyle()}
      p={"2"}
      position={"absolute"}
      bottom="0"
      right={"0"}
      onMouseOver={() => setSpotlight(true)}
      onMouseLeave={() => setSpotlight(false)}
    >
      <Text>{email}</Text>
    </Box>
  );
}

export function GetCardStyle() {
  return "transparent float-2 light";
}
