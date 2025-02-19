import { Flex } from "@radix-ui/themes";
import { Page } from "@/app/page";
import { PageView } from "@/app/components/pageView";

export function Playground({
  pages,
  currPage,
}: {
  pages: Page[];
  currPage: number;
}) {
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
