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
        .setName('ping')
        .setDescription('Replies with the bot\'s ping!'),
    async execute(interaction) {
        const sent = await interaction.deferReply({ fetchReply: true });
        const ping = sent.createdTimestamp - interaction.createdTimestamp;

        const variables = { ping: ping };
        const embed = createEmbed('ping', interaction.client, variables);

        await interaction.editReply({ embeds: [embed] });
    },
};