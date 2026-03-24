const express = require("express");
const router = express.Router();
const Chat = require("../models/chat");

const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

const { protect } = require("./authroutes");
// save chat
router.post("/chat", protect ,async (req, res) => {
  try {
    const { question, answer } = req.body;

    const newChat = new Chat({
      question,
      answer
    });

    await newChat.save();

    res.json({ message: "Chat saved successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// get all chats
router.get("/chats", protect, async (req, res) => {
  try {
    const chats = await Chat.find().sort({ createdAt: -1 });
    res.json(chats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});



// ai reply
router.post("/ask", protect, async (req, res) => {
  try {
    const { question } = req.body;
    const q = question.toLowerCase();

    let resultText = "No matching analysis found.";

    // --- highest tourism receipts ---
    if (q.includes("highest tourism receipts")) {
      let max = 0;
      let country = "";

      global.tourismData.forEach(row => {
        let receipts = row.tourism_receipts;

        if (!receipts) return;

        receipts = receipts.toString().replace(/[^0-9.-]+/g, "");
        const value = parseFloat(receipts);

        if (!isNaN(value) && value > max) {
          max = value;
          country = row.country_name;
        }
      });

      resultText = `Dataset result: ${country} has the highest tourism receipts with value ${max}.`;
    }

    // --- average stay ---
    if (q.includes("average stay")) {
      let total = 0;
      let count = 0;

      global.tourismData.forEach(row => {
        const value = parseFloat(row.avg_stay);

        if (!isNaN(value)) {
          total += value;
          count++;
        }
      });

      const avg = total / count;
      resultText = `Dataset result: The average stay across countries is ${avg.toFixed(2)} days.`;
    }

    // --- AI explanation ---
    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content:
            "You are a tourism analytics assistant. Always explain the dataset result provided."
        },
        {
          role: "user",
          content: `User question: ${question}. ${resultText}`
        }
      ],
      model: "llama-3.1-8b-instant"
    });

    const answer = completion.choices[0].message.content;

    // save chat
    const chat = new Chat({
      question,
      answer
    });

    await chat.save();

    res.json({ answer });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});



module.exports = router;