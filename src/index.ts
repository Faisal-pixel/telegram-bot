import 'dotenv/config';
import { Telegraf, Markup } from 'telegraf';

const BOT_TOKEN = process.env.BOT_TOKEN;

if (!BOT_TOKEN) {
  throw new Error('BOT_TOKEN must be provided!');
}

console.log("Starting bot...");

const bot = new Telegraf(BOT_TOKEN);

bot.start((ctx) => ctx.reply(
    `Hi ${ctx.from.first_name || 'there'}! Welcome to the Creanr bot. How can I assist you today?`,
));

// COMMANDS
bot.command('help', (ctx) => {
  ctx.reply(
    'Here are some commands you can use:\n' +
    '/start - Start the bot\n' +
    '/help - Show this help message\n' +
    '/menu - Show the main menu\n'
  );
});



// Show buttons (inline keyboard)
bot.command('menu', (ctx) => {
  return ctx.reply('Choose an option:', Markup.inlineKeyboard([
    Markup.button.callback('Check status', 'STATUS'),
    Markup.button.callback('Contact support', 'SUPPORT'),
  ]));
});

// Reply to any text
bot.on('text', (ctx) => {
    const text = ctx.message.text.toLowerCase();
    if (text.includes('hello')) {
        return ctx.reply('Hello! How can I help you today?');
    }
  return ctx.reply(`You said: ${ctx.message.text}`);
});

// Handle button clicks
bot.action('STATUS', (ctx) => {
  ctx.reply('All systems are operational.');
});

bot.action('SUPPORT', (ctx) => {
  ctx.reply('Email us: support@yourcompany.com');
});

// ------------------------------------------------- DEV MODE (polling) -------------------------------------------------
// Polling = your bot asks Telegram "Any new messages for me?" every few seconds. In a loop
// Webhooks = Telegram asks your bot "Hey, you got any new messages?" whenever there's a new message for your bot
// Polling is easier to set up, but webhooks are more efficient and faster. For development and testing, polling is usually fine.
// For production, especially with many users, webhooks are recommended.
if(process.env.NODE_ENV !== "production") {
    bot.launch().then(() => console.log("Bot startd with polling"));
}

// GRACEFUL Stop
process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));

/*************************** WILL CHECK THE CODE OUT LATER *************************** */
// if(process.env.NODE_ENV === 'production') {
//   // Production mode - webhooks
//   const PORT = process.env.PORT || 3000;
//   const URL = process.env.URL || 'https://yourdomain.com'; // Replace with your domain

//   bot.startWebhook('/webhook', null, PORT);
//   bot.telegram.setWebhook(`${URL}/webhook`);
// } else {
//   // Development mode - polling
//   bot.launch();
// }