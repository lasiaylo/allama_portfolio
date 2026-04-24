"use client";

import Image from "next/image";
import { useBounds } from "@/app/stores";
import React from "react";
import { Box } from "@radix-ui/themes";

export default function Profile({ url }: { url: string }) {
  return (
    <Box position={"absolute"} top={"70px"} left={"300px"}>
      <Image
        ref={(ref) => {
          if (ref == null) return;
          console.log("SET REF");
          useBounds.setState((bounds) => ({
            bounds: { ...bounds.bounds, al: ref },
          }));
        }}
        className={"float-sink"}
        src={url}
        alt={"Allamaprabhu picture"}
        height={"200"}
        width={"200"}
      />
    </Box>
  );
}
