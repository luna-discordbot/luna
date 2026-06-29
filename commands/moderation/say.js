const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {

    data: new SlashCommandBuilder()
        .setName('say')
        .setDescription('Make Luna send a message')
        
        // NOTE:
        // Discord hides this command from people without
        // the Manage Messages permission.
        .setDefaultMemberPermissions(
            PermissionFlagsBits.ManageMessages
        )

        .addStringOption(option =>
            option
                .setName('message')
                .setDescription('What Luna should say')
                .setRequired(true)
        ),


    async execute(interaction) {

        // Gets the text the moderator typed
        const message =
            interaction.options.getString('message');


        // Delete the command response so only Luna's message appears
        await interaction.reply({
            content: "✅ Sent",
            ephemeral: true
        });


        // Sends Luna's message
        await interaction.channel.send(message);

    }
};