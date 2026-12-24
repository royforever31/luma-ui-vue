import { describe, expect, it } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();

describe("layout and template architecture", () => {
  it("uses library components instead of raw form controls and card classes", () => {
    const files = [
      join(root, "src/views/LayoutsView.vue"),
      join(root, "src/views/TemplatesView.vue"),
      ...readdirSync(join(root, "src/components/templates")).filter((f) => f.endsWith(".vue")).map((f) => join(root, "src/components/templates", f))
    ];
    for (const file of files) {
      const source = readFileSync(file, "utf8");
      const template = source.slice(source.indexOf("<template>"));
      expect(template, `${file} should not contain raw <button>`).not.toMatch(/<button\b/);
      expect(template, `${file} should not contain raw <input>`).not.toMatch(/<input\b/);
      expect(template, `${file} should not contain raw <svg class="icon">`).not.toMatch(/<svg class="icon"/);
      expect(template, `${file} should not contain raw <table>`).not.toMatch(/<table\b/);
      const classAttrs = [...template.matchAll(/class="([^"]*)"/g)].map((m) => m[1].split(/\s+/));
      expect(classAttrs.some((tokens) => tokens.includes("card")), `${file} should not declare raw card classes`).toBe(false);
    }
  });
});
