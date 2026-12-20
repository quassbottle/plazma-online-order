import { readdirSync, readFileSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
import { expect, test } from "vitest";

const root = resolve("src");
const layers = ["shared", "entities", "features", "widgets", "pages", "app"];

test("импорты между слоями FSD направлены вниз и проходят через публичные точки входа", () => {
  const violations: string[] = [];

  for (const file of readdirSync(root, { recursive: true, encoding: "utf8" })) {
    if (!/\.tsx?$/.test(file)) continue;
    const [directory, slice] = file.split(sep);
    const layer = slice ? directory : "app";
    const source = readFileSync(join(root, file), "utf8");
    const imports = source.matchAll(/(?:from\s+|import\s*\(?\s*)["']([.@][^"']+)["']/g);
    for (const [, path] of imports) {
      const target = path.startsWith("@")
        ? join(...path.slice(1).split("/"))
        : relative(root, resolve(root, dirname(file), path));
      const [targetLayer, targetSlice, internal] = target.split(sep);
      if (!layers.includes(targetLayer)) continue;

      const sameLayer = layer === targetLayer;
      const crossSlice = sameLayer && layer !== "shared" && layer !== "app" && slice !== "index.ts" && slice !== targetSlice;
      const deepImport = !sameLayer && targetLayer !== "shared" && internal;
      const upwards = layers.indexOf(targetLayer) > layers.indexOf(layer);
      const relativeLayerImport = !sameLayer && path.startsWith(".");
      if (crossSlice || deepImport || upwards || relativeLayerImport) violations.push(`${file} → ${target}`);
    }
  }

  expect(violations).toEqual([]);
});
