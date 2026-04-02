"use client";

import React from "react";
import { Box, Flex } from "@radix-ui/themes";
import { Item, Link, List, Root } from "@radix-ui/react-navigation-menu";
import NextLink from "next/link";
import classNames from "classnames";
import { PageData } from "@/app/types";
import { setHover, setSpotlight } from "@/app/stores";
import useHashPage, { setHash } from "@/app/hooks/useHashPage";
import { usePathname } from "next/navigation";

export function PageSelect({
  pages,
}: {
  tabs: string[];
  pages: PageData[];
  selectedTab?: string;
}) {
  const p: PageData[] = pages ?? [];
  const selectedPage = useHashPage(pages ?? []);
  return (
    <Flex
      direction={"column"}
      top={"0"}
      gap={"4"}
      onMouseEnter={() => setSpotlight(true)}
      onMouseLeave={() => setSpotlight(false)}
    >
      <TabSelector
        tabs={p.map((page) => ({
          href: page.title.toLowerCase(),
          label: page.title.toLowerCase(),
          id: page.sys.id,
        }))}
        onHover={setHover}
        isHash={true}
      />
    </Flex>
  );
}

export function TabSelector({
  tabs,
  onHover,
  isHash,
}: {
  tabs: {
    id: string;
    label: string;
    href: string;
  }[];
  onHover?: (id?: string) => void;
  isHash?: boolean;
}) {
  const pathname = usePathname();
  return (
    <Root orientation={"vertical"}>
      <List>
        {tabs.map(({ href, label, id }, i) => (
          <Item
            key={i}
            className={classNames({
              selected: href === (isHash ? href : pathname),
            })}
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
