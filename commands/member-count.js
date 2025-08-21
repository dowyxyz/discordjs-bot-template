///////////////////////////////////////////////////////
//
// Made by dowy.xyz
// https://github.com/dowyxyz
//
///////////////////////////////////////////////////////

const { SlashCommandBuilder } = require('discord.js');
const createEmbed = require('../utils/embedBuilder');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('member-count')
        .setDescription('Shows the total number of members on the server.'),
    async execute(interaction) {
        const { guild } = interaction;
        
        const variables = {
            memberCount: guild.memberCount,
            guildName: guild.name,
        };
        
        const embed = createEmbed('member-count', interaction.client, variables);

        await interaction.reply({ embeds: [embed] });
    },
};