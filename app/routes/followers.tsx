import { useSearchParams } from "react-router";
import Menu from "~/components/menu/menu";
import Pagination from "~/components/pagination/pagination";
import { USERNAME_PARAM } from "~/components/search/search";
import { useGithubResource } from "~/hooks/useGithubResource";
import { useUpdateParam } from "~/lib/useUpdateParam";
import type { GithubFollower } from "~/types/github";

const PAGE_SIZE = 30;

export function meta() {
  return [{ title: "Followers" }, { name: "description", content: "GitHub user followers" }];
}

export default function Followers() {
  const [searchParams] = useSearchParams();
  const username = searchParams.get(USERNAME_PARAM);
  const page = Math.max(1, Number(searchParams.get("page") ?? "1") || 1);

  const path = username
    ? `/users/${encodeURIComponent(username)}/followers?per_page=${PAGE_SIZE}&page=${page}`
    : null;

  const { data: followers, loading, error, links } = useGithubResource<GithubFollower[]>(path);
  const updateParam = useUpdateParam();

  const list = followers ?? [];

  return (
    <>
      <Menu />
      <main className="px-4 py-6">
        <section className="mx-auto w-full max-w-3xl rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <h1 className="text-xl font-semibold text-gray-900">Followers</h1>
          </div>

          {!username ? (
            <p className="mt-4 text-sm text-gray-600">
              No user selected. Use the search in the nav to submit a GitHub username first.
            </p>
          ) : null}

          {loading ? (
            <p role="status" aria-live="polite" className="mt-4 text-sm text-gray-600">
              Loading followers...
            </p>
          ) : null}

          {error ? (
            <p role="alert" className="mt-4 text-sm text-red-600">
              {error}
            </p>
          ) : null}

          {!loading && !error && username && list.length === 0 ? (
            <p className="mt-4 text-sm text-gray-600">No followers found.</p>
          ) : null}

          {list.length > 0 ? (
            <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {list.map((follower) => (
                <li
                  key={follower.id}
                  className="flex items-center gap-3 rounded-md border border-gray-200 p-3"
                >
                  <img
                    src={follower.avatar_url}
                    alt={`${follower.login} avatar`}
                    width={40}
                    height={40}
                    className="h-10 w-10 rounded-full border border-gray-200 object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-gray-900">{follower.login}</p>
                    <a
                      href={follower.html_url}
                      target="_blank"
                      rel="noreferrer"
                      className="truncate text-xs text-blue-700 hover:underline"
                    >
                      @{follower.login}
                    </a>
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
