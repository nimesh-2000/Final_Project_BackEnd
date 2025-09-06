const express = require("express");
const router = express.Router();
const { addDetection, getUserDetections } = require("../controllers/detectionController");
const authenticate = require("../middleware/auth");

router.post("/add", authenticate, addDetection);
router.get("/my", authenticate, getUserDetections);

module.exports = router;
