const {
    SlashCommandBuilder
} = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('dice')
        .setDescription('Roll a dice')
        .addIntegerOption(option =>
            option
                .setName('sides')
                .setDescription('Number of sides')
                .setRequired(true)
        ),

    async execute(interaction) {

        const sides =
            interaction.options.getInteger('sides');

        const roll =
            Math.floor(Math.random() * sides) + 1;

        await interaction.reply(
            `🎲 You rolled a **${roll}**!`
        );
    }
};