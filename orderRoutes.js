const express = require("express");
const router = express.Router();
const Order = require("../models/Order");


// 🔥 CREATE ORDER
router.post("/", async (req, res) => {
  try {
    const { orderId, products, total, name, phone, address } = req.body;

    const newOrder = new Order({
      orderId,
      products,
      total,
      name,
      phone,
      address,
      status: "Pending",
      createdAt: new Date()
    });

    await newOrder.save();

    res.json({
      success: true,
      message: "Order saved successfully",
      order: newOrder
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
});


// 🔥 GET ALL ORDERS
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// 🔥 GET SINGLE ORDER
router.get("/:id", async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// 🔥 UPDATE ORDER STATUS
router.put("/:id", async (req, res) => {
  try {
    const { status } = req.body;

    const updatedOrder = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    res.json({
      message: "Order updated successfully",
      order: updatedOrder
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// 🔥 DELETE ORDER
router.delete("/:id", async (req, res) => {
  try {
    await Order.findByIdAndDelete(req.params.id);

    res.json({
      message: "Order deleted successfully"
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


module.exports = router;