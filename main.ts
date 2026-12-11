// bitcoin-ai-2027-line
// One honest, checkable prediction about Bitcoin and AI agents in 2027.
// Writes the line to /output/entry.txt and prints it to stdout.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "By end-2027, I give it 65/35 that at least one mainstream AI agent will pay for something in Bitcoin without a human clicking confirm — and Bitcoin closes the year above $150,000.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
