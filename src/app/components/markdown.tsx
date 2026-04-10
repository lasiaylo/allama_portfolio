import { marked } from "marked";

import parse from "html-react-parser";

export function Markdown({ text }: { text: string }) {
  const markdown = marked.parse(text, { async: false });
  return parse(markdown);
}
