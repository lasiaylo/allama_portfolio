import "@radix-ui/themes/styles.css";
import { FetchPages } from "@/lib/contentful";
import { PageData } from "@/app/page";
import { Flex } from "@radix-ui/themes";
import { Playground } from "@/app/components/playground";

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  // @ts-expect-error
  const pages: PageData[] = (await FetchPages("Directing")).map(
    (page) => page as PageData,
  );

  console.log("d", pages);
  return <Playground pages={pages} />;

  // const setTemp = useCallback((title?: string) => {
  //   if (!title) {
  //     setTempTitle("")
  //     return;
  //   }
  //   setTempTitle(title);
  // }, [setTempTitle])
}
