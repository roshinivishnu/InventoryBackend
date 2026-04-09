import express from "express";
import {
  addItem,
  getItems,
  getItem,
  updateItem,
  deleteItem
} from "../controllers/inventoryController.js";

import validateItem from "../middleware/validation.js";

const router = express.Router();

router.post("/", validateItem, addItem);
router.get("/", getItems);
router.get("/:id", getItem);
router.put("/:id", updateItem);
router.delete("/:id", deleteItem);

export default router;