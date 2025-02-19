import React from "react";
import { Box, Flex, Heading, Text, Theme } from "@radix-ui/themes";
import "@radix-ui/themes/styles.css";
import "./App.css";
import img from "./assets/img.png";
import img1 from "./assets/img_1.png";
import img2 from "./assets/img_2.png";
import { PageSelect } from "./components/PageSelect.tsx";
import { Playground } from "./components/Playground.tsx";
import type { Route } from "../.react-router/types/src/+types/App";
import { redirect } from "react-router";
import { slug } from "./Util/slugUtil.ts";

const EXAMPLE_1: Page = {
  imagePath: img,
  title: "My Neighbor Barry",
  desc: "A very elaborate description that can possibly go over many many many many lines. Look how long this goes, hoooo weeee.",
  yearEnd: 2020,
  roles: ["director", "editor", "producer"],
  href: "google.com",
};

const EXAMPLE_2: Page = {
  imagePath: img1,
  title: "My Morning Coffee",
  desc: "A short description",
  yearEnd: 2024,
  roles: ["director", "producer"],
  href: "google.com",
};

const EXAMPLE_3: Page = {
  imagePath: img2,
  title: "The Ballet Teacher",
  desc: "A description that can possibly go over many many lines.",
  yearEnd: 2021,
  roles: ["producer"],
  href: "google.com",
};

const EXAMPLE_4: Page = {
  imagePath: img2,
  title: "A very normal seeming man",
  desc: "A description that can possibly go over many many lines.",
  yearEnd: 2021,
  roles: ["producer"],
  href: "google.com",
};

export const PAGES: Page[] = [
  EXAMPLE_1,
  EXAMPLE_2,
  EXAMPLE_3,
  EXAMPLE_4,
  EXAMPLE_1,
  EXAMPLE_2,
  EXAMPLE_3,
];

export type Page = {
  imagePath: string;
  title: string;
  desc: string;
  roles: string[];
  href: string;
  yearEnd: number;
  yearStart?: number;
};

export async function loader({ params }: Route.LoaderArgs) {
  const { tab, page } = params;
  const tabs = ["directing", "editing", "acting", "the al show"];
  const fTabs = tabs.map(slug);
  if (tab !== undefined && !fTabs.includes(tab)) {
    return redirect("/");
  }

  return {
    tabs: tabs,
  };
}

export async function clientLoader({
  serverLoader,
  params,
}: Route.ClientLoaderArgs) {
  const loadData = await serverLoader();
  const res = {
    pages: PAGES,
    selectedPage: PAGES.findIndex((p) => slug(p.title) === params.page),
  };
  return { ...loadData, ...res };
}
clientLoader.hydrate = true as const;

// @ts-ignore
export default function App({ loaderData, params }: Route.ComponentProps) {
  const { tab, page } = params;
  const { tabs, pages, selectedPage } = loaderData;
  const currTab = tab ?? tabs[0];

  return (
    <Theme>
      <Flex className={"full"}>
        <Flex m="5" className={"debug"} position="relative" flexGrow={"1"}>
          <Flex direction={"column"} maxWidth={"200px"}>
            <Heading as={"h1"}>allamaprabhu pattanashetty</Heading>
            <img
              src={"assets/al.png"}
              alt={"Allaprabhu picture"}
              width={"125"}
            />
            <Text>New York based director, editor, and actor.</Text>
            <Text>
              He also co-founded and runs 52Films, a film collective set on
              producing a new film every week
            </Text>
          </Flex>
          {pages && <Playground pages={pages} currPage={selectedPage} />}
          <PageSelect
            tabs={tabs}
            pages={pages}
            currTab={currTab}
            currPage={page}
          />
          <Box position={"absolute"} bottom="0" right={"0"}>
            <Text>allama123@gmail</Text>
          </Box>
        </Flex>
      </Flex>
    </Theme>
  );
}
