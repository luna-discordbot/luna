const { SlashCommandBuilder } = require('discord.js');

module.exports = {

    data: new SlashCommandBuilder()

        .setName('forceleave')

        .setDescription(
            'Force Luna to leave the current server (Owner Only)'
        ),

    async execute(interaction) {

        // Check if the user is you
        // interaction.user.id = person using the command
        // process.env.RIVER_ID = your ID stored in .env
        if (
            interaction.user.id !== process.env.RIVER_ID
        ) {

            return interaction.reply({
                content: '❌ Owner only.'
            });

        }

        // Save the server name before leaving
        const serverName =
            interaction.guild.name;

        // Tell the server what is happening
        await interaction.reply({
            content:
                `🌙 Leaving ${serverName}...`
        });

        // Make Luna leave the server
        await interaction.guild.leave();

    }

};