import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const problems = [];

const git = (...args) =>
  execFileSync("git", args, {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "ignore"],
  });
const inHead = (file) => {
  try {
    git("cat-file", "-e", `HEAD:${file}`);
    return true;
  } catch {
    return false;
  }
};

const pkg = JSON.parse(readFileSync("package.json", "utf8"));
if (!pkg.packageManager) {
  problems.push(
    'package.json has no "packageManager" field. Run: npm pkg set packageManager=pnpm@<your pnpm version>',
  );
}

for (const file of [".nvmrc", "pnpm-lock.yaml", "pnpm-workspace.yaml"]) {
  if (!inHead(file)) {
    problems.push(
      `${file} is missing or not committed (git add ${file}, then commit)`,
    );
  }
}

if (git("status", "--porcelain", "--untracked-files=no").trim() !== "") {
  problems.push(
    "You have uncommitted changes to tracked files. Commit or stash them so the checks run against exactly what you push.",
  );
}

if (problems.length > 0) {
  console.error(
    "\nPre-push preflight failed:\n" +
      problems.map((p) => `  - ${p}`).join("\n") +
      "\n",
  );
  process.exit(1);
}
console.log("Preflight OK");
