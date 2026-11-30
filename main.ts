import { mkdirSync, writeFileSync } from "node:fs";

const deadlineExcuse =
  "My laptop started a Windows update at 11pm and spent the whole night preparing like it had somewhere better to be.";

if (deadlineExcuse.length < 1 || deadlineExcuse.length > 120) {
  throw new Error(`Deadline excuse must be 1-120 characters, got ${deadlineExcuse.length}.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", deadlineExcuse);
