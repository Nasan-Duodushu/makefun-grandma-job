// Explain Your Job to Grandma — cloud engineer as barn-shelf renter.
// Revised: "panic professionally" keeps it one sentence, 24 words.
const { mkdirSync, writeFileSync } = require("node:fs");

const job = "cloud engineer";
const line =
  `Grandma, I'm a ${job}: I rent invisible shelves in someone else's ` +
  "barn, then panic professionally when the barn forgets where I put things.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(line.split(" ").length, line);
