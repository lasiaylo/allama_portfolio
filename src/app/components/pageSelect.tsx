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

  const pages = tabs.get(currTab)?.pages ?? [];
  return (
    <>
      <Root orientation={"vertical"}>
        <List>
          {tabs
            .values()
            .toArray()
            .map((tab, i) => {
              const href = `/${slug(tab.name)}`;
              const label = tab.name.toUpperCase();
              return (
                <Item
                  key={i}
                  className={classNames({
                    selected: slug(label) === currTab,
                  })}
                >
                  <NextLink href={href}>
                    <Text
                      className={"rt-Link underline-auto"}
                      size={"3"}
                      color={"gray"}
                      highContrast
                    >
                      {label}
                    </Text>
                  </NextLink>
                </Item>
              );
            })}
        </List>
      </Root>

      {pages.length > 1 && (
        <Root orientation={"vertical"}>
          <List>
            {pages.map((page, i) => {
              const href = slug(page.title);
              const label = page.title.toLowerCase();
              return (
                <Item
                  key={`${currTab}-${i}`}
                  className={classNames("fade-in-slow", {
                    selected: slug(label) === hash,
                  })}
                  style={{ animationDelay: `${i * 0.125 + 0.1}s` }}
                >
                  <Link asChild className="NavigationMenuLink">
                    <RadixLink
                      size={"3"}
                      href={`#${href}`}
                      onClick={() => setHash(href)}
                      color={"gray"}
                      highContrast
                      underline={"hover"}
                      onMouseEnter={() => setHover(href)}
                      onMouseLeave={() => setHover()}
                    >
                      {label}
                    </RadixLink>
                  </Link>
                </Item>
              );
            })}
          </List>
        </Root>
      )}
    </>
  );
}
