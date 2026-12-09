import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse = "Sorry I'm late—at 8:58 the badge system insisted I was already inside; security spent twenty minutes searching for the other me.";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), excuse, "utf8");
