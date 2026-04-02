"use client";

import React from "react";
import { Flex } from "@radix-ui/themes";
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
