import "@radix-ui/themes/styles.css";
import { FetchPages, FetchTabNames } from "@/lib/contentful";
import { Playground } from "@/app/components/playground";
import React from "react";
import { slug } from "@/app/util/slugUtil";
import { PageData } from "@/app/types";

// Return a list of `params` to populate the [slug] dynamic segment
export async function generateStaticParams() {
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
  const tabNames: string[] = (await FetchTabNames()).map((tab) => tab.name);
  const res = await params;
  const pages: PageData[] = (
    await FetchPages(
      tabNames.find((name) => slug(name) === res.slug) ?? tabNames[0],
    )
  ).map((page) => {
    return page as PageData;
  });
  return <Playground tabNames={tabNames} pages={pages} />;
}
