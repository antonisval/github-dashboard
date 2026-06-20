import { useMemo } from "react";
import { useSearchParams } from "react-router";
import Menu from "~/components/menu/menu";
import Pagination from "~/components/pagination/pagination";
import { USERNAME_PARAM } from "~/components/search/search";
import { useGithubResource } from "~/hooks/useGithubResource";
import { useUpdateParam } from "~/lib/useUpdateParam";
import type { GithubRepo } from "~/types/github";

type SortOrder = "desc" | "asc";

const PAGE_SIZE = 30;

export function meta() {
  return [{ title: "Repositories" }, { name: "description", content: "GitHub user repositories" }];
}

export default function Repositories() {
  const [searchParams] = useSearchParams();
  const username = searchParams.get(USERNAME_PARAM);
  const sortOrder: SortOrder = searchParams.get("sort") === "asc" ? "asc" : "desc";
  const page = Math.max(1, Number(searchParams.get("page") ?? "1") || 1);

  const path = username
    ? `/users/${encodeURIComponent(username)}/repos?per_page=${PAGE_SIZE}&page=${page}`
    : null;

  const { data: repos, loading, error, links } = useGithubResource<GithubRepo[]>(path);
  const updateParam = useUpdateParam();

  const sortedRepos = useMemo(() => {
    if (!repos) return [];
    return [...repos].sort((a, b) =>
      sortOrder === "desc"
        ? b.stargazers_count - a.stargazers_count
        : a.stargazers_count - b.stargazers_count
    );
  }, [repos, sortOrder]);

  return (
    <>
      <Menu />
      <main className="px-4 py-6">
        <section className="mx-auto w-full max-w-3xl rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h1 className="text-xl font-semibold text-gray-900">Repositories</h1>

            <div className="flex items-center gap-2">
              <label htmlFor="repos-sort" className="text-sm font-medium text-gray-700">
                Sort by stars
              </label>
              <select
                id="repos-sort"
                value={sortOrder}
                onChange={(event) => {
                  updateParam("sort", event.target.value === "asc" ? "asc" : null);
                }}
                className="rounded-md border border-gray-300 px-2 py-1.5 text-sm text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              >
                <option value="desc">Descending</option>
                <option value="asc">Ascending</option>
              </select>
            </div>
          </div>

          {!username ? (
            <p className="mt-4 text-sm text-gray-600">
              No user selected. Use the search in the nav to submit a GitHub username first.
            </p>
          ) : null}

          {loading ? (
            <p role="status" aria-live="polite" className="mt-4 text-sm text-gray-600">
              Loading repositories...
            </p>
          ) : null}

          {error ? (
            <p role="alert" className="mt-4 text-sm text-red-600">
              {error}
            </p>
          ) : null}

          {!loading && !error && username && sortedRepos.length === 0 ? (
            <p className="mt-4 text-sm text-gray-600">No public repositories found.</p>
          ) : null}

          {sortedRepos.length > 0 ? (
            <ul className="mt-6 divide-y divide-gray-200">
              {sortedRepos.map((repo) => (
                <li key={repo.id} className="py-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <h2 className="text-sm font-semibold text-gray-900">
                        <a
                          href={repo.html_url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-blue-700 hover:underline"
                        >
                          {repo.name}
                        </a>
                      </h2>
                      {repo.description ? (
                        <p className="mt-1 text-sm text-gray-700">{repo.description}</p>
                      ) : (
                        <p className="mt-1 text-sm italic text-gray-400">No description</p>
                      )}
                    </div>
                    <span
                      aria-label={`${repo.stargazers_count} stars`}
                      className="shrink-0 rounded-md border border-gray-200 px-2 py-1 text-xs font-medium text-gray-700"
                    >
                      ★ {repo.stargazers_count}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          ) : null}

          {username && !error && (links.prev || links.next) ? (
            <Pagination
              page={page}
              hasPrev={Boolean(links.prev)}
              hasNext={Boolean(links.next)}
              onChange={(p) => updateParam("page", p === 1 ? null : String(p))}
              lastPage={links.last}
            />
          ) : null}
        </section>
      </main>
    </>
  );
}
