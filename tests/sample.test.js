// A few SAMPLE tests so you can check your work locally with `bun test`.
// The grader runs 39 hidden tests (these 5 are among them) and replaces this folder.
import { describe, test, expect, afterAll } from "bun:test";
import { readProjectFile, parseHtml, cleanCss } from "./helpers.js";

const html = readProjectFile("index.html");
const { window, doc } = parseHtml(html);
const css = cleanCss(readProjectFile("styles.css"));
const projectCards = () => [...doc.querySelectorAll("#projects article")];

afterAll(async () => {
  await window.happyDOM.close();
});

describe("Document setup", () => {
  test("the page has a viewport meta tag with width=device-width and initial-scale=1", () => {
    const meta = doc.querySelector('head meta[name="viewport"]');
    expect(meta).not.toBeNull();
    const content = (meta.getAttribute("content") ?? "").replace(/\s+/g, "").toLowerCase();
    expect(content).toContain("width=device-width");
    expect(content).toMatch(/initial-scale=1(\.0+)?(,|$)/);
  });
});

describe("Page structure", () => {
  test("the page has exactly one <h1> and it has text", () => {
    const h1s = doc.querySelectorAll("h1");
    expect(h1s.length).toBe(1);
    expect((h1s[0]?.textContent ?? "").trim()).not.toBe("");
  });
});

describe("Projects section", () => {
  test("the projects section has at least 3 project cards (<article>)", () => {
    expect(projectCards().length).toBeGreaterThanOrEqual(3);
  });

  test('every link in a project card has target="_blank" and rel with noopener', () => {
    const links = projectCards().flatMap((card) => [...card.querySelectorAll("a")]);
    expect(links.length).toBeGreaterThanOrEqual(1);
    for (const a of links) {
      expect((a.getAttribute("target") ?? "").trim()).toBe("_blank");
      const rel = (a.getAttribute("rel") ?? "").toLowerCase().split(/\s+/);
      expect(rel).toContain("noopener");
    }
  });
});

describe("CSS layout", () => {
  test("styles.css uses Flexbox (display: flex)", () => {
    expect(css).toMatch(/display\s*:\s*(inline-)?flex\s*(;|}|!|$)/im);
  });
});
