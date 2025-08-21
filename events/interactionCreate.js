///////////////////////////////////////////////////////
//
// Made by dowy.xyz
// https://github.com/dowyxyz
//
///////////////////////////////////////////////////////

const { Events } = require('discord.js');
const hasPermission = require('../utils/permissionChecker');
const createEmbed = require('../utils/embedBuilder');

module.exports = {
    name: Events.InteractionCreate,
    async execute(interaction) {
        if (!interaction.isChatInputCommand()) return;

        const command = interaction.client.commands.get(interaction.commandName);

        if (!command) {
            console.error(`No command matching ${interaction.commandName} was found.`);
            return;
        }

        const isAllowed = hasPermission(interaction, interaction.commandName);
        console.log(isAllowed);
        if (!isAllowed) {
            const noPermsEmbed = createEmbed('noPermission', interaction.client);
            return interaction.reply({ embeds: [noPermsEmbed], ephemeral: true });
        }

        try {
            await command.execute(interaction);
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};