import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { getProjects } from "@/lib/projects";
import { proxy } from "./proxy";

function request(path: string) {
  return proxy(new NextRequest(`https://example.com${path}`));
}

describe("proxy", () => {
  it("rewrites an unknown project slug to not-found", () => {
    const response = request("/projects/made-up-project-that-does-not-exist");
    expect(response.headers.get("x-middleware-rewrite")).toContain(
      "/project-not-found",
    );
  });

  it("rewrites a malformed project slug to not-found", () => {
    const response = request("/projects/%E0%A4%A");
    expect(response.headers.get("x-middleware-rewrite")).toContain(
      "/project-not-found",
    );
  });

  it("lets a listed project slug through", () => {
    const [listed] = getProjects();
    const response = request(`/projects/${listed.slug}`);
    expect(response.headers.get("x-middleware-rewrite")).toBeNull();
    expect(response.headers.get("x-middleware-next")).toBe("1");
  });
});
