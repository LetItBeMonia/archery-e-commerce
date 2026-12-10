import express from "express";
import {
  getProductsAdmin,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../../controllers//admin/productController.js";

const router = express.Router();

// Get all products with optional search, sorting and pagination
router.get("/", getProductsAdmin);

router.post("/", createProduct);
router.patch("/:id", updateProduct);
router.delete("/:id", deleteProduct);

export default router;
