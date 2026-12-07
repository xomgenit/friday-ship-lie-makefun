import { mkdirSync, writeFileSync } from "node:fs";

// Friday 4:58pm: the deploy is tiny, the rollback is one click, the on-call phone is already silent.
const setup = "It's 4:58pm Friday, the deploy is tiny, the rollback is one click,";
const punch = "and the on-call phone is already on silent.";
const entry = [setup, punch].join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
