require("dotenv").config();
const { REST, Routes, Client } = require("discord.js");

const commands = [
  {
    name: "ping",
    description: "Replies with Ping!",
  },
];

const rest = new REST({ version: "10" }).setToken(
  process.env.LOGIN_KEY,
);

(async () => {
  try {
    console.log("Started Refreshing application (/) commands");

    await rest.put(Routes.applicationCommands(process.env.SECRET_KEY), {
      body: commands,
    });

    console.log('Successfully reloaded application ("/") commands.');
  } catch (error) {
    console.error(error);
  }
})();
