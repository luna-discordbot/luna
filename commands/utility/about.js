const {
    SlashCommandBuilder,
    EmbedBuilder
} = require('discord.js');

module.exports = {

    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Luna'),

    async execute(interaction) {

        const embed = new EmbedBuilder()

            .setColor(0x8A6EFF)

            .setTitle('🌙 About Luna')

            .setDescription(
`**Luna** stands for **Learning Unit for Networking & Assistance**.

Luna is a personal learning project created to teach me Discord bot development, programming, databases, APIs, dashboards, and software design by building a real bot from the ground up. Every feature is written as a learning experience, and Luna continues to grow with every update.`
            )

            .addFields(

                {
                    name: '🎯 Purpose',
                    value:
`Luna's goal is to become an all-in-one Discord community management bot that is useful for both small communities and large servers.

Instead of relying on several different bots, my long-term goal is for Luna to bring everything together in one place.`,
                    inline: false
                },

                {
                    name: '🚀 Planned Features',
                    value:
`• Moderation
• Fun Commands
• Tickets
• Birthdays
• Logging
• Backups
• Text-to-Speech
• Utility Commands
• VRChat Integration
• Plural System Tools
• Web Dashboard
• AI Features

Many of these features are still under development.`,
                    inline: false
                },

                {
                    name: '👥 Plural Module',
                    value:
`Luna includes a custom-built plural module that is being developed from scratch as part of this learning project.

Current planned commands:

• /system
• /member
• /front
• /switch
• /history

The command structure exists, but many features are still being implemented.`,
                    inline: false
                },

                {
                    name: '🌐 Future Vision',
                    value:
`Over the next several years I hope Luna grows into a complete platform with multiple dashboards, advanced moderation tools, community utilities, VRChat support, and many other features while continuing to be a project I learn from.`,
                    inline: false
                },

                {
                    name: '❤️ Thank You',
                    value:
`Thank you to every community that allows me to test Luna in a live server.

Your patience, bug reports, ideas, and feedback help me improve Luna while I continue learning.`,
                    inline: false
                },

                {
                    name: '📖 Open Development',
                    value:
`Luna is an active work in progress.

Some commands are complete, some are placeholders, and many more are planned. Every update is another step toward making Luna a better bot and helping me become a better developer.`,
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