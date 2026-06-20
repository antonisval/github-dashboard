import { act, renderHook, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useGithubResource } from "~/hooks/useGithubResource";

type FetchMock = ReturnType<typeof vi.fn>;

function jsonResponse(body: unknown, init?: { status?: number; linkHeader?: string }) {
  const headers = new Headers({ "Content-Type": "application/json" });
  if (init?.linkHeader) headers.set("Link", init.linkHeader);
  return new Response(JSON.stringify(body), { status: init?.status ?? 200, headers });
}

describe("useGithubResource", () => {
  let fetchMock: FetchMock;

  beforeEach(() => {
    fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("returns null data and skips fetching when path is null", () => {
    const { result } = renderHook(() => useGithubResource<unknown>(null));
    expect(result.current.data).toBeNull();
    expect(result.current.loading).toBe(false);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("surfaces a friendly 404 message", async () => {
    fetchMock.mockResolvedValueOnce(new Response("", { status: 404 }));
    const { result } = renderHook(() => useGithubResource<unknown>("/users/missing"));
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.error).toMatch(/not found/i);
    expect(result.current.data).toBeNull();
  });

  it("aborts the in-flight request when the path changes", async () => {
    // First call: never resolves; should be aborted when path changes.
    let firstAbortSignal: AbortSignal | undefined;
    fetchMock.mockImplementationOnce((_url: string, init: RequestInit) => {
      firstAbortSignal = init.signal ?? undefined;
      return new Promise<Response>((_, reject) => {
        init.signal?.addEventListener("abort", () => {
          const err = new Error("aborted");
          err.name = "AbortError";
          reject(err);
        });
      });
    });
    fetchMock.mockResolvedValueOnce(jsonResponse({ login: "second" }));

    const { result, rerender } = renderHook(
      ({ path }) => useGithubResource<{ login: string }>(path),
      {
        initialProps: { path: "/users/first" },
      }
    );

    await act(async () => {
      rerender({ path: "/users/second" });
    });

    await waitFor(() => expect(result.current.data).toEqual({ login: "second" }));
    expect(firstAbortSignal?.aborted).toBe(true);
  });
});
