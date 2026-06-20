import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("profile", "routes/profile.tsx"),
  route("repositories", "routes/repositories.tsx"),
  route("followers", "routes/followers.tsx"),
] satisfies RouteConfig;
