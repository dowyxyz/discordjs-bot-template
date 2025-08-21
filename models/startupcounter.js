///////////////////////////////////////////////////////
//
// Made by dowy.xyz
// https://github.com/dowyxyz
//
///////////////////////////////////////////////////////

const { Schema, model } = require('mongoose');

const startupSchema = new Schema({
    botId: { type: String, required: true, unique: true },
    count: { type: Number, default: 0 },
});

module.exports = model('StartupCounter', startupSchema);