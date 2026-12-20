const mongoose = require('mongoose');

const schema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, required: true, unique: true },
  membernumber: { type: Number, required: true, unique: true },
  frequent_airline: { type: String, required: true },
  memberstatus: { type: Number, default: 1 },
  memberclub: { type: String, default: 'Travlr Getaways' },
  companionnum: { type: Number, default: 0 }
});

module.exports = mongoose.model('Membership', schema);
