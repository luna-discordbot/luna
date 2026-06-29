const { SlashCommandBuilder } = require('discord.js');


module.exports = {

    data: new SlashCommandBuilder()
        .setName('luna')
        .setDescription('Luna commands')

        .addSubcommandGroup(group =>
            group
                .setName('fun')
                .setDescription('Fun commands')

                .addSubcommand(command =>
                    command
                        .setName('repeat')
                        .setDescription('Repeat what you say')
                        .addStringOption(option =>
                            option
                                .setName('text')
                                .setDescription('Text to repeat')
                                .setRequired(true)
                        )
                )
        ),


    async execute(interaction) {


        const group = interaction.options.getSubcommandGroup();
        const command = interaction.options.getSubcommand();


        if (group === 'fun' && command === 'repeat') {


            const text = interaction.options.getString('text');


            await interaction.reply(text);

        }

    }
};