const { SlashCommandBuilder } = require('@discordjs/builders');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('ban-league-players')
        .setDescription('Clear out the degenerates.'),
    async execute(interaction) {
        // TODO implement
        await interaction.reply("Not yet implemented");

        // await interaction.reply("Banning anyone currently playing League of Legends...");
        // // Get map of all members currently playing league
        // let onlineMembers = (await interaction.guild.members.fetch())
        //     .filter((member) => {
        //         !member.user.bot && 
        //         member.user.presence.game.name.toString().toLowerCase() == 'league of legends';
        //     });
        // // Ban all members found to be playing league
        // onlineMembers.map((member) => await member.ban());

        // // Once done, log success message to console
        // console.log("Banned everyone currently playing League of Legends.");
    }
}