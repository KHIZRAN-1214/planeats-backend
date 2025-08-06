// controllers/menuController.js
const countryDishes = require('../data/countryDishes');

exports.generateMenu = (req, res) => {
  let { country, category, days, meals, budget, favorites } = req.body;

  // ✅ Validate required fields
  if (!country || !category || !days || !meals || !budget) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  // ✅ Normalize country input
  const cleanedCountry = country.trim().toLowerCase();

  // ✅ Case-insensitive match
  const matchedCountryKey = Object.keys(countryDishes).find(
    key => key.trim().toLowerCase() === cleanedCountry
  );

  if (!matchedCountryKey) {
    return res.status(404).json({
      error: 'Country not found',
      availableCountries: Object.keys(countryDishes), // 🧠 Helpful for debugging
    });
  }

  const allDishes = countryDishes[matchedCountryKey];
  const menu = {};
  const dishLimit = category === 'Home' ? 3 : category === 'Guest' ? 5 : 7;

  for (let i = 1; i <= days; i++) {
    const dayKey = `Day ${i}`;
    menu[dayKey] = {};

    meals.forEach((meal) => {
      const mealDishes = [...favorites];

      while (mealDishes.length < dishLimit) {
        const randomDish = allDishes[Math.floor(Math.random() * allDishes.length)];
        if (!mealDishes.includes(randomDish)) {
          mealDishes.push(randomDish);
        }
      }

      menu[dayKey][meal] = mealDishes;
    });
  }

  res.json(menu);
};
