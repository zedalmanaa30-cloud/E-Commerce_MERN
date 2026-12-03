import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import userRoute from "./routes/userRoute";
import productRoute from "./routes/productRoute";
import cartRoute from "./routes/cartRoute";
import { seedInitialProducts } from "./services/protducService";

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

app.use(express.json());
app.use(cors());

mongoose
  .connect(process.env.DATABASE_URL as string)
  .then(async () => {
    console.log("mongo connected !");
    await seedInitialProducts();
  })
  .catch((err) => console.log("failed to connect!", err));

const router = express.Router();
router.use("/user", userRoute);
router.use("/product", productRoute);
router.use("/cart", cartRoute);

app.use("/api", router); // لو وصل الطلب بالبادئة /api
app.use("/", router);    // لو حذفها Vercel

// التشغيل المحلي فقط
if (process.env.NODE_ENV !== "production") {
  app.listen(port, () => {
    console.log("running on port " + port);
  });
}

export default app;