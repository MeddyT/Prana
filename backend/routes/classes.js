const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.json([
    {
      id: 1,
      name: "Morning Flow Yoga",
      instructor: "Sarah",
      duration: 60
    }
  ]);
});

module.exports = router;