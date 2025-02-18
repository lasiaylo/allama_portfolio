import { PageView } from "./PageView.tsx";
import { Flex } from "@radix-ui/themes";
import { Page } from "../App.tsx";

export function Playground({
  pages,
  selectedPage,
}: {
  pages: Page[];
  selectedPage: Page;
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
      <PageView page={selectedPage} />
    </Flex>
  );
}
