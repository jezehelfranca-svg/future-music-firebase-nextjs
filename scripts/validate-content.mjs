import { readdirSync, readFileSync } from "node:fs";
import { resolve, join } from "node:path";

const contentDir = resolve("./src/content");

let failed = false;

try {
  const files = readdirSync(contentDir).filter(
    (file) => file.endsWith(".ts") || file.endsWith(".json")
  );

  for (const file of files) {
    const filePath = join(contentDir, file);
    try {
      const source = readFileSync(filePath, "utf8");
      if (file.endsWith(".json")) {
        JSON.parse(source);
      }
      console.log(`✓ Validated content file: ${file}`);
    } catch (error) {
      failed = true;
      console.error(`❌ Validation error in content file ${file}:`, error.message);
    }
  }
} catch (error) {
  console.error("❌ Failed to access content directory:", error.message);
  failed = true;
}

if (failed) {
  process.exit(1);
} else {
  console.log("✓ All content files validated successfully.");
}
