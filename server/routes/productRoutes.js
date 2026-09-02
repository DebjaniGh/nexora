import express from "express";
import { getProducts, findOne } from "../controllers/productController.js";

const router = express.Router();

// Routes decide which URL maps to which handler:
router.get("/", getProducts);
router.get("/:id", findOne);

export default router;
