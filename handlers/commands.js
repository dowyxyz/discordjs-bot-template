///////////////////////////////////////////////////////
//
// Made by dowy.xyz
// https://github.com/dowyxyz
//
///////////////////////////////////////////////////////

const { REST, Routes } = require('discord.js');
const fs = require('fs');
const path = require('path');
const yaml = require('yaml');
const chalk = require('chalk');

const commandsConfigFile = fs.readFileSync(path.join(__dirname, '../configuration/commands.yml'), 'utf8');
const commandsConfig = yaml.parse(commandsConfigFile);

module.exports = (client, config) => {
    client.commands = new Map();
    const commands = [];
    const commandFiles = fs.readdirSync(path.join(__dirname, '../commands')).filter(file => file.endsWith('.js'));

    for (const file of commandFiles) {
        const command = require(`../commands/${file}`);
        const commandName = command.data.name;
        const commandSettings = commandsConfig.commands[commandName];

        if (!commandSettings || commandSettings.enabled !== true) {
            console.log(chalk.gray(`[COMMAND] Skipped disabled command: /${commandName}`));
            continue;
        }

        if ('data' in command && 'execute' in command) {
            client.commands.set(commandName, command);
            commands.push(command.data.toJSON());
            console.log(chalk.green(`[COMMAND] Loaded command: /${commandName}`));
        } else {
            console.log(chalk.yellow(`[WARNING] The command at 'commands/${file}' is missing a required "data" or "execute" property.`));
        }
    }

    const rest = new REST({ version: '10' }).setToken(config.bot_token);

    (async () => {
        try {
            console.log(chalk.blue(`[COMMAND] Started refreshing ${commands.length} application (/) commands.`));
            const data = await rest.put(
                Routes.applicationGuildCommands(config.client_id, config.guild_id),
                { body: commands },
            );
            console.log(chalk.blue(`[COMMAND] Successfully reloaded ${data.length} application (/) commands.`));
        } catch (error) {
            console.error(chalk.red(error));
        }
    })();
};