const { SlashCommandBuilder } = require('discord.js');

module.exports = {

    data: new SlashCommandBuilder()

        .setName('shutdown')

        .setDescription('Shutdown Luna'),


    async execute(interaction) {


        // NOTE:
        // Only your Discord ID can use this
        if (
            interaction.user.id !== process.env.RIVER_ID
        ) {

            return interaction.reply({

                content: '❌ You cannot use this command.',

                ephemeral: true

            });

        }


        const { MessageFlags } = require('discord.js');

await interaction.reply({

    content: '🌙 Luna shutting down...',

    flags: MessageFlags.Ephemeral

});


        console.log(
            'Shutdown requested by owner'
        );


        // NOTE:
        // Closes Discord connection cleanly
        await interaction.client.destroy();


        // NOTE:
        // Stops the Node.js process
        process.exit(0);

    }

};