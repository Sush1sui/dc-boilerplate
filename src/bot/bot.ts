import {
  Client,
  Collection,
  GatewayIntentBits,
  type ClientOptions,
} from "discord.js";
import loadCommands from "./deploy/load.commands";
import loadEvents from "./deploy/load.events";

export class BotClient extends Client {
  public commands: Collection<string, any>;
  constructor(options: ClientOptions) {
    super(options);
    this.commands = new Collection();
  }
}

export const botClient = new BotClient({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMessageReactions,
    GatewayIntentBits.GuildVoiceStates,
    // Edit intents as needed
  ],
});

loadCommands(botClient);
loadEvents(botClient);

export function startBot() {
  botClient
    .login(process.env.BOT_TOKEN)
    .then(() => {
      console.log("Bot logged in successfully.");
    })
    .catch((error) => {
      console.error("Error logging in the bot:", error);
    });
}

process.on("unhandledRejection", (error) => {
  console.error("Unhandled promise rejection:", error);
});

process.on("uncaughtException", (error) => {
  console.error("Uncaught exception:", error);
});
