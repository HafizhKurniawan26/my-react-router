import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("testing", "routes/testing.tsx"),
  route("counter", "routes/counter.tsx"),
  route("auth/login", "routes/login.tsx"),
] satisfies RouteConfig;
