const express = require('express');
const router = express.Router();
const countryDishes = require('../data/countryDishes');

router.get('/:country', (req, res) => {
  const country = req.params.country.trim().toLowerCase();
  const matchedKey = Object.keys(countryDishes).find(
    (key) => key.toLowerCase() === country
  );

  if (!matchedKey) {
    return res.status(404).json({ error: 'Country not found' });
  }

  res.json({ dishes: countryDishes[matchedKey] });
});

module.exports = router;
