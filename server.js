
require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("KRISH AI Backend is running!");
});

app.post("/api/chat", async (req, res) => {
  try {
    const messages = req.body.messages;

    if (!Array.isArray(messages)) {
      return res.status(400).json({ error: "Invalid messages" });
    }

    const result = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
        instructions: "You are KRISH AI, created by Kish Raj. You are a helpful text-based assistant.",
        input: messages.slice(-20)
      })
    });

    const data = await result.json();

    if (!result.ok) {
      return res.status(result.status).json({
        error: data.error?.message || "OpenAI request failed"
      });
    }

    res.json({
      reply: data.output_text || "No reply received"
    });

  } catch (error) {
    res.status(500).json({ error: "Backend server error" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, "0.0.0.0", () => {
  console.log("KRISH AI server started on port " + PORT);
});
