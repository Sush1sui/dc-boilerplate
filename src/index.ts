import { startBot } from "./bot/bot";

const PORT = process.env.PORT || 4000;

const server = Bun.serve({
  port: Number(PORT),
  routes: {
    "/": new Response(
      "Welcome to Sush1sui's Discord Bot Boilerplate for Bun.js!",
    ),
  },

  fetch(_req) {
    return new Response("Not Found", { status: 404 });
  },
});

startBot();

console.log(`Server running at ${server.url}`);
