import fs from "fs";

// Funny because it treats houseplants like workers negotiating a labor contract.
const excuse =
  "My houseplants started a union and I'm in collective bargaining over water rights.";

const target = "/output/entry.txt";
let written = false;

try {
  fs.writeFileSync(target, excuse, "utf8");
  written = true;
} catch {
  // fall back to local file
}

if (!written) {
  fs.writeFileSync("./entry.txt", excuse, "utf8");
}

process.stdout.write(excuse + "\n");
