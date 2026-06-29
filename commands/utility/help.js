const {
    SlashCommandBuilder,
    EmbedBuilder
} = require('discord.js');

module.exports = {

    data: new SlashCommandBuilder()
        .setName('help')
        .setDescription('View Luna commands'),

    async execute(interaction) {

        const embed = new EmbedBuilder()

            .setColor(0x8A6EFF)

            .setTitle('🌙 Luna Help')

            .setDescription(
`**Luna** *(Learning Unit for Networking & Assistance)*

Luna is currently in active development. Some commands are available now, while others are planned for future updates.`
            )

            .addFields(

                {
                    name: '📚 General',
                    value:
`• \`/ping\`
• \`/help\`
• \`/about\``,
                    inline: false
                },

                {
                    name: '🎉 Fun',
                    value:
`• \`/repeat\`
• \`/dice\`
• \`/coinflip\`
• \`/pet\`
• \`/hug\`
• \`/boop\`
• \`/8ball\`

*More fun commands are planned.*`,
                    inline: false
                },

                {
                    name: '👥 Plural',
                    value:
`Command structure is finished.

• \`/system\`
• \`/member\`
• \`/front\`
• \`/switch\`
• \`/history\`

⚠️ These commands are not functional yet and are still being developed.`,
                    inline: false
                },

                {
                    name: '🛡️ Moderation',
                    value:
`• \`/say\`

Planned:
• Ban
• Kick
• Timeout
• Warn
• Purge`,
                    inline: false
                },

                {
                    name: '🎂 Planned Modules',
                    value:
`• Tickets
• Birthdays
• Backups
• Logging
• Text-to-Speech
• VRChat Integration
• Dashboard
• AI Features`,
                    inline: false
                },

                {
                    name: '👑 Owner Commands',
                    value:
`These commands are only available to Luna's developer.

• Shutdown
• Reload
• Server List
• Sync Commands

They are restricted to my Discord ID to prevent anyone else from controlling or shutting down the bot.`,
                    inline: false
                },

                {
                    name: '❤️ Thank You',
                    value:
`Thank you to every server that allows me to test Luna in a live environment. Your patience and feedback help me learn Discord development and improve Luna with every update.`,
                    inline: false
                }

            )

            .setFooter({
                text: 'Luna • Learning Unit for Networking & Assistance'
            });

        await interaction.reply({
            embeds: [embed]
        });

    }

};