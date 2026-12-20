
const fs = require('fs');
const path = require('path');

const meals = JSON.parse(
  fs.readFileSync(path.join(__dirname, '../data/meals.json'), 'utf8')
);

/* GET meals page */
const mealsList = (req, res) => {
  res.render('meals', {
    title: 'Meals - Travlr Getaways',
    meals
  });
};

module.exports = {
  mealsList
};
