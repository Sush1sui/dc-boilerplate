#!/usr/bin/env bun

/* Simple CLI to start the bot package via bunx.
   Usage examples:
     bunx @sush1sui/dc-boilerplate --token <BOT_TOKEN>
     bunx @sush1sui/dc-boilerplate my-bot --token <BOT_TOKEN>
   If --token is omitted the existing BOT_TOKEN env var is used.
*/

function printHelp() {
  console.log(`Usage: dc-boilerplate [name] [--token <BOT_TOKEN>]

Options:
  -t, --token <BOT_TOKEN>   Set BOT_TOKEN env var for this run
  -h, --help                Show this help
`);
}

const argv = process.argv.slice(2);
let token: string | undefined = undefined;
let nameArg: string | undefined = undefined;

for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a === "-h" || a === "--help") {
    printHelp();
    process.exit(0);
  }
  if (a === "-t" || a === "--token") {
    token = argv[i + 1];
    i++;
    continue;
  }
  if (!nameArg) nameArg = a;
}

if (token) process.env.BOT_TOKEN = token;
if (nameArg) console.log(`Starting bot: ${nameArg}`);

// Import the project's entry which starts the server and bot
// Use a dynamic import so we run after env is set.
import("../src/index.ts").catch((err) => {
  console.error("Failed to start bot from CLI:", err);
  process.exit(1);
});
