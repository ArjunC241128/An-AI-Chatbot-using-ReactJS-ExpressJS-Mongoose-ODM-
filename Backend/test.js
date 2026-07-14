/*import "dotenv/config";

try {
  const response = await fetch("https://api.openai.com/v1/models", {
    headers: {
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
    },
  });

  console.log(response.status);
  console.log(await response.text());
} catch (err) {
  console.error(err);
}
  */
 import mongoose from "mongoose";
import "dotenv/config";

console.log("URI:", process.env.MONGODB_URI);

try {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log("✅ Connected!");
} catch (err) {
  console.error(err);
}