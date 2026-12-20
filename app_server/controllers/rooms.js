
const fs = require('fs');
const path = require('path');

const rooms = JSON.parse(
  fs.readFileSync(path.join(__dirname, '../data/rooms.json'), 'utf8')
);

/* GET rooms page */
const roomsList = (req, res) => {
  res.render('rooms', {
    title: 'Meals - Travlr Getaways',
    rooms
  });
};

module.exports = {
  roomsList
};
