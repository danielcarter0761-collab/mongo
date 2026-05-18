const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// Schema + Model
const userSchema = new mongoose.Schema({
  name: String,
  age: Number,
  city: String
});

const User = mongoose.model("User", userSchema);

// Test route
app.get("/", (req, res) => {
  res.send("API running");
});

// Save data
app.post("/api/users", async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.send("Data saved");
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// Quick test
app.get("/test-save", async (req, res) => {
  const user = new User({
    name: "Test",
    age: 20,
    city: "Delhi"
  });

  await user.save();
  res.send("Test data saved");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log("Server running"));
