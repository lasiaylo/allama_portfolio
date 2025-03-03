import React, { ReactNode } from "react";
import { Flex } from "@radix-ui/themes";

export function Column({ children }: { children: ReactNode }) {
  return (
    <Flex className={"card"} direction={"column"} maxWidth={"220px"} gap={"4"}>
      {children}
    </Flex>
  );
}
