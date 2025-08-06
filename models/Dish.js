// models/Dish.js
const mongoose = require('mongoose');

const dishSchema = new mongoose.Schema({
  name: String,
  country: String,
  category: String, // e.g., 'Home', 'Guest', 'Party'
  budget: String,   // Low / Medium / High
  type: String,     // Breakfast / Lunch / Dinner / Sweet
});

module.exports = mongoose.model('Dish', dishSchema);
