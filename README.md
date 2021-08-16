# discord-bot
Discord bot written with NodeJS, primarily utilizes Discord.js. Includes support for slash commands.

## Requirements
* NodeJs 16 or later

## Setup
1. `npm i`
2. Create .env file and fill with this template: 
```
BOT_TOKEN=<Your bot account's token>
CLIENT_ID=<Your bot account's client id>
GUILD_ID=<ID of guild you're using for testing>
```
3. `node index.js`
4. Console should print a message saying you've logged in

## Updating Slash Commands
Discord requires you to POST any new commands or changes to existing commands. I have included scripts to do this automatically:
* To update slash commands in your development guild: `node run scripts/updateDevCommands.js`
* To update slash commands across all guilds (will take up to an hour to propagate): `node run scripts/updateProdCommands.js`
* To clear commands from development guild (avoids duplicate commands in dev guild): `node run scripts/clearDevCommands.js`
