"use client";

import { Flex, Heading } from "@radix-ui/themes";
import Image from "next/image";
import { Markdown } from "@/app/components/markdown";
import React from "react";
import NextLink from "next/link";
import { setSpotlight } from "@/app/stores";
import { PageSelect } from "@/app/components/pageSelect";
import { TabMeta } from "@/app/types";
import { ContactInfo } from "@/app/components/contactInfo";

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
      <PageSelect tabs={tabs} />
      <ContactInfo email={contact} />
    </Flex>
  );
}

export function GetCardStyle() {
  return "float-2";
}
