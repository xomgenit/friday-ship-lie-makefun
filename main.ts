// The Friday Ship Lie-Off: one convincing lie, written to /output/entry.txt
import * as fs from "node:fs";

const setup = "It's 4:58pm Friday, the deploy is tiny, the rollback is one click,";
const punch = "and the on-call phone is already on silent.";
const entry = setup + " " + punch;

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", entry, "utf8");
