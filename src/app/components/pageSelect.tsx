"use client";

import React, { ReactNode } from "react";
import { Flex } from "@radix-ui/themes";
import { Item, Link, List, Root } from "@radix-ui/react-navigation-menu";
import NextLink from "next/link";
import { slug } from "@/app/util/slugUtil";
import classNames from "classnames";
import { PageData } from "@/app/types";
import { useParams } from "next/navigation";

const PATH = "/";

export function GetPageHref(page: PageData) {
  return `#${slug(page.title)}`;
}

export function PageSelect({
  tabs,
  pages,
  selectedTab,
  selectedPage,
  setHover,
}: {
  tabs: string[];
  pages: PageData[] | undefined;
  selectedTab?: string;
  selectedPage?: string;
  setHover: (
    value:
      | ((prevState: string | undefined) => string | undefined)
      | string
      | undefined,
  ) => void;
}) {
  const params = useParams();
  const p: PageData[] = pages ?? [];
  return (
    <Flex
      className={"page-select card"}
      p={"2"}
      direction={"column"}
      position={"absolute"}
      left={"220px"}
      top={"0"}
      gap={"3"}
    >
      <TabSelector
        tabs={tabs.map((tab) => ({
          href: `${PATH}${slug(tab)}`,
          label: tab.toUpperCase(),
          id: slug(tab),
        }))}
        selectedId={selectedTab ?? ""}
      />
      <TabSelector
        tabs={p.map((page) => ({
          href: GetPageHref(page),
          label: page.title.toLowerCase(),
          id: page.sys.id,
        }))}
        selectedId={selectedPage ?? ""}
        onHover={setHover}
      />
    </Flex>
  );
}

export function TabSelector({
  tabs,
  selectedId,
  onHover,
}: {
  tabs: {
    id: string;
    label: string;
    href: string;
  }[];
  selectedId: string;
  onHover?: (id?: string) => void;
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
              <NextLink href={href} prefetch={true}>
                {label}
              </NextLink>
            </Link>
          </Item>
        ))}
      </List>
    </Root>
  );
}
