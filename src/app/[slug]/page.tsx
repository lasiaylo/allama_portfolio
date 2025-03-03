import "@radix-ui/themes/styles.css";
import { FetchPages, FetchTabNames } from "@/lib/contentful";
import { Playground } from "@/app/components/playground";
import React from "react";
import { slug } from "@/app/util/slugUtil";
import { PageData } from "@/app/types";
import { Flex } from "@radix-ui/themes";
import { Scatter } from "@/app/components/scatter";
import { PageSelect } from "@/app/components/pageSelect";
import { PageDetailedView } from "@/app/components/pageDetailedView";

// Return a list of `params` to populate the [slug] dynamic segment
export async function generateStaticParams() {
  // @ts-ignore
  const tabNames: string[] = (await FetchTabNames()).map((tab) =>
    slug(tab.name),
  );

  return tabNames.map((name) => ({
    slug: name,
  }));
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  // @ts-ignore
  const tabNames: string[] = (await FetchTabNames()).map((tab) => tab.name);
  const res = await params;
  const selectedTab =
    tabNames.find((name) => slug(name) === res.slug) ?? tabNames[0];
  const pages: PageData[] = await FetchPages(selectedTab);

  return (
    <Flex
      position={"relative"}
      className={"playground"}
      width={"100%"}
      height={"100%"}
      justify={"center"}
      align={"center"}
    >
      <Scatter pages={pages} />
      <PageSelect tabs={tabNames} pages={pages} selectedTab={selectedTab} />
      <PageDetailedView pages={pages} />
    </Flex>
  );
}
