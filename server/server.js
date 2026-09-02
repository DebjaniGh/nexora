import express from "express";
import { products } from "./data/products.js";

const app = express();

const PORT = process.env.PORT || 3000;

app.get("/api/products", (req, res) => {
  res.json(products);
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
