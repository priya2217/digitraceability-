const express = require("express");
const router = express.Router();
const Alert = require("../models/Alert");

// GET all alerts
router.get("/alerts", async (req, res) => {
  try {
    const alerts = await Alert.find().sort({ time: -1 });
    res.json(alerts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
