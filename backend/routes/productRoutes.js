import express from "express";
import {
  // createProduct,
  deleteProduct,
  getAllProducts,
  updateProduct,
} from "../controllers/productController.js";

const router = express.Router();

router.get("/", getAllProducts);
// router.post("/", createProduct); // TODO: zastanowic się jak by to miało działać i wyglądać na UI
router.patch("/:id", updateProduct);
router.delete("/:id", deleteProduct);

export default router;
