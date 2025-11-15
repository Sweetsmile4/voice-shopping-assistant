import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Schema & Model
const itemSchema = new mongoose.Schema({
  name: String,
  category: String,
  qty: { type: Number, default: 1 },
  createdAt: { type: Date, default: Date.now },
  timesAdded: { type: Number, default: 1 },
});

const Item = mongoose.model("Item", itemSchema);

// Routes
app.get("/items", async (req, res) => {
  const items = await Item.find().sort({ createdAt: -1 });
  res.json(items);
});

app.post("/items", async (req, res) => {
  try {
    const { name, qty, category } = req.body;
    let item = await Item.findOne({ name: name.toLowerCase() });

    if (item) {
      item.qty += qty || 1;
      item.timesAdded += 1;
      await item.save();
      return res.json(item);
    }

    const newItem = new Item({
      name: name.toLowerCase(),
      qty: qty || 1,
      category: category || "others",
    });
    await newItem.save();
    res.json(newItem);
  } catch (err) {
    res.status(500).json({ error: "Failed to add item" });
  }
});

app.delete("/items/:id", async (req, res) => {
  try {
    await Item.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete item" });
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

app.get("/", (req, res) => {
  res.send("✅ Voice Shopping Assistant backend is running!");
});
