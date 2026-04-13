import React from "react";
import Markdown from "react-markdown";
import { Text } from "@radix-ui/themes";

export const RadixMarkdown = ({ text }: { text: string }) => (
  <Markdown
    components={{
      p: ({ children }) => (
        <Text as={"p"} size={"2"}>
          {children}
        </Text>
      ),
    }}
  >
    {text}
  </Markdown>
);
