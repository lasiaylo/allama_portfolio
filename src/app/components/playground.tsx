import { Flex } from "@radix-ui/themes";
import { Page } from "@/app/page";
import Image from "next/image";

export function Playground({ pages }: { pages: Page[]; currPage: number }) {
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
      <Scatter pages={pages} />
    </Flex>
  );
}

function Scatter({ pages }: { pages: Page[] }) {
  return (
    <Flex className={"debug"} gap={"8"} wrap={"wrap"}>
      {pages.map((p, i) => (
        <Image
          className={"image"}
          key={i}
          src={p.imagePath}
          alt={`${p.title} thumbnail`}
          height={"150"}
          width={"250"}
        />
      ))}
    </Flex>
  );
}
