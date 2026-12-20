import fs from "node:fs";
import path from "node:path";

export function generate(pkg) {
  const name = pkg.name || "Project";
  const desc = pkg.description || "TODO: describe this project.";
  const lines = [];
  lines.push(`# ${name}`);
  lines.push("");
  lines.push(desc);
  lines.push("");
  lines.push("## Install");
  lines.push("");
  lines.push("```bash");
  lines.push(`npm install ${name}`);
  lines.push("```");
  lines.push("");
  lines.push("## Usage");
  lines.push("");
  lines.push("```bash");
  lines.push(pkg.scripts && pkg.scripts.start ? "npm start" : "node index.js");
  lines.push("```");
  lines.push("");
  lines.push("## License");
  lines.push("");
  lines.push(pkg.license || "MIT");
  lines.push("");
  return lines.join("\n");
}

function main(argv) {
  const cwd = argv.includes("--cwd") ? argv[argv.indexOf("--cwd") + 1] : process.cwd();
  const pkgPath = path.join(cwd, "package.json");
  if (!fs.existsSync(pkgPath)) { console.log("No package.json found."); process.exit(1); }
  const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
  const out = generate(pkg);
  if (argv.includes("--write")) {
    fs.writeFileSync(path.join(cwd, "README.md"), out);
    console.log("Wrote README.md");
  } else {
    process.stdout.write(out);
  }
  return { out };
}

export { main };
export default main;
