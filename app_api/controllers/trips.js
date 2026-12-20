const Trip = require('../models/travlr');

const tripFields = ({ code, name, length, start, resort, perPerson, image, description, category }) => ({
  code, name, length, start, resort, perPerson, image, description, category
});

async function tripsList(req, res) {
  return res.json(await Trip.find().lean());
}

async function tripsFindByCode(req, res) {
  const result = await Trip.find({ code: req.params.tripCode }).limit(1).lean();
  if (!result.length) return res.status(404).json({ message: 'Trip not found.' });
  return res.json(result);
}

async function tripsAddTrip(req, res) {
  return res.status(201).json(await Trip.create(tripFields(req.body)));
}

async function tripsUpdateTrip(req, res) {
  const fields = tripFields(req.body);
  const updated = await Trip.findOneAndUpdate({ code: req.params.tripCode }, fields, {
    runValidators: true, returnDocument: 'after'
  });
  if (!updated) return res.status(404).json({ message: 'Trip not found.' });
  return res.json(updated);
}

async function tripsRemoveTrip(req, res) {
  const trip = await Trip.findOneAndDelete({ code: req.params.tripCode });
  if (!trip) return res.status(404).json({ message: 'Trip not found.' });
  return res.status(204).end();
}

module.exports = { tripsList, tripsFindByCode, tripsAddTrip, tripsUpdateTrip, tripsRemoveTrip };
