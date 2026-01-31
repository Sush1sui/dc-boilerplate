import { ChatInputCommandInteraction, SlashCommandBuilder } from "discord.js";

export default {
  data: new SlashCommandBuilder()
    .setName("ping")
    .setDescription("Replies with Pong!"),
  async execute(interaction: ChatInputCommandInteraction) {
    try {
      await interaction.reply({
        content: "Pong!",
        flags: "Ephemeral",
      });
    } catch (error) {
      await interaction.reply({
        content: "There was an error while executing this command!",
        flags: "Ephemeral",
      });
      console.error("Error executing ping command:", error);
    }
  },
};
