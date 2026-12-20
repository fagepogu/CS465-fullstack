const mongoose = require('mongoose');

const tripInfo = {
  starting_date: Number,
  returning_date: Number,
  origin: String,
  destination: String,
  name: String,
  price: Number
};

const bookingSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, required: true, index: true },
  tripCode: { type: String, required: true },
  membernumber: { type: Number, required: true },
  frequent_airline: { type: String, required: true },
  companionnum: { type: Number, required: true },
  flight: new mongoose.Schema({ ...tripInfo, seatclass: String }, { _id: false }),
  hotel: new mongoose.Schema({
    ...tripInfo, star: Number, location: String, roomsrequested: Number
  }, { _id: false }),
  cruise: new mongoose.Schema({ ...tripInfo, cabintype: String }, { _id: false }),
  totalprice: { type: Number, required: true },
  totalmiles: { type: Number, required: true },
  stopover: String,
  pointscredited: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);
