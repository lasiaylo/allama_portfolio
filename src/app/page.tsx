import { Box, Flex, Heading, Text, Theme } from "@radix-ui/themes";
import "@radix-ui/themes/styles.css";
import "./page.css";
import { PageSelect } from "@/app/components/pageSelect";
import { FetchTabs, FetchPages } from "./contentful";
import Image from "next/image";
import { PageView } from "@/app/components/pageView";

export type Page = {
  imagePath: string;
  title: string;
  desc: string;
  roles: string[];
  href: string;
  yearEnd: number;
  yearStart?: number;
};

function fn() {
  const tabs = FetchTabs();
  const pages = FetchPages();
  return {
    tabs: tabs,
    currTab: tabs[0],
    // currTab: tabs.find((t) => slug(t) === tab) ?? tabs[0],
    pages,
    currPage: pages[0],
    // currPage: pages.find((p) => slug(p.title) === params.page) ?? pages[0],
  };
}

export default function Page() {
  const loaderData = fn();
  const { tabs, pages, currTab } = loaderData;

  // const setTemp = useCallback((title?: string) => {
  //   if (!title) {
  //     setTempTitle("")
  //     return;
  //   }
  //   setTempTitle(title);
  // }, [setTempTitle])
  return <div>things fall apart</div>;

  return (
    <Theme>
      <Flex className={"full"}>
        <Flex m="5" className={"debug"} position="relative" flexGrow={"1"}>
          <Flex direction={"column"} maxWidth={"200px"}>
            <Heading as={"h1"}>allamaprabhu pattanashetty</Heading>
            <Image
              src={"/al.png"}
              alt={"Allaprabhu picture"}
              height={"125"}
              width={"125"}
            />
            <Text>New York based director, editor, and actor.</Text>
            <Text>
              He alspo co-founded and runs 52Films, a film collective set on
              producing a new film every week
            </Text>
          </Flex>
          {/*<Playground pages={pages} currPage={0} />*/}
          <Flex
            className={"no-select"}
            position={"absolute"}
            width={"100%"}
            height={"100%"}
            top={"0"}
            justify={"center"}
            align={"center"}
          >
            <PageView page={pages[0]} />
          </Flex>
          <PageSelect tabs={tabs} pages={pages} currTab={currTab} />
          <Box position={"absolute"} bottom="0" right={"0"}>
            <Text>allama123@gmail</Text>
          </Box>
        </Flex>
      </Flex>
    </Theme>
  );
}
