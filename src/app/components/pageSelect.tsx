"use client";

import React from "react";
import { Box, Link as RadixLink, Text } from "@radix-ui/themes";
import { Item, Link, List, Root } from "@radix-ui/react-navigation-menu";
import NextLink from "next/link";
import classNames from "classnames";
import { setHover } from "@/app/stores";
import { setHash, useHash } from "@/app/hooks/useHashPage";
import { usePathname } from "next/navigation";
import { slug } from "@/app/util/slugUtil";
import { TabMeta } from "@/app/types";

export function PageSelect({ tabs }: { tabs: Map<string, TabMeta> }) {
  const currTab = slug(usePathname());
  const hash = useHash();

  const currPages = tabs.get(currTab)?.pages;
  return (
    <>
      <TabSelector
        tabs={tabs
          .values()
          .map((tab) => ({
            href: `/${slug(tab.name)}`,
            label: tab.name.toUpperCase(),
            id: slug(tab.name),
          }))
          .toArray()}
        selectedTab={currTab}
      />
      <Box pl={"4"}>
        <TabSelector
          // @ts-ignore
          tabs={currPages.map((page) => ({
            href: page.title.toLowerCase(),
            label: page.title.toLowerCase(),
            id: page.sys.id,
          }))}
          onHover={setHover}
          isHash={true}
          selectedTab={slug(hash)}
        />
      </Box>
    </>
  );
}

export function TabSelector({
  tabs,
  onHover,
  isHash,
  selectedTab,
}: {
  tabs: {
    id: string;
    label: string;
    href: string;
  }[];
  onHover?: (id?: string) => void;
  isHash?: boolean;
  selectedTab?: string;
}) {
  return (
    <Root orientation={"vertical"}>
      <List>
        {tabs.map(({ href, label, id }, i) => (
          <Item
            key={i}
            className={classNames({
              selected: slug(label) === selectedTab,
            })}
            onMouseEnter={() => (onHover ? onHover(id) : {})}
            onMouseLeave={() => (onHover ? onHover() : {})}
          >
            <Link className="NavigationMenuLink">
              {isHash ? (
                <RadixLink
                  size={"2"}
                  href={`#${slug(href)}`}
                  onClick={() => setHash(href)}
                  color={"gray"}
                  highContrast
                  underline={"hover"}
                >
                  {label}
                </RadixLink>
              ) : (
                <NextLink href={href}>
                  <Text
                    className={"rt-Link underline-auto"}
                    size={"2"}
                    color={"gray"}
                    highContrast
                  >
                    {label}
                  </Text>
                </NextLink>
              )}
            </Link>
          </Item>
        ))}
      </List>
    </Root>
  );
}
