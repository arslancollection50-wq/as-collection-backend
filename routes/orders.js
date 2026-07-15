const express = require("express");
const Order = require("../models/Order");
const auth = require("../middleware/auth");
const adminAuth = require("../middleware/adminAuth");

const router = express.Router();

// POST /api/orders - place a new order (requires login)
router.post("/", auth, async (req, res) => {
  try {
    const { items, shippingAddress, phone } = req.body;
    if (!items || items.length === 0) {
      return res.status(400).json({ message: "Your cart is empty." });
    }
    if (!shippingAddress || !phone) {
      return res.status(400).json({ message: "Shipping address and phone are required." });
    }
    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const order = await Order.create({ user: req.userId, items, total, shippingAddress, phone });
    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ message: "Could not place order.", error: err.message });
  }
});

// GET /api/orders/mine - get logged in user's orders
router.get("/mine", auth, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.userId }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: "Could not fetch orders.", error: err.message });
  }
});

// GET /api/orders - all orders, admin only
router.get("/", adminAuth, async (req, res) => {
  try {
    const orders = await Order.find().populate("user", "name email").sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: "Could not fetch orders.", error: err.message });
  }
});

// PUT /api/orders/:id/status - update order status, admin only
router.put("/:id/status", adminAuth, async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!order) return res.status(404).json({ message: "Order not found." });
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: "Could not update order.", error: err.message });
  }
});

module.exports = router;