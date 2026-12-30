import { render } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { RelativeDate } from "./RelativeDate";

describe("RelativeDate", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-06-15T12:00:00.000Z"));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  function label(date: string, prefix?: string) {
    const { container } = render(
      <RelativeDate date={date} prefix={prefix} />,
    );
    return container.querySelector("time");
  }

  it("says today for the current day", () => {
    expect(label("2026-06-15")?.textContent).toBe("Added today");
  });

  it("says yesterday for the previous day", () => {
    expect(label("2026-06-14")?.textContent).toBe("Added yesterday");
  });

  it("counts days within a month", () => {
    expect(label("2026-06-12")?.textContent).toBe("Added 3 days ago");
  });

  it("still counts days at 29 days", () => {
    expect(label("2026-05-17")?.textContent).toBe("Added 29 days ago");
  });

  it("counts one month from 30 days", () => {
    expect(label("2026-05-16")?.textContent).toBe("Added 1 month ago");
  });

  it("counts months beyond one", () => {
    expect(label("2026-04-16")?.textContent).toBe("Added 2 months ago");
  });

  it("counts years from 365 days", () => {
    expect(label("2025-06-15")?.textContent).toBe("Added 1 year ago");
  });

  it("counts whole days from the date part of a timestamp", () => {
    const time = label("2026-06-14T23:59:59.000Z");
    expect(time?.textContent).toBe("Added yesterday");
    expect(time?.getAttribute("datetime")).toBe("2026-06-14T23:59:59.000Z");
    expect(time?.getAttribute("title")).toBe("14 June 2026");
  });

  it("capitalises the label when there is no prefix", () => {
    expect(label("2026-06-14", "")?.textContent).toBe("Yesterday");
  });

  it("shows the full date before hydration", () => {
    const html = renderToString(<RelativeDate date="2026-06-14" />);
    expect(html).toMatch(/Added.*14 June 2026/);
    expect(html).toMatch(/datetime="2026-06-14"/i);
    expect(html).toContain('title="14 June 2026"');
  });
});
