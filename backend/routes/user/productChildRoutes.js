import express from "express";
import {
  updateProductChild,
  deleteProductChild,
  getProductChild,
  // createNewProductChild,
} from "../../controllers/user/productChildController.js";

const router = express.Router();

router.get("/:id", getProductChild);
//router.post("/:id", createNewProductChild); // dodatkowo*
router.patch("/:id", updateProductChild);
router.delete("/:id", deleteProductChild);

export default router;
