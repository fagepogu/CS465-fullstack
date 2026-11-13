var fs = require('fs');
var roomData = JSON.parse(fs.readFileSync('./data/rooms.json', 'utf8'));

/* GET rooms view */
const rooms = (req, res) => {
res.render('rooms', { title: "Rooms", rooms: roomData });
};

module.exports = {
    rooms
}