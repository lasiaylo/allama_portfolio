import { Box, Flex, Heading, Text, Theme } from "@radix-ui/themes";
import "@radix-ui/themes/styles.css";
import "./App.css";
import { PageSelect } from "./components/PageSelect.tsx";
import { Playground } from "./components/Playground.tsx";
import type { Route } from "../.react-router/types/src/+types/App";
import { slug } from "./Util/slugUtil.ts";
import { FetchTabs, FetchPages } from "./Contentful.ts";

export type Page = {
  imagePath: string;
  title: string;
  desc: string;
  roles: string[];
  href: string;
  yearEnd: number;
  yearStart?: number;
};

export async function clientLoader({ params }: Route.LoaderArgs) {
  const { tab } = params;
  const tabs = await FetchTabs();
  const pages = await FetchPages();
  return {
    tabs: tabs,
    currTab: tabs.find((t) => slug(t) === tab) ?? tabs[0],
    pages,
    currPage: pages.find((p) => slug(p.title) === params.page) ?? pages[0],
  };
}

// @ts-ignore
export default function App({ loaderData }: Route.ComponentProps) {
  const { tabs, pages, currPage, currTab } = loaderData;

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
          <Playground pages={pages} currPage={currPage} />
          <PageSelect tabs={tabs} pages={pages} currTab={currTab} />
          <Box position={"absolute"} bottom="0" right={"0"}>
            <Text>allama123@gmail</Text>
          </Box>
        </Flex>
      </Flex>
    </Theme>
  );
}
