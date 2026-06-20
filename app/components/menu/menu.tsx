import { NavLink, useSearchParams } from "react-router";
import Search, { USERNAME_PARAM } from "~/components/search/search";

const menuItems = [
  { label: "Profile", to: "/profile" },
  { label: "Repositories", to: "/repositories" },
  { label: "Followers", to: "/followers" },
];

export default function Menu() {
  const [searchParams] = useSearchParams();
  const username = searchParams.get(USERNAME_PARAM);
  const suffix = username ? `?${USERNAME_PARAM}=${encodeURIComponent(username)}` : "";

  return (
    <nav aria-label="Main navigation" className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-6 px-4 py-3">
        <ul className="flex items-center gap-6">
          {menuItems.map((item) => (
            <li key={item.to}>
              <NavLink
                to={`${item.to}${suffix}`}
                end
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors ${
                    isActive ? "text-blue-700" : "text-gray-700 hover:text-blue-700"
                  }`
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <Search />
      </div>
    </nav>
  );
}
