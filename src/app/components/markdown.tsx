import { marked } from "marked";

export function Markdown({ text }: { text: string }) {
  return <div dangerouslySetInnerHTML={{ __html: marked.parse(text) }} />;
}
