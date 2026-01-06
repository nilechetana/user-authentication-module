const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const app = express();

// CORS (IMPORTANT)
app.use(cors({
  origin: "*",
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());

// routes
app.use("/api", require("./routes/auth"));
app.use("/api", require("./routes/profile"));

// connect DB
connectDB();

const PORT = 5000;
app.listen(PORT, () => {
  console.log("✅ Server running on port", PORT);
});
