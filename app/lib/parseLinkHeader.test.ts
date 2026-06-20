import { describe, expect, it } from "vitest";
import { parseLinkHeader } from "~/lib/parseLinkHeader";

describe("parseLinkHeader", () => {
  it("returns an empty object when the header is null", () => {
    expect(parseLinkHeader(null)).toEqual({});
  });

  it("parses next and last rels from a typical GitHub header", () => {
    const header =
      '<https://api.github.com/user/repos?page=2>; rel="next", ' +
      '<https://api.github.com/user/repos?page=5>; rel="last"';
    expect(parseLinkHeader(header)).toEqual({ next: 2, last: 5 });
  });

  it("parses all four rels", () => {
    const header =
      '<https://api.github.com/x?page=1>; rel="first", ' +
      '<https://api.github.com/x?page=2>; rel="prev", ' +
      '<https://api.github.com/x?page=4>; rel="next", ' +
      '<https://api.github.com/x?page=10>; rel="last"';
    expect(parseLinkHeader(header)).toEqual({ first: 1, prev: 2, next: 4, last: 10 });
  });

  it("ignores entries without a numeric page", () => {
    const header = '<https://api.github.com/x>; rel="next"';
    expect(parseLinkHeader(header)).toEqual({});
  });
});
