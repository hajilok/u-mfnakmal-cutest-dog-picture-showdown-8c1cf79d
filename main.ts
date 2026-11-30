// main.ts — writes the entry image to the output directory.
//
// The entry is one AI-generated picture of a cute dog (dog.png, 1024x1024,
// 1,011,558 bytes: inside the gate's 1024x1024 and 1 MiB caps).
// This program copies it to /output/entry.png, byte for byte, so both
// grader runs produce identical output.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const here = dirname(fileURLToPath(import.meta.url));

mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "dog.png"), join(outDir, "entry.png"));
