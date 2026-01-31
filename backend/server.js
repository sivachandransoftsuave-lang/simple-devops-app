const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const VERSION = "1.0.0";
const ENV = process.env.NODE_ENV || "development";

app.get("/health", (req, res) => {
  res.json({ status: "UP" });
});

app.get("/version", (req, res) => {
  res.json({
    version: VERSION,
    environment: ENV
  });
});

app.get("/api/message", (req, res) => {
  res.json({ message: "Hello from backend 🚀" });
});

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
