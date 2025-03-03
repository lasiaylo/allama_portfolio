"use client";

import React from "react";
import { PageDetailedView } from "@/app/components/pageDetailedView";
import useHashPage from "@/app/hooks/useHashPage";
import { slug } from "@/app/util/slugUtil";
import { PageData } from "@/app/types";

export function Playground({ pages }: { pages: PageData[] }) {
  const selectedPage = useHashPage(pages);
  return <PageDetailedView page={selectedPage} />;
}
