require("dotenv").config();
const express = require("express");
const db = require("./config/db");
const usersRouter = require("./routes/users");

const app = express();

app.use(express.json({ limit: "1mb" }));

app.use("/users", usersRouter);

app.use((err, req, res, next) => {
  if (err && err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Invalid JSON payload." });
  }
  return next(err);
});

const PORT = process.env.PORT || 3000;

db.query("SELECT 1")
  .then(() => {
    console.log("MySQL connected successfully");
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Failed to connect to MySQL:", error.message);
    process.exit(1);
  });
