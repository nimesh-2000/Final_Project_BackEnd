const db = require("../config/db");

const Detection = {};

// Add new detection
Detection.create = (detectionData, callback) => {
  const { user_id, file_name, disease_status, stage, latitude, longitude } = detectionData;
  const sql = `INSERT INTO detections (user_id, file_name, disease_status, stage, latitude, longitude)
               VALUES (?, ?, ?, ?, ?, ?)`;
  db.query(sql, [user_id, file_name, disease_status, stage, latitude, longitude], callback);
};

// Get detections by user
Detection.findByUserId = (user_id, callback) => {
  const sql = "SELECT * FROM detections WHERE user_id = ? ORDER BY created_at DESC";
  db.query(sql, [user_id], callback);
};

module.exports = Detection;
