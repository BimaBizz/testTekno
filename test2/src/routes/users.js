const express = require("express");
const db = require("../config/db");
const requireJson = require("../middleware/requireJson");

const router = express.Router();

router.post("/", requireJson, async (req, res) => {
  const { name, email, password } = req.body || {};

  if (!name || !email || !password) {
    return res.status(400).json({ message: "name, email, and password are required." });
  }

  const normalizedEmail = String(email).toLowerCase().trim();

  try {
    const [existing] = await db.query("SELECT id FROM users WHERE email = ?", [normalizedEmail]);
    
    if (existing.length > 0) {
      return res.status(409).json({ message: "Email already exists." });
    }

    const [result] = await db.query(
      "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
      [String(name).trim(), normalizedEmail, String(password)]
    );

    const [newUser] = await db.query(
      "SELECT id, name, email, created_at FROM users WHERE id = ?",
      [result.insertId]
    );

    return res.status(201).json({
      id: newUser[0].id,
      name: newUser[0].name,
      email: newUser[0].email,
      createdAt: newUser[0].created_at
    });
  } catch (error) {
    if (error && error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ message: "Email already exists." });
    }
    return res.status(500).json({ message: "Failed to create user." });
  }
});

router.get("/", async (req, res) => {
  try {
    const [users] = await db.query(
      "SELECT id, name, email, created_at FROM users ORDER BY created_at DESC"
    );
    return res.json(users);
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch users." });
  }
});

router.get("/:id", async (req, res) => {
  const { id } = req.params;
  
  if (isNaN(id) || parseInt(id) < 1) {
    return res.status(400).json({ message: "Invalid user ID." });
  }

  try {
    const [users] = await db.query(
      "SELECT id, name, email, created_at FROM users WHERE id = ?",
      [id]
    );

    if (users.length === 0) {
      return res.status(404).json({ message: "User not found." });
    }

    return res.json(users[0]);
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch user." });
  }
});

router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  
  if (isNaN(id) || parseInt(id) < 1) {
    return res.status(400).json({ message: "Invalid user ID." });
  }

  try {
    const [result] = await db.query("DELETE FROM users WHERE id = ?", [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "User not found." });
    }

    return res.json({ message: "User deleted." });
  } catch (error) {
    return res.status(500).json({ message: "Failed to delete user." });
  }
});

module.exports = router;
