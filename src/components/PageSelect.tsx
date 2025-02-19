import React, { ReactNode } from "react";
import { Box, Flex } from "@radix-ui/themes";
import { Page } from "../App.tsx";
import { Item, Link, List, Root } from "@radix-ui/react-navigation-menu";
import { NavLink } from "react-router";
import { slug } from "../Util/slugUtil.ts";

export function PageSelect({
  tabs,
  pages,
  currTab,
}: {
  tabs: string[];
  pages: Page[] | undefined;
  currTab: string | undefined;
  currPage: number | undefined;
}) {
  const p: Page[] = pages ?? [];
  const prefix = currTab ? `/${currTab}` : "";
  return (
    <Flex
      className={"page-select"}
      direction={"column"}
      position={"absolute"}
      right={"0"}
      top={"20%"}
    >
      <TabSelector
        tabs={tabs.map((tab) => ({
          to: `/${slug(tab)}`,
          label: tab.toUpperCase(),
        }))}
      />
      <Box pt={"5"}>
        <TabSelector
          tabs={p.map((page) => ({
            to: `${prefix}/${slug(page.title)}`,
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
      <Link className="NavigationMenuLink" href={href}>
        <NavLink to={href}>{children}</NavLink>
      </Link>
    </Item>
  );
}
