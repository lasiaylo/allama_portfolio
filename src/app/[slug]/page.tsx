import "@radix-ui/themes/styles.css";
import { FetchPages, FetchTabandPageNames } from "@/lib/contentful";
import React from "react";
import { slug } from "@/app/util/slugUtil";
import { PageData } from "@/app/types";
import { Flex } from "@radix-ui/themes";
import { Scatter } from "@/app/components/scatter";
import { DetailedView } from "@/app/components/detailedView";

// Return a list of `params` to populate the [slug] dynamic segment
export async function generateStaticParams() {
  const data = await FetchTabandPageNames();
  if (!data) {
    return;
  }

  // @ts-ignore
  const tabNames: string[] = data.map((tab) => slug(tab.name));

  return tabNames.map((name) => ({
    slug: name,
  }));
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  if (!params) {
    return;
  }
  const data = await FetchTabandPageNames();

  const tabNames: string[] = data.map(
    // @ts-ignore
    (tab) => tab.name,
  );
  const res = await params;
  const selectedTab =
    tabNames.find((name) => slug(name) === res.slug) ?? tabNames[0];
  const pages: PageData[] = await FetchPages(selectedTab);

  return (
    <Flex
      className={"fill"}
      maxWidth={"858px"}
      position={"relative"}
      direction={"column"}
      ml={"6"}
      justify={"center"}
    >
      <Scatter pages={pages} />
      <DetailedView pages={pages} />
    </Flex>
  );
}
