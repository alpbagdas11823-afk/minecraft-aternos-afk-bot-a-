const mineflayer = require('mineflayer');
require('./keep_alive'); // sunucuyu açık tutan küçük web server
const config = require('./config.json');

function createBot() {
  const bot = mineflayer.createBot({
    host: config.ip,
    port: config.port,
    username: config.name
  });

  bot.on('login', () => {
    console.log('Bot connected!');
  });

  bot.on('error', (err) => {
    console.error('Bot error:', err);
  });

  bot.on('end', () => {
    console.log('Bot disconnected. Reconnecting...');
    setTimeout(createBot, 5000); // 5 saniye sonra tekrar bağlan
  });
}

createBot();
