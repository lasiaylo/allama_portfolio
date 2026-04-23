"use client";

import React from "react";
import { Link as RadixLink, Text } from "@radix-ui/themes";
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

  const currPages = tabs.get(currTab)?.pages ?? [];
  return (
    <>
      <TabSelector
        tabs={tabs
          .values()
          .map((tab) => ({
            href: `/${slug(tab.name)}`,
            label: tab.name.toUpperCase(),
          }))
          .toArray()}
        selectedTab={currTab}
      />
      <TabSelector
        // @ts-ignore
        tabs={currPages.map((page) => ({
          href: slug(page.title),
          label: page.title.toLowerCase(),
        }))}
        onHover={setHover}
        isHash={true}
        selectedTab={hash}
      />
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
        {tabs.map(({ href, label }, i) => (
          <Item
            key={i}
            className={classNames({
              selected: slug(label) === selectedTab,
            })}
          >
            <Link asChild className="NavigationMenuLink">
              {isHash ? (
                <RadixLink
                  size={"3"}
                  href={`#${href}`}
                  onClick={() => setHash(href)}
                  color={"gray"}
                  highContrast
                  underline={"hover"}
                  onMouseEnter={() => (onHover ? onHover(href) : {})}
                  onMouseLeave={() => (onHover ? onHover() : {})}
                >
                  {label}
                </RadixLink>
              ) : (
                <NextLink href={href}>
                  <Text
                    className={"rt-Link underline-auto"}
                    size={"3"}
                    color={"gray"}
                    highContrast
                    onMouseEnter={() => (onHover ? onHover(href) : {})}
                    onMouseLeave={() => (onHover ? onHover() : {})}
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
