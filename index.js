require('dotenv').config();

const { 
    Client, 
    Events, 
    GatewayIntentBits, 
    Partials,
    Collection
} = require('discord.js');

const fs = require('node:fs');
const path = require('node:path');


// ==========================
// CREATE LUNA CLIENT
// ==========================

const client = new Client({

    intents: [

        // ==========================
        // SERVER / GUILD INTENTS
        // ==========================

        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildModeration,
        GatewayIntentBits.GuildExpressions,
        GatewayIntentBits.GuildIntegrations,
        GatewayIntentBits.GuildInvites,
        GatewayIntentBits.GuildWebhooks,
        GatewayIntentBits.GuildVoiceStates,
        GatewayIntentBits.GuildPresences,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.GuildMessageReactions,
        GatewayIntentBits.GuildMessageTyping,


        // ==========================
        // USER / DM INTENTS
        // ==========================

        GatewayIntentBits.DirectMessages,
        GatewayIntentBits.DirectMessageReactions,
        GatewayIntentBits.DirectMessageTyping,


        // ==========================
        // MESSAGE CONTENT
        // ==========================

        // Needed for !luna commands
        GatewayIntentBits.MessageContent,


        // ==========================
        // AUTO MODERATION
        // ==========================

        GatewayIntentBits.AutoModerationConfiguration,
        GatewayIntentBits.AutoModerationExecution

    ],


    partials: [

        Partials.Channel,
        Partials.Message,
        Partials.Reaction,
        Partials.User,
        Partials.GuildMember

    ]

});


// ==========================
// COMMAND STORAGE
// ==========================

// This stores Luna's slash commands
client.commands = new Collection();


// ==========================
// LOAD COMMANDS
// ==========================

const commandsPath = path.join(__dirname, 'commands');


function loadCommands(folder) {

    const files = fs.readdirSync(folder);


    for (const file of files) {

        const filePath = path.join(folder, file);

        const stats = fs.statSync(filePath);


        // If folder, search inside it
        if (stats.isDirectory()) {

            loadCommands(filePath);

        }


        // If JavaScript file, load command
        else if (file.endsWith('.js')) {

            const command = require(filePath);


            if (command.data && command.execute) {

                client.commands.set(
                    command.data.name,
                    command
                );

                console.log(
                    `Loaded command: ${command.data.name}`
                );

            }

        }

    }

}


loadCommands(commandsPath);


// ==========================
// LOAD CABINET EVENTS
// ==========================

const eventsPath = path.join(__dirname, 'cabinet/events');


if (fs.existsSync(eventsPath)) {

    const eventFiles = fs.readdirSync(eventsPath)
        .filter(file => file.endsWith('.js'));


    for (const file of eventFiles) {

        const event = require(
            path.join(eventsPath, file)
        );


        if (event.once) {

            client.once(
                event.name,
                (...args) => event.execute(...args)
            );

        } else {

            client.on(
                event.name,
                (...args) => event.execute(...args)
            );

        }

    }

}


// ==========================
// SLASH COMMAND HANDLER
// ==========================

client.on(
    Events.InteractionCreate,
    async (interaction) => {


        // Ignore non slash commands
        if (!interaction.isChatInputCommand()) {
            return;
        }


        const command = client.commands.get(
            interaction.commandName
        );


        if (!command) {

            console.log(
                `Missing command: ${interaction.commandName}`
            );

            return;

        }


        try {

            await command.execute(interaction);


        } catch (error) {

            console.error(error);


            if (interaction.replied) {

                await interaction.followUp({
                    content: "❌ Luna had an error.",
                    ephemeral: true
                });

            } else {

                await interaction.reply({
                    content: "❌ Luna had an error.",
                    ephemeral: true
                });

            }

        }

    }
);


// ==========================
// LUNA READY
// ==========================

client.once(
    Events.ClientReady,
    (readyClient) => {

        console.log(
            `🌙 Luna online as ${readyClient.user.tag}`
        );

    }
);


// ==========================
// LOGIN
// ==========================

client.login(
    process.env.DISCORD_TOKEN
);