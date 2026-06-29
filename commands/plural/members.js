const {
    SlashCommandBuilder
} = require('discord.js');

module.exports = {

    data: new SlashCommandBuilder()

        .setName('member')

        .setDescription('Manage members in your plural system')

        .addSubcommand(subcommand =>
            subcommand
                .setName('create')
                .setDescription('Create a new member')
                .addStringOption(option =>
                    option
                        .setName('name')
                        .setDescription('Member name')
                        .setRequired(true)
                )
        )

        .addSubcommand(subcommand =>
            subcommand
                .setName('edit')
                .setDescription('Edit a member')
                .addStringOption(option =>
                    option
                        .setName('name')
                        .setDescription('Member to edit')
                        .setRequired(true)
                )
        )

        .addSubcommand(subcommand =>
            subcommand
                .setName('delete')
                .setDescription('Delete a member')
                .addStringOption(option =>
                    option
                        .setName('name')
                        .setDescription('Member to delete')
                        .setRequired(true)
                )
        )

        .addSubcommand(subcommand =>
            subcommand
                .setName('list')
                .setDescription('List all members')
        ),

    async execute(interaction) {

        const subcommand =
            interaction.options.getSubcommand();

        switch (subcommand) {

            case 'create': {

                const name =
                    interaction.options.getString('name');

                return interaction.reply(
                    `🌙 Member **${name}** will be created.`
                );

            }

            case 'edit': {

                const name =
                    interaction.options.getString('name');

                return interaction.reply(
                    `🌙 Editing **${name}**.`
                );

            }

            case 'delete': {

                const name =
                    interaction.options.getString('name');

                return interaction.reply(
                    `🌙 Deleting **${name}**.`
                );

            }

            case 'list':

                return interaction.reply(
                    '🌙 Your member list is currently empty.'
                );

        }

    }

};