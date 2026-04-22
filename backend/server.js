const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const memberRoutes = require("./routes/members");

const app = express();
const PORT = 5000;

mongoose
  .connect("mongodb://localhost:27017/teamdb")
  .then(() => {
    console.log("MongoDB connected successfully");
  })
  .catch((error) => {
    console.error("MongoDB connection error:", error.message);
  });

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use("/members", memberRoutes);
app.use("/api/members", memberRoutes);

app.listen(PORT, () => {
  console.log("Server running on port 5000");
});
