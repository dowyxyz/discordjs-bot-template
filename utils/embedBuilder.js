///////////////////////////////////////////////////////
//
// Made by dowy.xyz
// https://github.com/dowyxyz
//
///////////////////////////////////////////////////////

const { EmbedBuilder } = require('discord.js');
const fs = require('fs');
const yaml = require('yaml');

const messagesFile = fs.readFileSync('./configuration/messages.yml', 'utf8');
const messagesConfig = yaml.parse(messagesFile);

function replacePlaceholders(text, variables) {
    if (typeof text !== 'string') return text;
    for (const [key, value] of Object.entries(variables)) {
        text = text.replace(new RegExp(`{${key}}`, 'g'), value);
    }
    return text;
}

module.exports = (embedName, client, variables = {}) => {
    const embedConfig = messagesConfig.embeds[embedName];
    if (!embedConfig) {
        throw new Error(`Embed s názvem '${embedName}' nebyl nalezen v messages.yml`);
    }

    const embed = new EmbedBuilder();

    const allVariables = {
        botName: client.user.username,
        ...variables
    };

    if (embedConfig.color) embed.setColor(embedConfig.color);
    if (embedConfig.title) embed.setTitle(replacePlaceholders(embedConfig.title, allVariables));
    if (embedConfig.description) embed.setDescription(replacePlaceholders(embedConfig.description, allVariables));
    if (embedConfig.author) {
        embed.setAuthor({
            name: replacePlaceholders(embedConfig.author, allVariables),
            iconURL: replacePlaceholders(embedConfig.authoricon, allVariables) || null,
        });
    }
    if (embedConfig.footer) {
        embed.setFooter({
            text: replacePlaceholders(embedConfig.footer, allVariables),
            iconURL: replacePlaceholders(embedConfig.footericon, allVariables) || null,
        });
    }
    if (embedConfig.timestamp) embed.setTimestamp();
    if (embedConfig.image) embed.setImage(replacePlaceholders(embedConfig.image, allVariables));
    if (embedConfig.thumbnail) embed.setThumbnail(replacePlaceholders(embedConfig.thumbnail, allVariables));

    return embed;
};