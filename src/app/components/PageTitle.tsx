import { Box, Heading } from "@radix-ui/themes";
import React from "react";

import { PageData } from "@/app/types";

export function PageTitle({
  selected,
  hover,
}: {
  selected?: PageData;
  hover?: string;
}) {
  return (
    (selected || hover) && (
      <Box position={"absolute"}>
        <Heading as={"h2"} size={"8"}>
          {selected ? selected.title : hover}
        </Heading>
      </Box>
    )
  );
}
