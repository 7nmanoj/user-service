const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/", async (req, res) => {
  const [rows] = await db.query("SELECT * FROM users");
  res.json(rows);
});

router.post("/", async (req, res) => {
  const { name } = req.body;

  await db.query("INSERT INTO users(name) VALUES (?)", [name]);

  res.json({ message: "User created" });
});

module.exports = router;