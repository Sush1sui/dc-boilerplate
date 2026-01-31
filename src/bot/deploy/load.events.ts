import { BotClient } from "../bot";
import path from "path";
import fs from "fs";

export default async function loadEvents(client: BotClient) {
  const eventsPath = path.join(__dirname, "..", "events");
  const eventFiles = fs
    .readdirSync(eventsPath)
    .filter((file) => file.endsWith(".ts"));

  for (const file of eventFiles) {
    const filePath = path.join(eventsPath, file);
    const event = await import(filePath);
    if (event.default.once) {
      client.once(event.default.name, (...args) =>
        event.default.execute(...args),
      );
    } else {
      client.on(event.default.name, (...args) =>
        event.default.execute(...args),
      );
    }
  }
}
