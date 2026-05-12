import React from "react";
import Markdown from "react-markdown";
import { Text, Link } from "@radix-ui/themes";

export const RadixMarkdown = ({ text }: { text: string }) => (
  <Markdown
    components={{
      p: ({ children }) => (
        <Text as={"p"} size={"2"}>
          {children}
        </Text>
      ),
      a: ({ children, href }) => {
        const url =
          href && !/^https?:\/\//i.test(href) ? `https://${href}` : href;
        return (
          <Link
            href={url}
            target="_blank"
            rel="noreferrer"
            size={"2"}
            highContrast
            underline={"always"}
          >
            {children}
          </Link>
        );
      },
    }}
  >
    {text}
  </Markdown>
);
