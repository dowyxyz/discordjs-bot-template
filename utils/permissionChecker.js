///////////////////////////////////////////////////////
//
// Made by dowy.xyz
// https://github.com/dowyxyz
//
///////////////////////////////////////////////////////

const fs = require('fs');
const yaml = require('yaml');
const path = require('path');

const commandsConfigFile = fs.readFileSync(path.join(__dirname, '../configuration/commands.yml'), 'utf8');
const commandsConfig = yaml.parse(commandsConfigFile);

module.exports = (interaction, commandName) => {
    console.log(commandName)
    const commandSettings = commandsConfig.commands[commandName];

    if (!commandSettings || !commandSettings.permissions) {
        return true;
    }

    const member = interaction.member;
    const allowedRoles = commandSettings.permissions.roles || [];
    const allowedUsers = commandSettings.permissions.users || [];

    if (allowedUsers.includes(member.id)) {
        return true;
    }

    if (allowedRoles.length > 0) {
        const hasRole = member.roles.cache.some(role => allowedRoles.includes(role.id));
        if (hasRole) {
            return true;
        }
    }

    return false;
};