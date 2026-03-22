const express = require("express");
const router = express.Router();
const verifyToken = require("../middleware/auth");

const {
  getAllstdCount,
  topScorer,
  average
} = require('../Controllers/DashBoard');

router.get("/studentCount", verifyToken, getAllstdCount);
router.get("/topper", verifyToken, topScorer);
router.get("/average", verifyToken, average);

module.exports = router;