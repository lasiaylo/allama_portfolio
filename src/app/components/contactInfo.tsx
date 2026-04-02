"use client";

import { Box, Text } from "@radix-ui/themes";
import React from "react";
import { setSpotlight } from "@/app/stores";
import { GetCardStyle } from "@/app/components/sidebar";

export function ContactInfo({ email }: { email: string }) {
  return (
    <Box
      className={GetCardStyle()}
      p={"2"}
      position={"absolute"}
      bottom="0"
      right={"0"}
      onMouseOver={() => setSpotlight(true)}
      onMouseLeave={() => setSpotlight(false)}
    >
      <Text>{email}</Text>
    </Box>
  );
}
