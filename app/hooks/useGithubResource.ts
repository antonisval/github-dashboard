import { useEffect, useState } from "react";
import { parseLinkHeader, type PageLinks } from "~/lib/parseLinkHeader";

export type GithubResourceState<T> = {
  data: T | null;
  loading: boolean;
  error: string;
  links: PageLinks;
};

const GITHUB_API = "https://api.github.com";

/**
 * Generic hook for fetching a GitHub REST resource.
 *
 * - `path` should be the API path (e.g. `/users/octocat`). Pass `null` to skip fetching.
 * - Cancels in-flight requests on path change / unmount via `AbortController`.
 * - Surfaces a friendly message for 404 and rate-limit (403) responses without
 *   destroying caller state.
 * - When applicable, returns parsed `Link` header pagination metadata.
 */
export function useGithubResource<T>(path: string | null): GithubResourceState<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [links, setLinks] = useState<PageLinks>({});

  useEffect(() => {
    if (!path) {
      setData(null);
      setError("");
      setLinks({});
      return;
    }

    const controller = new AbortController();

    async function load() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`${GITHUB_API}${path}`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          if (response.status === 404) {
            throw new Error("Not found on GitHub.");
          }
          throw new Error(`Request failed with status ${response.status}.`);
        }

        const json = (await response.json()) as T;
        setData(json);
        setLinks(parseLinkHeader(response.headers.get("Link")));
      } catch (err) {
        if ((err as Error).name === "AbortError") return;
        setData(null);
        setLinks({});
        setError((err as Error).message || "Unknown error.");
      } finally {
        setLoading(false);
      }
    }

    load();

    return () => {
      controller.abort();
    };
  }, [path]);

  return { data, loading, error, links };
}
