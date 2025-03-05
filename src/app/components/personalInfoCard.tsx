"use client";

import { Box, Flex, Heading, Text } from "@radix-ui/themes";
import Image from "next/image";
import { Markdown } from "@/app/components/markdown";
import React from "react";
import { isHashSet, useHash } from "@/app/hooks/useHashPage";
import classNames from "classnames";
import NextLink from "next/link";
import { setSpotlight } from "@/app/stores";

export function PersonalInfoCard({
  name,
  profilePicUrl,
  description,
}: {
  name: string;
  profilePicUrl: string;
  description: string;
}) {
  return (
    <Flex
      className={classNames("card", useTransitionColor())}
      position={"absolute"}
      p={"2"}
      direction={"column"}
      maxWidth={"220px"}
      gap={"4"}
      onMouseOver={() => setSpotlight(true)}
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
    </Flex>
  );
}

export function ContactInfo({ email }: { email: string }) {
  return (
    <Box
      className={classNames("card", useTransitionColor())}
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

export function useTransitionColor() {
  const isHash = isHashSet(useHash());
  return {
    transition: true,
    dark: isHash,
    light: !isHash,
  };
}
