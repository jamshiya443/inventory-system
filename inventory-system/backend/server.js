const express = require("express");
const cors = require("cors");
const logger = require("./middleware/logger");
const mongoose = require("mongoose");
require("dotenv").config();

const itemRoutes = require("./routes/items");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware logger
app.use(express.json());
app.use(cors());
app.use(logger);

// Routes
app.get("/", (req, res) => {
  res.send("Inventory API is Running");
});

app.get("/health", (req, res) => {
  res.json({ status: "OK", message: "Server is healthy" });
});

app.use("/items", itemRoutes);

// 404 handleing
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ Connected to MongoDB");
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch(err => {
    console.error("❌ MongoDB connection failed:", err);
  });
