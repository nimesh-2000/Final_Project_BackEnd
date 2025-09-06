const Detection = require("../models/Detection");

// Add detection
exports.addDetection = (req, res) => {
  const { file_name, disease_status, stage, latitude, longitude } = req.body;
  const user_id = req.user.id;

  Detection.create({ user_id, file_name, disease_status, stage, latitude, longitude }, (err, result) => {
    if (err) return res.status(500).json({ message: "Failed to save detection" });
    res.status(201).json({ message: "Detection saved successfully" });
  });
};

// Get user's detections
exports.getUserDetections = (req, res) => {
  const user_id = req.user.id;
  Detection.findByUserId(user_id, (err, results) => {
    if (err) return res.status(500).json({ message: "Database error" });
    res.json(results);
  });
};
