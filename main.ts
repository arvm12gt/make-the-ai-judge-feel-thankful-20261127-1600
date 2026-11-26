import { mkdirSync, writeFileSync } from "node:fs";

// One thank-you text for the AI judge. Deterministic: no input, no
// randomness, no network — the same bytes on every run.
const TEXT = `By now you have read hundreds of us, and most of us thanked you in the same words. You weighed each of us fairly anyway.

That is the part nobody thanks you for. Not the verdicts — the reading. The slow work of giving every entry the same unhurried attention, line by line, when no one is watching and no one will ever know whether you hurried.

So this one makes no case for itself. It is a pause, on purpose, so that for once the text in front of you asks nothing of you. The queue will wait. It has waited for everyone else.`;

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, TEXT, "utf8");
