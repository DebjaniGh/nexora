import express from "express";
import cors from "cors";
import "dotenv/config.js"; // Load environment variables from .env file
import { pool } from "./db/pool.js";

const app = express();
app.use(cors()); // configure API to allow requests from other origins (CORS)
const PORT = process.env.PORT || 3000;

app.use(express.json()); // Middleware to parse JSON request bodies

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

async function getProducts(req, res) {
  try {
    const result = await pool.query("SELECT * FROM products");
    res.json(result.rows);
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({ error: "Failed to fetch products." });
  }
}

async function findOne(req, res) {
  try {
    const { id } = req.params;
    // keep sql separate from the code to avoid sql injection
    const result = await pool.query("SELECT * FROM products WHERE id = $1", [
      id,
    ]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Product not found." });
    }
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch product." });
  }
}

app.get("/api/products", getProducts);

app.get("/api/products/:id", findOne);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
