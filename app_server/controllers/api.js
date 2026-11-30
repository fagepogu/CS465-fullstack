const Trip = require('../models/travlr');

const trips = async (req, res) => {
    try {
        const results = await Trip.find({});
        res.json(results);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = {
    trips
};
