const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('ping')
        .setDescription('Check Luna status'),

    async execute(interaction) {

        const ping = Date.now() - interaction.createdTimestamp;
        const uptime = process.uptime();

        const seconds = Math.floor(uptime % 60);
        const minutes = Math.floor((uptime / 60) % 60);
        const hours = Math.floor((uptime / 3600) % 24);
        const days = Math.floor(uptime / 86400);

        await interaction.reply({
            content:
`🌙 Luna Status

🟢 Online
🏓 Ping: ${ping}ms
⏱ Uptime: ${days}d ${hours}h ${minutes}m ${seconds}s
🤖 Bot: ${interaction.client.user.tag}
📡 Servers: ${interaction.client.guilds.cache.size}`,
            ephemeral: true
        });
    },
};