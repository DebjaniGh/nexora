import express from "express";
import {
  getProducts,
  findOne,
  createProduct,
  updateProduct,
} from "../controllers/productController.js";

const router = express.Router();

// Routes decide which URL maps to which handler:
router.get("/", getProducts);
router.get("/:id", findOne);

router.post("/", createProduct);
router.patch("/:id", updateProduct);

export default router;
