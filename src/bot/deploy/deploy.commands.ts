import { type APIApplicationCommand, Client, REST, Routes } from "discord.js";
import path from "path";
import fs from "fs";
import { botClient } from "../bot";

export default async function (client: Client) {
  try {
    const commands: APIApplicationCommand[] = [];

    const foldersPath = path.join(__dirname, "..", "commands");
    const commandFolders = fs.readdirSync(foldersPath);

    for (const folder of commandFolders) {
      // Grab all the command files from the commands directory you created earlier
      const commandsPath = path.join(foldersPath, folder);
      const commandFiles = fs
        .readdirSync(commandsPath)
        .filter((file) => file.endsWith(".ts"));
      // Grab the SlashCommandBuilder#toJSON() output of each command's data for deployment
      for (const file of commandFiles) {
        const filePath = path.join(commandsPath, file);
        const command = await import(filePath);
        if ("data" in command.default && "execute" in command.default) {
          commands.push(command.default.data.toJSON());
        } else {
          console.log(
            `[WARNING] The command at ${filePath} is missing a required "data" or "execute" property.`,
          );
        }
      }
    }

    const botToken = process.env.BOT_TOKEN;
    if (!botToken) {
      throw new Error("BOT_TOKEN is not defined in environment variables.");
    }
    const rest = new REST().setToken(botToken);

    function isAPIApplicationCommandArray(
      x: unknown,
    ): x is APIApplicationCommand[] {
      return (
        Array.isArray(x) &&
        x.every(
          (c) =>
            typeof c === "object" && c !== null && "name" in c && "id" in c,
        )
      );
    }

    for (const guild of botClient.guilds.cache.values()) {
      console.log(`Deploying commands to guild: ${guild.name} (${guild.id})`);

      const response = await rest.put(
        Routes.applicationGuildCommands(botClient.user!.id, guild.id),
        { body: commands },
      );

      if (!isAPIApplicationCommandArray(response)) {
        console.warn(
          `Unexpected response deploying commands to ${guild.id}:`,
          response,
        );
        continue;
      }

      const data = response;

      console.log(
        `Successfully deployed ${data.length} commands to guild: ${guild.name} (${guild.id})`,
      );
    }
  } catch (error) {
    console.error("Error deploying commands:", error);
  }
}
