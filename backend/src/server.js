import "dotenv/config";
import app from "./app.js";
import { connectDatabase } from "./config/database.js";
import { User } from "./models/user-model.js";

const port = Number(process.env.PORT) || 3000;
try {
  const secret = process.env.JWT_SECRET;
  if (!secret?.trim() || secret === "replace-with-random-secret") {
    throw new Error("JWT_SECRET tanimli degil veya ornek deger kullaniliyor.");
  }
  if (!process.env.JWT_EXPIRES_IN?.trim()) throw new Error("JWT_EXPIRES_IN tanimli degil.");
  await connectDatabase();
  await User.init();
  app.listen(port, () => console.log(`Kampus API calisiyor: http://localhost:${port}`));
} catch (error) {
  console.error("Sunucu baslatilamadi:", error.message);
  process.exit(1);
}
