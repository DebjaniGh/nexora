import express from "express";
import cors from "cors";
import "dotenv/config.js"; // Load environment variables from .env file
import productRoutes from "./routes/productRoutes.js";

const app = express();
app.use(cors()); // configure API to allow requests from other origins (CORS)
const PORT = process.env.PORT || 3000;

app.use(express.json()); // Middleware to parse JSON request bodies

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.use("/api/products", productRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
