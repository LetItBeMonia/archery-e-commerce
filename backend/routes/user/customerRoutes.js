import {
  getAllCustomers,
  createCustomer,
} from "../../controllers/user/customerController.js";
import express from "express";

const router = express.Router();

router.get("/", getAllCustomers);

router.post("/", createCustomer);

export default router;
