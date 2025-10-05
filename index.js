import express from "express";
import { verifyKeyMiddleware } from "discord-interactions";

const app = express();
const PORT = process.env.PORT || 3000;

// Public key của bạn trong Developer Portal (tab "General Information")
const PUBLIC_KEY = "YOUR_DISCORD_PUBLIC_KEY_HERE";

// Middleware xác thực request đến từ Discord
app.post("/interactions", verifyKeyMiddleware(PUBLIC_KEY), async (req, res) => {
  const interaction = req.body;

  if (interaction.type === 1) {
    // Ping request
    return res.send({ type: 1 });
  }

  // Khi người dùng gọi slash command
  if (interaction.type === 2) {
    const { name } = interaction.data;

    if (name === "hello") {
      return res.send({
        type: 4, // Channel message with source
        data: {
          content: "👋 Xin chào! Bot này không cần add vào server!",
        },
      });
    }
  }

  res.send({ type: 4, data: { content: "❌ Không hiểu lệnh." } });
});

app.listen(PORT, () => console.log(`Server chạy ở cổng ${PORT}`));
