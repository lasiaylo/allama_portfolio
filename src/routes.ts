import { type RouteConfig, route, index } from "@react-router/dev/routes";

export default [
  // * matches all URLs, the ? makes it optional so it will match / as well
  route("*", "App.tsx"),
] satisfies RouteConfig;
