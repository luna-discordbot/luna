// Loads variables from your .env file
require('dotenv').config();

const { REST, Routes } = require('discord.js');
const fs = require('node:fs');
const path = require('node:path');


// This array stores all slash commands we find
const commands = [];


// NOTE:
// This function searches every folder inside /commands
// Example:
// commands/utility/ping.js
// commands/moderation/ban.js
//
// It will automatically find them.
function loadCommands(directory) {

    const files = fs.readdirSync(directory);

    for (const file of files) {

        const fullPath = path.join(directory, file);

        const stats = fs.statSync(fullPath);


        // NOTE:
        // If this is another folder, search inside it
        if (stats.isDirectory()) {

            loadCommands(fullPath);

        }


        // NOTE:
        // If this is a JavaScript file, load the command
        else if (file.endsWith('.js')) {

            console.log(`Loading command: ${fullPath}`);


            const command = require(fullPath);


            // NOTE:
            // Discord slash commands need:
            //
            // data = command information
            // execute = what happens when used
            //
            // If either is missing, we skip it.
            if (command.data && command.execute) {

                commands.push(command.data.toJSON());

            } else {

                console.log(
                    `[WARNING] ${fullPath} is missing data or execute`
                );

            }
        }
    }
}


// Location of your commands folder
const commandsPath = path.join(__dirname, 'commands');


// Start loading commands
loadCommands(commandsPath);


// NOTE:
// This uses your bot token from .env
//
// Your .env must have:
// DISCORD_TOKEN=your_token_here
//
const rest = new REST()
    .setToken(process.env.DISCORD_TOKEN);



(async () => {

    try {


        console.log(
            `Started refreshing ${commands.length} application commands.`
        );


        // NOTE:
        // This uploads the slash commands to Discord
        //
        // CLIENT_ID must be the Application ID
        // from the SAME bot as DISCORD_TOKEN
        //
        await rest.put(
            Routes.applicationCommands(process.env.CLIENT_ID),
            {
                body: commands
            }
        );


        console.log(
            `Successfully loaded ${commands.length} commands.`
        );


    } catch (error) {

        console.error(error);

    }

})();
