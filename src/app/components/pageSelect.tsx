import React, { ReactNode } from "react";
import { Box, Flex } from "@radix-ui/themes";
import { PageData } from "../page";
import { Item, Link, List, Root } from "@radix-ui/react-navigation-menu";
import NextLink from "next/link";
import { slug } from "@/app/util/slugUtil";

const PATH = "/p/";

export function GetPageHref(page: PageData) {
  return `#${slug(page.title)}`;
}

export function PageSelect({
  tabs,
  pages,
}: {
  tabs: string[];
  pages: PageData[] | undefined;
}) {
  const p: PageData[] = pages ?? [];
  return (
    <Flex
      className={"page-select card"}
      p={"2"}
      direction={"column"}
      position={"absolute"}
      right={"0"}
      top={"20%"}
    >
      <TabSelector
        tabs={tabs.map((tab) => ({
          to: `${PATH}${slug(tab)}`,
          label: tab.toUpperCase(),
        }))}
      />
      <Box pt={"5"}>
        <TabSelector
          tabs={p.map((page) => ({
            to: GetPageHref(page),
            label: page.title.toLowerCase(),
          }))}
        />
      </Box>
    </Flex>
  );
}

function TabSelector({
  tabs,
}: {
  tabs: {
    to: string;
    label: string;
  }[];
}) {
  return (
    <Root orientation={"vertical"}>
      <List>
        {tabs.map((tab, i) => (
          <SelectorItem key={i} href={tab.to}>
            {tab.label}
          </SelectorItem>
        ))}
      </List>
    </Root>
  );
}

function SelectorItem({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Item>
      <Link asChild className="NavigationMenuLink">
        <NextLink href={href} prefetch={true}>
          {children}
        </NextLink>
      </Link>
    </Item>
  );
}
