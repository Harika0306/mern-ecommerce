import express from "express";

import {
    addtoCart,
    removeItem,
    updateQuantity,
    getCart
} from "../controllers/cartControllers.js"

const router = express.Router();

// ADD item to cart
router.post("/add", addtoCart);

// REMOVE item from cart
router.post("/remove", removeItem);

// UPDATE quantity
router.post("/update", updateQuantity);

// GET user's cart
router.get("/:userId", getCart);

export default router;