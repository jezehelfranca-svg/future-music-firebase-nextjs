import { spawn } from "node:child_process";

console.log("Starting automated Firebase GitHub Hosting setup...");

const child = spawn("npx", ["firebase-tools", "init", "hosting:github"], {
  shell: true,
  stdio: ["pipe", "pipe", "pipe"],
});

let outputStr = "";

child.stdout.on("data", (data) => {
  const text = data.toString();
  outputStr += text;
  process.stdout.write(text);

  if (text.includes("Are you ready to proceed?")) {
    console.log("\n--> Answering: Y");
    child.stdin.write("Y\n");
  } else if (text.includes("For which GitHub repository")) {
    console.log("\n--> Answering: jezehelfranca-svg/future-music-firebase-nextjs");
    child.stdin.write("jezehelfranca-svg/future-music-firebase-nextjs\n");
  } else if (text.includes("Set up the workflow to run a build script")) {
    console.log("\n--> Answering: y");
    child.stdin.write("y\n");
  } else if (text.includes("What script should be run before every deploy?")) {
    console.log("\n--> Answering: npm ci && npm run build");
    child.stdin.write("npm ci && npm run build\n");
  } else if (text.includes("Set up automatic deployment")) {
    console.log("\n--> Answering: y");
    child.stdin.write("y\n");
  } else if (text.includes("What is the name of the GitHub branch")) {
    console.log("\n--> Answering: main");
    child.stdin.write("main\n");
  }
});

child.stderr.on("data", (data) => {
  process.stderr.write(data.toString());
});

child.on("close", (code) => {
  console.log(`Process exited with code ${code}`);
  process.exit(code ?? 0);
});
