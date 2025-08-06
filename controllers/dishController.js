// controllers/dishController.js
const countryDishes = require('../data/countryDishes');

exports.getDishesByCountry = (req, res) => {
  const { country } = req.params;
  const dishes = countryDishes[country];

  if (!dishes) return res.status(404).json({ error: 'Country not found' });

  res.json(dishes);
};
