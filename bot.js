const { Client, GatewayIntentBits } = require("discord.js");

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

// Deine Amazon Tracking-ID (anpassen!)
const TRACKING_ID = "flips09-21";

client.on("ready", () => {
    console.log(`Eingeloggt als ${client.user.tag}`);
});

client.on("messageCreate", message => {
    if (message.author.bot) return;

    // Amazon-Link suchen
    const amazonRegex = /(https?:\/\/(?:www\.)?amazon\.[^\s]+)/g;
    const matches = message.content.match(amazonRegex);

    if (!matches) return;

    matches.forEach(link => {
        // ASIN aus dem Link ziehen (10-stelliger Code)
        const asinMatch = link.match(/\/([A-Z0-9]{10})(?=[/?]|$)/i);
        if (!asinMatch) return;

        const asin = asinMatch[1];

        // Neuen Affiliate-Link bauen
        const affiliateLink = `https://www.amazon.de/dp/${asin}?tag=${TRACKING_ID}`;

        message.reply(`🔗 Hier ist dein Affiliate-Link:\n${affiliateLink}`);
    });
});

// Bot mit Token starten (aus Umgebungsvariable)
client.login(process.env.BOT_TOKEN);
