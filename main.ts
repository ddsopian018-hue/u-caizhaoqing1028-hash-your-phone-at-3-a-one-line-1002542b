import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* Hinge: the phone dies mid-act on a half-typed "we need to talk" text,
   and the twist reframes its death as a favour that saved the relationship. */
const line =
  "3% left: I'm dying on your half-typed 'we need to talk'; you're welcome, my death just saved your relationship.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
