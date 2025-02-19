import { PageView } from "./pageView.tsx";
import { Flex } from "@radix-ui/themes";
import { Page } from "../App.tsx";

export function Playground({
  pages,
  currPage,
}: {
  pages: Page[];
  currPage: number;
}) {
  console.log("yyyyyyy", pages, currPage);
  return (
    <Flex
      className={"no-select"}
      position={"absolute"}
      width={"100%"}
      height={"100%"}
      top={"0"}
      justify={"center"}
      align={"center"}
    >
      <PageView page={pages[currPage]} />
    </Flex>
  );
}
