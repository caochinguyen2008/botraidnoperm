import fetch from "node-fetch";

const APP_ID = "YOUR_APPLICATION_ID";
const BOT_TOKEN = "YOUR_BOT_TOKEN"; // dùng tạm để đăng ký command

const command = {
  name: "hello",
  description: "Chào từ bot kiểu Novela!",
  type: 1,
};

await fetch(`https://discord.com/api/v10/applications/${APP_ID}/commands`, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Authorization": `Bot ${BOT_TOKEN}`,
  },
  body: JSON.stringify(command),
});

console.log("✅ Slash command /hello đã được đăng ký!");
