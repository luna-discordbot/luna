const { SlashCommandBuilder } = require('discord.js');



module.exports = {



    data: new SlashCommandBuilder()

        .setName('system')

        .setDescription('Manage your plural system')



        .addSubcommand(subcommand =>

            subcommand

                .setName('create')

                .setDescription('Create your system')

        )



        .addSubcommand(subcommand =>

            subcommand

                .setName('view')

                .setDescription('View your system')

        )



        .addSubcommand(subcommand =>

            subcommand

                .setName('edit')

                .setDescription('Edit your system')

        )



        .addSubcommand(subcommand =>

            subcommand

                .setName('delete')

                .setDescription('Delete your system')

        )



        .addSubcommand(subcommand =>

            subcommand

                .setName('export')

                .setDescription('Export your system data')

        )



        .addSubcommand(subcommand =>

            subcommand

                .setName('import')

                .setDescription('Import your system data')

        ),



    async execute(interaction) {



        const subcommand =

            interaction.options.getSubcommand();



        switch (subcommand) {



            case 'create':

                await interaction.reply('🚧 System creation coming soon.');

                break;



            case 'view':

                await interaction.reply('🚧 System viewing coming soon.');

                break;



            case 'edit':

                await interaction.reply('🚧 System editing coming soon.');

                break;



            case 'delete':

                await interaction.reply('🚧 System deletion coming soon.');

                break;



            case 'export':

                await interaction.reply('🚧 System export coming soon.');

                break;



            case 'import':

                await interaction.reply('🚧 System import coming soon.');

                break;



        }



    }



}; 