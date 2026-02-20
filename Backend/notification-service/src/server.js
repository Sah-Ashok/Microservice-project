import dotenv from "dotenv";
import app from "./app.js";
import { startNotificationConsumer } from "./kafka/notificationConsumer.js";

dotenv.config();

const PORT = process.env.PORT || 4004;
startNotificationConsumer().catch((err)=>{
  console.error("Failed to start notification consumer", err);
});

app.listen(PORT, () => {
  console.log(`🚀 Notification service running on port ${PORT}`);
});
