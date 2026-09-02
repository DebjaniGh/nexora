import express from "express";
import cors from "cors";
import { products } from "./data/products.js";

const app = express();
app.use(cors()); // configure API to allow requests from other origins (CORS)
const PORT = process.env.PORT || 3000;

app.use(express.json()); // Middleware to parse JSON request bodies

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.get("/api/products", (req, res) => {
  res.json(products);
});

app.get("/api/products/:id", (req, res) => {
  const productId = req.params.id;
  const matchingProduct = products.find((product) => product.id === productId);
  if (matchingProduct) {
    res.json(matchingProduct);
  } else {
    res
      .status(404)
      .json({ error: "could not find the product with the given ID." });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
