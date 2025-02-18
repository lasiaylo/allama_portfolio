import React, { ReactNode } from "react";
import { Box, Flex } from "@radix-ui/themes";
import { Page } from "../App.tsx";
import slugify from "slugify";
import { Item, Link, List, Root } from "@radix-ui/react-navigation-menu";
import { NavLink } from "react-router";

export function PageSelect({ tabs, pages }: { tabs: string[]; pages: Page[] }) {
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
          to: `/${slugify(tab, { replacement: "-", lower: true })}`,
          label: tab.toUpperCase(),
        }))}
      />
      <Box pt={"5"}>
        <TabSelector
          tabs={pages.map((page) => ({
            to: `#${slugify(page.title, { replacement: "-", lower: true })}`,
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
