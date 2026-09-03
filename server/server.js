import express from "express";
import cors from "cors";
// must be imported before anything that reads process.env (e.g. db/pool.js,
// pulled in indirectly via productRoutes) — ES module imports execute in
// order, so dotenv has to run first or those reads see undefined
import "dotenv/config.js";
import productRoutes from "./routes/productRoutes.js";

const app = express();
app.use(cors()); // configure API to allow requests from other origins (CORS)
const PORT = process.env.PORT || 3000;

app.use(express.json()); // Middleware to parse JSON request bodies

// simple request logger — must call next() or every request hangs
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.use("/api/products", productRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
