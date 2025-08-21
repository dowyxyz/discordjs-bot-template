///////////////////////////////////////////////////////
//
// Made by dowy.xyz
// https://github.com/dowyxyz
//
///////////////////////////////////////////////////////

const fs = require('fs');
const path = require('path');
const chalk = require('chalk');

module.exports = (client) => {
    const eventsPath = path.join(__dirname, '../events');
    const eventFiles = fs.readdirSync(eventsPath).filter(file => file.endsWith('.js'));

    for (const file of eventFiles) {
        const filePath = path.join(eventsPath, file);
        const event = require(filePath);
        if (event.once) {
            client.once(event.name, (...args) => event.execute(...args));
        } else {
            client.on(event.name, (...args) => event.execute(...args));
        }
        console.log(chalk.magenta(`[EVENT] Loaded event: ${event.name}`));
    }
};