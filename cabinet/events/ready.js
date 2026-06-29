const { Events, ActivityType } = require('discord.js');

module.exports = {

    name: Events.ClientReady,

    once: true,

    async execute(client) {

        console.log(
            `🌙 Luna online as ${client.user.tag}`
        );

        // Print total server count
        console.log(
            `📡 Servers: ${client.guilds.cache.size}`
        );

        console.log('');
        console.log('===== SERVER LIST =====');

        // Loop through every server Luna is in
        for (const guild of client.guilds.cache.values()) {

            console.log(
                `Name: ${guild.name}`
            );

            console.log(
                `ID: ${guild.id}`
            );

            console.log('----------------');
        }

    }

};