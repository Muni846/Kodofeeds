
import express from "express";
import cors from "cors";
import OpenAI from "openai";

const app = express();
app.use(cors());
app.use(express.json());

// Set your OpenAI API key in the hosting dashboard (never in the browser)
const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// Simple system instruction to make it your Poultry Farm Guide
const SYSTEM_PROMPT = "You are 'Poultry Farm Guide' for Kodofeeds.com. Answer simply and practically for Indian poultry farmers.";

app.post("/api/chat", async (req, res) => {
  try {
    const userText = String(req.body?.text || "");
    const messages = [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: userText }
    ];

    const r = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages
    });

    res.json({ reply: r.choices[0].message.content || "" });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "OpenAI request failed" });
  }
});

app.get("/", (_req, res) => res.send("Kodofeeds chat server OK"));
app.listen(process.env.PORT || 3000, () => {
  console.log("Server running on port " + (process.env.PORT || 3000));
});
