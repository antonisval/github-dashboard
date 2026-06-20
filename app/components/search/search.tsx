import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router";

export const USERNAME_PARAM = "u";

// GitHub username validation regex rules:
// ^[a-z\d] - starts with alphanumeric character
// (?:[a-z\d]|-(?=[a-z\d])){0,38} - followed by 0-38 alphanumeric characters or hyphens (hyphens must not be trailing)
// $ - end of string
// i flag - case insensitive
const GITHUB_USERNAME = /^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i;

export default function Search() {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();

  const currentUser = searchParams.get(USERNAME_PARAM) ?? "";
  const [value, setValue] = useState(currentUser);

  // Keep the input in sync if the URL changes (e.g. browser back/forward).
  useEffect(() => {
    setValue(currentUser);
  }, [currentUser]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const username = value.trim();
    if (!username || !GITHUB_USERNAME.test(username)) return;

    const destination = location.pathname === "/" ? "/profile" : location.pathname;
    navigate(`${destination}?${USERNAME_PARAM}=${encodeURIComponent(username)}`);
  }

  const trimmed = value.trim();
  const isValid = trimmed.length > 0 && GITHUB_USERNAME.test(trimmed);

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2">
      <label htmlFor="nav-username-search" className="sr-only">
        GitHub username
      </label>
      <input
        id="nav-username-search"
        type="text"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="GitHub username"
        autoComplete="off"
        className="w-48 rounded-md border border-gray-300 px-3 py-1.5 text-sm text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
      />
      <button
        type="submit"
        className="rounded-md bg-blue-600 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
        disabled={!isValid}
      >
        Submit
      </button>
    </form>
  );
}
