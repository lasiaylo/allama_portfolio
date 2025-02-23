import "@radix-ui/themes/styles.css";
import { FetchPages, FetchTabNames } from "@/lib/contentful";
import { PageData } from "@/app/page";
import { Flex } from "@radix-ui/themes";
import { Playground } from "@/app/components/playground";
import { PageSelect } from "@/app/components/pageSelect";
import React from "react";

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const tabNames = (await FetchTabNames()).map((tab) => tab.name);
  const pages: PageData[] = (await FetchPages("Directing")).map(
    (page) => page as PageData,
  );

  return (
    <Flex flexGrow={"1"}>
      <Playground tabNames={tabNames} pages={pages} />
    </Flex>
  );
}
