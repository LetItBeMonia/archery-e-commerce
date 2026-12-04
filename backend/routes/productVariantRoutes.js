import express from "express";
import {
  updateProductVariant,
  deleteProductVariant,
  getProductVariant,
  // createNewProductVariant,
} from "../controllers/productVariantController.js";

const router = express.Router();

router.get("/:id", getProductVariant);
//router.post("/", createNewProductVariant); //TODO: zastanowic się jak by to miało działać i wyglądać na UI
router.patch("/:id", updateProductVariant);
router.delete("/:id", deleteProductVariant);

export default router;
