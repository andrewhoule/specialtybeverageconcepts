import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import postcss from "postcss";
import postCssConfig from "./postcss.config.mjs";

export default function (eleventyConfig) {
  eleventyConfig.setInputDirectory("src/pages");
  eleventyConfig.setIncludesDirectory("../_includes");
  eleventyConfig.addPassthroughCopy({ "src/media": "media", "src/scripts": "scripts" });
  eleventyConfig.addWatchTarget("./src/styles/");
  eleventyConfig.addWatchTarget("./postcss.config.mjs");

  eleventyConfig.on("eleventy.after", async ({ dir, outputMode }) => {
    if (outputMode !== "fs") return;

    const from = "src/styles/app.css";
    const to = join(dir.output, "styles/app.css");
    const source = await readFile(from, "utf8");
    const result = await postcss(postCssConfig.plugins).process(source, {
      from,
      to,
      map: { inline: postCssConfig.map === "inline" },
    });

    for (const warning of result.warnings()) console.warn(warning.toString());
    await mkdir(dirname(to), { recursive: true });
    await writeFile(to, result.css);
  });
}
