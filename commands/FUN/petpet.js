const {
    SlashCommandBuilder
} = require('discord.js');

module.exports = {

    // Command definition
    data: new SlashCommandBuilder()

        .setName('petpet')

        .setDescription(
            'Give someone headpats'
        )

        .addUserOption(option =>

            option

                .setName('user')

                .setDescription(
                    'User to pet'
                )

                .setRequired(true)

        ),

    async execute(interaction) {

        // Get the selected user
        const user =
            interaction.options.getUser(
                'user'
            );

        // Send the response
        await interaction.reply({

            content:
                `🐾 *pets ${user.username}*`

        });

    }

};