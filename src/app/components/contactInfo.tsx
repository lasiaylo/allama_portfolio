import { Box, Text } from "@radix-ui/themes";
import React from "react";

export function ContactInfo({ email }: { email: string }) {
  return (
    <Box p={"2"} position={"absolute"} bottom="0">
      <Text>{email}</Text>
    </Box>
  );
}
