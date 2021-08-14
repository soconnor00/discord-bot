/* Discord.js written as CommonJS module, so must be imported this way */
const { Client, Intents, Collection } = require('discord.js');
const config = require('./config.json');
const fs = require('fs');
const dotenv = require('dotenv');
// const ytdl = require('ytdl-core');

// Retrieve environment variables
dotenv.config();
if (dotenv.error) throw result.error;

// Discord.js client setup
const client = new Client({ intents: [Intents.FLAGS.GUILDS, Intents.FLAGS.GUILD_MESSAGES]});
client.commands = new Collection();
const commandFiles = fs.readdirSync('./commands').filter(file => file.endsWith('.js'));
for (const file of commandFiles) {
    const command = require(`./commands/${file}`);
    client.commands.set(command.data.name, command);
}

// Log when ready
client.on('ready', () => {
    console.log(`Logged in as ${client.user.tag}`);
});

// For slash commands
client.on('interactionCreate', async interaction => {
    // Check if interaction is command
    if (!interaction.isCommand()) return;

    // Check if command exists
    const  { commandName } = interaction;
    if (!client.commands.has(commandName)) return;

    // Try to execute command, error if necessary
    try {
        await client.commands.get(commandName).execute(interaction)
    } catch (error) {
        console.error(error);
        await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
    }
});

client.login(process.env.BOT_TOKEN);

/* Possible future code for playing music */
// // Map of server queues
// const queues = new Map();

// async function bot_execute(message, args, serverQueue) {

//     const voiceChannel = message.member.voice.channel;
//     if (!voiceChannel) {
//         return message.reply('You need to be in a voice channel to play music!');
//     }

//     const permissions = voiceChannel.permissionsFor(message.client.user);
//     if (!permissions.has('CONNECT') || !permissions.has('SPEAK')) {
//         return message.reply('I need permission to join and speak in your voice channel!');
//     }

//     const songInfo = await ytdl.getInfo(args[0]);
//     const song = {
//         title: songInfo.videoDetails.title,
//         url: songInfo.videoDetails.video_url
//     };
    
// }

/* Old code for reading commands (deprecated) */
// Read incoming messages
// client.on('messageCreated', message => {

//     // Ignore message if it's from a bot
//     if (message.author.bot) return; 

//     // Check for sus phrases, if not sus, return
//     if (!message.content.startsWith(config.prefix)) {
//         for (var i = 0; i < config.sus_phrases.length; i++) {
//             if (message.content.toLowerCase().includes(config.sus_phrases[i])) {
//                 message.reply(`https://youtu.be/MPiEAI5RTKM`)
//                 .then(console.log(`${message.author.tag} is sus`));
//                 return;
//             }
//         }
//         // Not sus
//         return;
//     }

//     // Get command
//     const commandBody = message.content.slice(config.prefix.length);
//     const args = commandBody.split(' ');
//     const command = args.shift().toLowerCase();

//     // Ping command for benchmarking
//     if (command === 'ping') {
//         message.reply('Pong!')
//         .then(message.reply(`${timeTaken = message.createdTimestamp - Date.now()}ms`))
//         .then(console.log(`Responded to ${message.author.tag}'s ping in ${timeTaken}ms`));
//     }

//     // // Handle Music
//     // else if (command === 'play') {
//     //     bot_execute(message, args, queues.get(message.guild.id));
//     // }
//     // else if (command === 'skip') {
//     //     bot_skip(message, queues.get(message.guild.id));
//     // }
//     // else if (command === 'stop') {
//     //     bot_stop(message, queues.get(message.guild.id));
//     // }

//     // Rickroll
//     else if (command === 'rickroll') {
//         message.reply(`https://youtu.be/ub82Xb1C8os`)
//         .then(console.log(`Rickrolled ${message.author.tag}`));
//     }

// });
