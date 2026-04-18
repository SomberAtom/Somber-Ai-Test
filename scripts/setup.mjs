import { execSync } from "node:child_process";

const steps = [
  "npm install",
  "npx prisma generate",
  "npx prisma db push"
];

for (const step of steps) {
  console.log(`\n> ${step}`);
  execSync(step, { stdio: "inherit" });
}

console.log("\nEnvironment setup complete.");
