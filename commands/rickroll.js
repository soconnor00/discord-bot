const { SlashCommandBuilder } = require('@discordjs/builders');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('rickroll')
        .setDescription('You know the rules, and so do I.'),
    async execute(interaction) {
        await interaction.reply('https://youtu.be/ub82Xb1C8os');
    }
};