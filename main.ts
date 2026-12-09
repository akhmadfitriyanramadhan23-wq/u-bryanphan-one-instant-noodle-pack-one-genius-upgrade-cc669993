import { mkdirSync, writeFileSync } from "node:fs";

// One upgrade: a six-minute egg whose jammy yolk enriches the broth.
const ENTRY =
  "Drop an egg into the bubbling broth for exactly six minutes, then crack it open so the jammy yolk ribbons through the noodles and turns the salty soup silk-smooth and rich.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
