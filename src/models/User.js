const db = require("../config/db");

const User = {};

// Create a new user
User.create = (userData, callback) => {
  const { username, email, password } = userData;
  const sql = "INSERT INTO users (username, email, password) VALUES (?, ?, ?)";
  db.query(sql, [username, email, password], callback);
};

// Find user by email
User.findByEmail = (email, callback) => {
  const sql = "SELECT * FROM users WHERE email = ?";
  db.query(sql, [email], callback);
};

// Find user by ID
User.findById = (id, callback) => {
  const sql = "SELECT * FROM users WHERE id = ?";
  db.query(sql, [id], callback);
};

module.exports = User;
