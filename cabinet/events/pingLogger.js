const { Events } = require('discord.js');

module.exports = {

    // Run when Luna becomes ready
    name: Events.ClientReady,

    once: true,

    async execute(client) {

        console.log(
            '📡 Ping Logger Started'
        );

        // Run every 30 seconds
        setInterval(() => {

            // Discord websocket ping
            const ping =
                client.ws.ping;

            // How long Luna has been online
            const uptime =
                process.uptime();

            const seconds =
                Math.floor(uptime % 60);

            const minutes =
                Math.floor(
                    (uptime / 60) % 60
                );

            const hours =
                Math.floor(
                    (uptime / 3600) % 24
                );

            const days =
                Math.floor(
                    uptime / 86400
                );

            console.log(
`🌙 Luna Status

🟢 Online
🏓 Ping: ${ping}ms
⏱ Uptime: ${days}d ${hours}h ${minutes}m ${seconds}s`
            );

        }, 7200000);

    }

};