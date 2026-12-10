const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors({
  origin: "http://localhost:3000",
}));

app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("Express server is running!");
});

// API route
app.get("/api/hello", (req, res) => {
  res.json({
    success: true,
    message: "Hello from Express server!",
  });
});

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});