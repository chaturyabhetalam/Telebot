const { Telegraf } = require('telegraf');
const env = require('dotenv');
const fs = require('fs');
env.config();

const bot = new Telegraf(process.env.token);

// Start command
bot.start((ctx) => ctx.reply('hi iam bot'));

// Custom command: /thinnava
bot.command('thinnava', (ctx) => {
    ctx.reply('ledhu');
});

// Command to send location
bot.command('location', (ctx) => {
    ctx.replyWithLocation(12.9716, 77.5946); // Bangalore coords
});

// Command to send an audio file
bot.command('audio', async (ctx) => {
    await ctx.replyWithAudio({
        source: fs.createReadStream('c:/Users/chatu/OneDrive/Documents/WhatsApp Audio 2025-08-04 at 18.39.44_cb68d3be.waptt.opus'),
        caption: 'audio file'
    });
});

// Command to send bold HTML text
bot.command('goa', (ctx) => {
    ctx.replyWithHTML('<b>hiii goa</b>');
});

// Launch bot
bot.launch();
