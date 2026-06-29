const {
    SlashCommandBuilder,
    MessageFlags
} = require('discord.js');


// Export this command so Luna can load it
module.exports = {

    // ==========================
    // COMMAND INFORMATION
    // ==========================

    data: new SlashCommandBuilder()

        // Command name
        // User types: /serverlist
        .setName('serverlist')

        // Command description shown in Discord
        .setDescription(
            'Moderate usage of Luna and view where she is located (Owner Only)'
        ),


    // ==========================
    // COMMAND EXECUTION
    // ==========================

    async execute(interaction) {


        // ==========================
        // OWNER CHECK
        // ==========================

        // interaction.user.id
        // = ID of the person using the command

        // process.env.RIVER_ID
        // = Your ID stored in .env

        if (
            interaction.user.id !== process.env.RIVER_ID
        ) {

            return interaction.reply({

                content:
                    '❌ Owner only.',

                flags:
                    MessageFlags.Ephemeral

            });

        }


        // ==========================
        // TELL OWNER WE ARE WORKING
        // ==========================

        await interaction.reply({

            content:
                '📨 Sending server list to your DMs...',

            flags:
                MessageFlags.Ephemeral

        });


        // ==========================
        // STORAGE ARRAY
        // ==========================

        // Array = list of values

        const lines = [];


        // ==========================
        // LOOP THROUGH EVERY SERVER
        // ==========================

        // guild = Discord server

        for (
            const guild of
            interaction.client.guilds.cache.values()
        ) {

            // Default text
            let invite =
                'No invite permission';


            try {

                // ==========================
                // FIND A TEXT CHANNEL
                // ==========================

                const channel =
                    guild.channels.cache.find(

                        c =>

                            // Text channel check
                            c.isTextBased()

                            &&

                            // Can Luna create invites?
                            c.permissionsFor(
                                guild.members.me
                            )?.has(
                                'CreateInstantInvite'
                            )

                    );


                // If we found a usable channel
                if (channel) {

                    // Create invite

                    const createdInvite =
                        await channel.createInvite({

                            // 0 = never expires
                            maxAge: 0,

                            // 0 = unlimited uses
                            maxUses: 0,

                            reason:
                                'Owner server inspection'

                        });


                    // Store invite URL
                    invite =
                        createdInvite.url;

                }

            }

            catch {

                // Ignore invite errors

            }


            // ==========================
            // SAVE SERVER INFO
            // ==========================

            lines.push(

`🌙 Server: ${guild.name}
👥 Members: ${guild.memberCount}
🆔 ID: ${guild.id}
🔗 Invite: ${invite}`

            );

        }


        // ==========================
        // DISCORD MESSAGE LIMIT
        // ==========================

        // Discord DMs have a limit
        // around 2000 characters

        let currentMessage = '';


        // Go through every server entry

        for (const line of lines) {


            // If adding another server
            // would exceed Discord limit

            if (

                currentMessage.length
                +
                line.length
                +
                2

                >

                1900

            ) {

                // Send current chunk

                await interaction.user.send(
                    currentMessage
                );


                // Start a new chunk

                currentMessage = '';

            }


            // Add server info

            currentMessage +=
                line + '\n\n';

        }


        // ==========================
        // SEND LAST MESSAGE
        // ==========================

        if (
            currentMessage.length > 0
        ) {

            await interaction.user.send(
                currentMessage
            );

        }


        // ==========================
        // OPTIONAL SUMMARY DM
        // ==========================

        await interaction.user.send(

`📊 Summary

Servers: ${interaction.client.guilds.cache.size}

Generated by Luna`

        );

    }

};