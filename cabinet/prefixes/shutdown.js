module.exports = {

    name: 'shutdown',

    async execute(message) {

        // Only River
        if (
            message.author.id !== process.env.RIVER_ID
        ) {
            return;
        }

        await message.reply(
            '🌙 Luna shutting down...'
        );

        console.log(
            `Shutdown requested by ${message.author.tag}`
        );

        await message.client.destroy();

        process.exit(0);

    }

};