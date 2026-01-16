import express from "express";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const app = express();

// FIXED CORS
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.sendStatus(200);
  next();
});

const STRAPI = "http://localhost:1337";

// ---------------- Current Affairs ----------------
app.get("/api/current-affairs", async (req, res) => {
  try {
    const date = req.query.date;

    let url = `${STRAPI}/api/current-affairs?sort=date:desc`;

    if (date) {
      url = `${STRAPI}/api/current-affairs?filters[date][$eq]=${date}&sort=date:desc`;
    }

    const response = await axios.get(url);
    res.json(response.data);
  } catch (err) {
    console.error("Current affairs error:", err.message);
    res.status(500).json({ error: "Failed to fetch current affairs" });
  }
});

// ---------------- Daily Topics ----------------
app.get("/api/daily-topics", async (req, res) => {
  try {
    const response = await axios.get(`${STRAPI}/api/daily-topics`);
    res.json(response.data);
  } catch (err) {
    console.error("Daily topic error:", err.message);
    res.status(500).json({ error: "Daily topic fetch failed" });
  }
});

// ---------------- Quizzes ----------------
app.get("/api/quizzes", async (req, res) => {
  try {
    const date = req.query.date;
    const response = await axios.get(
      `${STRAPI}/api/quizzes?filters[date][$eq]=${date}&populate=*`
    );
    res.json(response.data);
  } catch (err) {
    console.error("Quiz error:", err.message);
    res.status(500).json({ error: "Quiz fetch failed" });
  }
});

// ---------------- Test ----------------
app.get("/ping", (req, res) => {
  res.json({ status: "backend working" });
});

app.listen(5001, () => {
  console.log("🔥 Express running on http://localhost:5001");
});
