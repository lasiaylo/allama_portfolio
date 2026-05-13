"use client";

import Image from "next/image";
import { Box, Flex, Heading } from "@radix-ui/themes";
import React from "react";
import NextLink from "next/link";
import { PageSelect } from "@/app/components/pageSelect";
import { TabMeta } from "@/app/types";
import { useBounds } from "@/app/stores";
import classNames from "classnames";
import { isHashSet, useHash } from "@/app/hooks/useHashPage";

export const INFO_WIDTH = 220;
export const PROFILE_SIZE = 220;

export function Sidebar({
  name,
  profilePicUrl,
  tabs,
}: {
  name: string;
  profilePicUrl: string;
  tabs: Map<string, TabMeta>;
}) {
  const hasHash = isHashSet(useHash());
  return (
    <Flex
      className={"sidebar transparent"}
      flexGrow={"0"}
      flexShrink={"0"}
      direction={"column"}
      width={`${INFO_WIDTH}px`}
      gap={"4"}
    >
      <Flex className={"float-1"} position={"relative"} left={"-20px"}>
        <Image
          ref={(ref) => {
            if (ref == null) return;
            useBounds.setState((bounds) => ({
              bounds: { ...bounds.bounds, al: ref },
            }));
          }}
          className={classNames({ invisible: hasHash })}
          src={profilePicUrl}
          alt={"Allamaprabhu picture"}
          height={PROFILE_SIZE}
          width={PROFILE_SIZE}
        />
        <Box className={"blurred-edge "} />
      </Flex>
      <Flex className="float1" direction={"column"} gap={"4"} flexGrow={"1"}>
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
