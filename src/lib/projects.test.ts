import { describe, expect, it } from "vitest";
import { getRepoDetails } from "@/lib/projects";

describe("getRepoDetails", () => {
  it("gets the owner and label from a GitHub link", () => {
    expect(getRepoDetails("https://github.com/octocat/hello-world")).toEqual({
      owner: "octocat",
      displayLabel: "github.com/octocat/hello-world",
    });
  });

  it("leaves .git out of the label", () => {
    expect(
      getRepoDetails("https://github.com/octocat/hello-world.git"),
    ).toEqual({
      owner: "octocat",
      displayLabel: "github.com/octocat/hello-world",
    });
  });

  it("returns the text as it is, with no owner, when the link isn't a valid URL", () => {
    expect(getRepoDetails("not a link")).toEqual({
      owner: "",
      displayLabel: "not a link",
    });
  });
});
