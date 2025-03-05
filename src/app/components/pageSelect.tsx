"use client";

import React from "react";
import { Box, Flex } from "@radix-ui/themes";
import { Item, Link, List, Root } from "@radix-ui/react-navigation-menu";
import NextLink from "next/link";
import { slug } from "@/app/util/slugUtil";
import classNames from "classnames";
import { PageData } from "@/app/types";
import { setHover, setSpotlight } from "@/app/stores";
import useHashPage, { setHash } from "@/app/hooks/useHashPage";
import { GetCardStyle, INFO_WIDTH } from "@/app/components/personalInfoCard";

const PATH = "/";

export function PageSelect({
  tabs,
  pages,
  selectedTab,
}: {
  tabs: string[];
  pages: PageData[];
  selectedTab?: string;
}) {
  const p: PageData[] = pages ?? [];
  const selectedPage = useHashPage(pages ?? []);
  return (
    <Flex
      className={GetCardStyle()}
      direction={"column"}
      position={"absolute"}
      left={`${INFO_WIDTH - 1}px`}
      top={"0"}
      gap={"4"}
      onMouseEnter={() => setSpotlight(true)}
      onMouseLeave={() => setSpotlight(false)}
    >
      <Box pt={"4"}>
        <TabSelector
          tabs={tabs.map((tab) => ({
            href: `${PATH}${slug(tab)}`,
            label: tab.toUpperCase(),
            id: slug(tab),
          }))}
          selectedId={slug(selectedTab ?? "")}
        />
      </Box>
      <TabSelector
        tabs={p.map((page) => ({
          href: page.title.toLowerCase(),
          label: page.title.toLowerCase(),
          id: page.sys.id,
        }))}
        selectedId={selectedPage?.sys.id ?? ""}
        onHover={setHover}
        isHash={true}
      />
    </Flex>
  );
}

export function TabSelector({
  tabs,
  selectedId,
  onHover,
  isHash,
}: {
  tabs: {
    id: string;
    label: string;
    href: string;
  }[];
  selectedId: string;
  onHover?: (id?: string) => void;
  isHash?: boolean;
}) {
  return (
    <Root orientation={"vertical"}>
      <List>
        {tabs.map(({ href, label, id }, i) => (
          <Item
            key={i}
            className={classNames({ selected: id === selectedId })}
            onMouseEnter={() => (onHover ? onHover(id) : {})}
            onMouseLeave={() => (onHover ? onHover() : {})}
          >
            <Link asChild className="NavigationMenuLink">
              {isHash ? (
                <Flex onClick={() => setHash(href)}>{label}</Flex>
              ) : (
                <NextLink href={href} prefetch={true}>
                  {label}
                </NextLink>
              )}
            </Link>
          </Item>
        ))}
      </List>
    </Root>
  );
}
