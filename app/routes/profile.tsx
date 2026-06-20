import { useSearchParams } from "react-router";
import Menu from "~/components/menu/menu";
import { USERNAME_PARAM } from "~/components/search/search";
import { useGithubResource } from "~/hooks/useGithubResource";
import type { GithubUser } from "~/types/github";

export function meta() {
  return [{ title: "Profile" }, { name: "description", content: "GitHub user profile" }];
}

export default function Profile() {
  const [searchParams] = useSearchParams();
  const username = searchParams.get(USERNAME_PARAM);

  const {
    data: user,
    loading,
    error,
  } = useGithubResource<GithubUser>(username ? `/users/${encodeURIComponent(username)}` : null);

  return (
    <>
      <Menu />
      <main className="px-4 py-6">
        <section className="mx-auto w-full max-w-2xl rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h1 className="text-xl font-semibold text-gray-900">Profile</h1>

          {!username ? (
            <p className="mt-4 text-sm text-gray-600">
              No user selected. Use the search in the nav to enter a GitHub username.
            </p>
          ) : null}

          {loading ? (
            <p role="status" aria-live="polite" className="mt-4 text-sm text-gray-600">
              Loading profile...
            </p>
          ) : null}

          {error ? (
            <p role="alert" className="mt-4 text-sm text-red-600">
              {error}
            </p>
          ) : null}

          {user ? (
            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-start">
              <img
                src={user.avatar_url}
                alt={`${user.login} avatar`}
                width={96}
                height={96}
                className="h-24 w-24 rounded-full border border-gray-200 object-cover"
              />
              <div className="flex-1">
                <h2 className="text-lg font-semibold text-gray-900">{user.name ?? user.login}</h2>
                <p className="text-sm text-gray-600">
                  <a
                    href={user.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-700 hover:underline"
                  >
                    @{user.login}
                  </a>
                </p>

                {user.location ? (
                  <p className="mt-2 text-sm text-gray-700">{user.location}</p>
                ) : null}

                {user.bio ? <p className="mt-2 text-sm text-gray-800">{user.bio}</p> : null}

                <dl className="mt-4 grid grid-cols-2 gap-4">
                  <div className="rounded-md border border-gray-200 px-3 py-2">
                    <dt className="text-xs font-medium uppercase text-gray-500">Public repos</dt>
                    <dd className="text-lg font-semibold text-gray-900">{user.public_repos}</dd>
                  </div>
                  <div className="rounded-md border border-gray-200 px-3 py-2">
                    <dt className="text-xs font-medium uppercase text-gray-500">Followers</dt>
                    <dd className="text-lg font-semibold text-gray-900">{user.followers}</dd>
                  </div>
                </dl>
              </div>
            </div>
          ) : null}
        </section>
      </main>
    </>
  );
}
