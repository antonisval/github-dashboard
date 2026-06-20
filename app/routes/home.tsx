import { Navigate, useLocation } from "react-router";

export function meta() {
  return [
    { title: "Github Dashboard" },
    { name: "description", content: "Browse a GitHub user's repositories and followers." },
  ];
}

export default function Home() {
  // SPA mode (`ssr: false` in react-router.config.ts) disallows route loaders,
  // so we redirect on the client. Search params (e.g. `?u=octocat`) are forwarded
  // so deep links keep working.
  const location = useLocation();
  return <Navigate to={`/profile${location.search}`} replace />;
}
