import "@radix-ui/themes/styles.css";

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  console.log("PARAMS", await params);
  return <div>Things fall apart</div>;

  // const setTemp = useCallback((title?: string) => {
  //   if (!title) {
  //     setTempTitle("")
  //     return;
  //   }
  //   setTempTitle(title);
  // }, [setTempTitle])
}
