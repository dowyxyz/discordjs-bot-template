///////////////////////////////////////////////////////
//
// Made by dowy.xyz
// https://github.com/dowyxyz
//
///////////////////////////////////////////////////////

const { Client, GatewayIntentBits, Collection } = require('discord.js');
const fs = require('fs');
const yaml = require('yaml');
const mongoose = require('mongoose');
const chalk = require('chalk');

const configFile = fs.readFileSync('./configuration/config.yml', 'utf8');
const config = yaml.parse(configFile);

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildPresences,
        GatewayIntentBits.GuildMembers,
    ],
});

(async () => {
    try {
        await mongoose.connect(config.mongo_uri);
        console.log(chalk.blue('[DATABASE] Successfully connected to MongoDB.'));
    } catch (error) {
        console.error(chalk.red('[DATABASE] Error connecting to MongoDB:', error));
        process.exit(1);
    }
})();

require('./handlers/events.js')(client);
require('./handlers/commands.js')(client, config);

client.login(config.bot_token);