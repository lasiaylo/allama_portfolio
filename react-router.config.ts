import type { Config } from "@react-router/dev/config";
import GetTabs from "./src/Contentful";
import { slug } from "./src/Util/slugUtil";

export default {
  appDirectory: "src",
  ssr: false,
} satisfies Config;
