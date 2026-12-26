import { globSync, readFileSync } from "node:fs";
import { isLaunched } from "../src/site.ts";

const leftovers = [
  { text: "[PLACEHOLDER", meaning: "missing text" },
  { text: "@example.com", meaning: "an example email address" },
  { text: "1x00000000000000000000AA", meaning: "the spam check's test key" },
];

const problems = globSync("dist/**/*.html").flatMap((file) => {
  const page = readFileSync(file, "utf8");
  return leftovers
    .filter(({ text }) => page.includes(text))
    .map(({ meaning }) => `${file}: ${meaning}`);
});

if (problems.length > 0 && isLaunched) {
  console.error(`Not ready to launch:\n${problems.join("\n")}`);
  process.exitCode = 1;
} else if (problems.length > 0) {
  console.log(`${problems.length} things to complete before launch.`);
}
