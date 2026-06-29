const {
    SlashCommandBuilder,
    MessageFlags
} = require('discord.js');


module.exports = {

    data: new SlashCommandBuilder()

        .setName('dm')

        .setDescription('Send a DM through Luna (Owner only)')

        .addUserOption(option =>
            option
                .setName('user')
                .setDescription('User Luna should DM')
                .setRequired(true)
        )

        .addStringOption(option =>
            option
                .setName('message')
                .setDescription('Message Luna sends')
                .setRequired(true)
        ),


    async execute(interaction) {


        // NOTE:
        // Only your account can use this
        if (
            interaction.user.id !== process.env.RIVER_ID
        ) {

            return interaction.reply({

                content: '❌ Owner only command.',

                flags: MessageFlags.Ephemeral

            });

        }


        // NOTE:
        // Gets the selected Discord user
        const user = interaction.options.getUser('user');


        // NOTE:
        // Gets the message text
        const message =
            interaction.options.getString('message');


        try {


            // NOTE:
            // Luna opens a DM with that user
            await user.send(message);


            await interaction.reply({

                content:
                    `✅ Luna sent a DM to ${user.tag}`,

                flags: MessageFlags.Ephemeral

            });


        } catch (error) {


            console.error(error);


            await interaction.reply({

                content:
                    '❌ I could not DM that user. They may have DMs disabled.',

                flags: MessageFlags.Ephemeral

            });

        }

    }

};