///////////////////////////////////////////////////////
//
// Made by dowy.xyz
// https://github.com/dowyxyz
//
///////////////////////////////////////////////////////

const { Events, ActivityType } = require('discord.js');
const chalk = require('chalk');
const fs = require('fs');
const yaml = require('yaml');
const StartupCounter = require('../models/startupcounter.js');

const configFile = fs.readFileSync('./configuration/config.yml', 'utf8');
const config = yaml.parse(configFile);

const activityTypeMap = {
    "Playing": ActivityType.Playing,
    "Streaming": ActivityType.Streaming,
    "Listening": ActivityType.Listening,
    "Watching": ActivityType.Watching,
    "Competing": ActivityType.Competing,
};

async function updateStatus(client) {
    const guild = await client.guilds.fetch(config.guild_id).catch(err => {
        console.error(chalk.red(`[STATUS] Could not fetch guild with ID ${config.guild_id}. Make sure the bot is on that server.`));
        return null;
    });

    if (!guild) return;

    await guild.members.fetch();

    const stats = {
        guildName: guild.name,
        memberCount: guild.memberCount,
        onlineCount: guild.presences.cache.filter(p => p.status !== 'offline').size,
        boostCount: guild.premiumSubscriptionCount,
        channelCount: guild.channels.cache.size,
        roleCount: guild.roles.cache.size,
    };

    const statusConfig = config.status;
    const randomIndex = Math.floor(Math.random() * statusConfig.messages.length);
    const activity = statusConfig.messages[randomIndex];

    let statusText = activity.text;
    for (const [key, value] of Object.entries(stats)) {
        statusText = statusText.replace(new RegExp(`{${key}}`, 'g'), value);
    }
    
    const activityType = activityTypeMap[activity.type] || ActivityType.Playing;

    client.user.setActivity(statusText, { type: activityType });
}


module.exports = {
    name: Events.ClientReady,
    once: true,
    async execute(client) {
        let startupData = await StartupCounter.findOne({ botId: client.user.id });

        if (!startupData) {
            startupData = new StartupCounter({ botId: client.user.id, count: 1 });
        } else {
            startupData.count += 1;
        }
        await startupData.save();

        console.log(chalk.cyan(`[READY] Logged in as ${client.user.tag}`));
        console.log(chalk.yellow(`[INFO] Bot has been started ${startupData.count} times.`));

        await updateStatus(client);
        setInterval(() => updateStatus(client), config.status.interval_seconds * 1000);
    },
};