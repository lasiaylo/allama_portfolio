"use client";
import { Box, Heading } from "@radix-ui/themes";
import React from "react";

import { PageData } from "@/app/types";
import { useTransitionColor } from "@/app/components/personalInfoCard";
import classNames from "classnames";

export function PageTitle({
  selected,
  hover,
}: {
  selected?: PageData;
  hover?: string;
}) {
  return (
    <Box className={classNames(useTransitionColor())} position={"absolute"}>
      <Heading as={"h2"} size={"8"}>
        {selected ? selected.title : hover}
      </Heading>
    </Box>
  );
}
