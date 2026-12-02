import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Mark } from "./logo";

describe("Tripzo mark", () => {
  it("renders a labelled home link and wordmark", () => {
    const html = renderToStaticMarkup(<Mark />);
    expect(html).toContain('aria-label="Tripzo home"');
    expect(html).toContain("tripzo");
  });
});
