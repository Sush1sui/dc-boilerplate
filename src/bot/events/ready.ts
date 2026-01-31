import { Events } from "discord.js";
import type { BotClient } from "../bot";
import deployCommands from "../deploy/deploy.commands";

export default {
  name: Events.ClientReady,
  once: true,
  async execute(client: BotClient) {
    if (!client.user || !client.application) {
      console.error("Client user or application is not defined.");
      return;
    }

    deployCommands(client);

    console.log(`Ready! Logged in as ${client.user.tag}`);
  },
};
