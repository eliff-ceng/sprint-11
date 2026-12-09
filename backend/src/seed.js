import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { randomBytes } from "node:crypto";
import { connectDatabase } from "./config/database.js";
import { seedEvents } from "./data/seed-events.js";
import { Event } from "./models/event-model.js";
import { User } from "./models/user-model.js";
import { todayStart, formatDate } from "./utils/date.js";

try {
  await connectDatabase();
  await User.init();
  // Yalnizca gelistirme/test veritabaninda calistirin: tum etkinlik ve kullanicilari siler.
  await Event.deleteMany({});
  await User.deleteMany({});
  const owner = await User.create({ name: "Seed Kullanıcısı", email: "seed@example.test", passwordHash: await bcrypt.hash(randomBytes(24).toString("hex"), 10) });
  const offsets = [-30, -10, 7, 14, 21, 28];
  const inserted = await Event.insertMany(seedEvents.map((event, index) => {
    const date = new Date(todayStart().getTime() + offsets[index] * 86400000);
    return { ...event, date: formatDate(date), owner: owner._id };
  }));
  console.log(`Seed tamamlandi: ${inserted.length} etkinlik eklendi.`);
} catch (error) {
  console.error("Seed basarisiz:", error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
