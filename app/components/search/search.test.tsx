import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it } from "vitest";
import Search from "~/components/search/search";

function renderAt(url: string) {
  // A minimal router so Search can use useSearchParams / useNavigate.
  // Search is rendered on every route so it remains in the tree after navigation.
  const router = createMemoryRouter(
    [
      {
        path: "*",
        element: (
          <>
            <Search />
            <div data-testid="path">marker</div>
          </>
        ),
      },
    ],
    { initialEntries: [url] }
  );
  render(<RouterProvider router={router} />);
  return router;
}

describe("Search", () => {
  it("disables submit when the field is empty", () => {
    renderAt("/");
    expect(screen.getByRole("button", { name: /submit/i })).toBeDisabled();
  });

  it("rejects invalid GitHub usernames", async () => {
    renderAt("/");
    const user = userEvent.setup();
    await user.type(screen.getByLabelText(/github username/i), "-bad-");
    expect(screen.getByRole("button", { name: /submit/i })).toBeDisabled();
  });

  it("navigates to /profile with ?u= on submit from the index", async () => {
    const router = renderAt("/");
    const user = userEvent.setup();
    await user.type(screen.getByLabelText(/github username/i), "octocat");
    await user.click(screen.getByRole("button", { name: /submit/i }));

    expect(router.state.location.pathname).toBe("/profile");
    expect(router.state.location.search).toBe("?u=octocat");
  });

  it("preserves the current pathname when submitting from a sub-page", async () => {
    const router = renderAt("/repositories?u=old");
    const user = userEvent.setup();
    const input = screen.getByLabelText(/github username/i) as HTMLInputElement;
    expect(input.value).toBe("old");

    await user.clear(input);
    await user.type(input, "torvalds");
    await user.click(screen.getByRole("button", { name: /submit/i }));

    expect(router.state.location.pathname).toBe("/repositories");
    expect(router.state.location.search).toBe("?u=torvalds");
  });
});
