const mineflayer = require('mineflayer');

const bot = mineflayer.createBot({
  host: 'YOUR_SERVER_IP',
  port: 25565,
  username: 'RulerBot'
});

bot.on('login', () => {
  console.log('Bot connected!');
});

bot.on('end', () => {
  console.log('Bot disconnected.');
});

bot.on('error', console.log);
