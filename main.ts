import { mkdirSync, writeFileSync } from "node:fs";

const first =
  "I dropped your call the second you said 'as per my last email' — ";
const second = "even routers have limits.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", first + second, "utf-8");
