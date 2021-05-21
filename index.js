const Discord = require("discord.js");
const config = require("./config.json");

const client = new Discord.Client();

// Prefix for bot messages
const prefix = "!";

// Sus phrases
const sus = ['sus', 'among', 'amogus'];

// Log when ready
client.on('ready', () => {
    console.log(`Logged in as ${client.user.tag}`);
});

// Read incoming messages
client.on("message", message => {

    // Ignore message if it's from a bot
    if (message.author.bot) return; 

    // Check for sus phrases
    if (!message.content.startsWith(prefix)) {
        for (var i = 0; i < sus.length; i++) {
            if (message.content.toLowerCase().includes(sus[i])) {
                message.reply(`https://youtu.be/MPiEAI5RTKM`)
                .then(console.log(`${message.author.tag} is sus`));
                return;
            }
        }
        // Return if not found
        return;
    }

    const commandBody = message.content.slice(prefix.length);
    const args = commandBody.split(' ');
    const command = args.shift().toLowerCase();

    // Ping command for benchmarking
    if (command === "ping") {
        const timeTaken = Date.now() - message.createdTimestamp;
        message.reply(`Pong! ${timeTaken}ms`)
        .then(console.log(`Responded to ${message.author.tag}'s ping`));
    }

    // Rickroll
    else if (command === "rickroll") {
        message.reply(`https://youtu.be/ub82Xb1C8os`)
        .then(console.log(`Rickrolled ${message.author.tag}`));
    }

});

client.login(config.BOT_TOKEN);
