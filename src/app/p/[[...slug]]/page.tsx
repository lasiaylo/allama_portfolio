import "@radix-ui/themes/styles.css";
import { FetchPages, FetchTabNames } from "@/lib/contentful";
import { PageData } from "@/app/page";
import { Playground } from "@/app/components/playground";
import React from "react";

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const tabNames = (await FetchTabNames()).map((tab) => tab.name);
  const pages: PageData[] = (await FetchPages("Directing")).map((page) => {
    return {
      id: page.sys.id,
      ...page,
    } as PageData;
  });
  return <Playground tabNames={tabNames} pages={pages} />;
}
