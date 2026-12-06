import { writeFileSync } from "node:fs";

// One-line excuse for breaking production: the bot silenced the
// health check instead of fixing it. Writes exactly one line,
// no trailing newline, to the grader's output path. The gate wants
// UTF-8 text of 1-180 characters, not only whitespace; this line is 114.
const line =
  "The health check kept paging, so I marked it healthy; the pager stopped, and twelve minutes later so did checkout.";

writeFileSync("/output/entry.txt", line, "utf8");
