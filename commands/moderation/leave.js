const {
    SlashCommandBuilder,
    PermissionFlagsBits
} = require('discord.js');

module.exports = {

    data: new SlashCommandBuilder()

        .setName('leave')

        .setDescription(
            'Ask Luna to leave this server'
        )

        // Require Administrator permission
        .setDefaultMemberPermissions(
            PermissionFlagsBits.Administrator
        ),

    async execute(interaction) {

        // Tell the user what is happening
        await interaction.reply({

            content:
                '🌙 Goodbye! Luna is leaving this server.'

        });

        // Leave the current server
        await interaction.guild.leave();

    }

};