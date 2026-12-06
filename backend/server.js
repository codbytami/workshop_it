import express from "express";
import mongoose from "mongoose";
import cors from "cors";

import authRoutes from "./routes/auth.js";
import userRoutes from "./routes/users.js";
import vlogRoutes from "./routes/vlogs.js";
import tagRoutes from "./routes/tags.js";
import Tag from "./models/Tag.js";

const app = express();
const PORT = 6969;

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/vlogs", vlogRoutes);
app.use("/api/tags", tagRoutes);

const seedTags = async () => {
  const count = await Tag.countDocuments();
  if (count === 0) {
    await Tag.insertMany([
      { name: "Sidequest" },
      { name: "Random" },
      { name: "Travel" },
      { name: "Gaming" },
      { name: "Regie" },
    ]);
    console.log("Tag-uri inițiale adăugate!");
  }
};

mongoose
  .connect("mongodb+srv://lucaoctavian2906_db_user:HAnH5PiypD1U0j5P@cluster0.tldjzkj.mongodb.net/vlog-it?retryWrites=true&w=majority")
  .then(async () => {
    console.log("Conectat la MongoDB!");
    await seedTags();
    app.listen(PORT, () => console.log(`Viata de caine pe portul ${PORT}`));
  })
  .catch((err) => console.log("Eroare la conectare:", err));