const { randomInt } = require('node:crypto');
const Trip = require('../models/travlr');
const Booking = require('../models/booking');
const Membership = require('../models/membership');
const FlightInfo = require('../domain/FlightInfo');
const HotelInfo = require('../domain/HotelInfo');
const CruiseInfo = require('../domain/CruiseInfo');
const Itinerary = require('../domain/Itinerary');
const TravellerInfo = require('../domain/TravellerInfo');
const Travel_Agent = require('../domain/Travel_Agent');
const Membership_Admin = require('../domain/Membership_Admin');
const catalog = require('../../data/travel-options.json');

async function findOptions(tripCode) {
  const trip = await Trip.findOne({ code: tripCode }).lean();
  if (!trip) return null;
  const data = Object.hasOwn(catalog, tripCode) ? catalog[tripCode] : {};
  const nights = Number(/^\s*(\d+)\s+night/i.exec(trip.length)?.[1] ?? 0);
  const tripInfo = {
    starting_date: trip.start.getTime(),
    returning_date: trip.start.getTime() + nights * 86400000,
    origin: data.origin ?? '',
    destination: trip.name
  };
  const price = Number(String(trip.perPerson).replace(/[$,]/g, ''));
  const hotel = Number.isFinite(price) && price >= 0 ? new HotelInfo({
    ...tripInfo,
    name: trip.resort,
    star: Number(/(\d)\s*-?\s*stars?/i.exec(trip.resort)?.[1] ?? 0),
    location: trip.name,
    roomsrequested: 1,
    price
  }) : undefined;
  return {
    flight: data.flight && new FlightInfo({ ...tripInfo, ...data.flight }),
    hotel,
    cruise: data.cruise && new CruiseInfo({ ...tripInfo, ...data.cruise }),
    totalmiles: data.totalmiles ?? 0,
    stopover: data.stopover ?? ''
  };
}

async function options(req, res) {
  const result = await findOptions(req.params.tripCode);
  if (!result) return res.status(404).json({ message: 'Trip not found.' });
  return res.json(result);
}

async function list(req, res) {
  const owner = req.auth._id;
  const [bookings, membership] = await Promise.all([
    Booking.find({ owner }).sort({ createdAt: -1 }).lean(),
    Membership.findOne({ owner }).lean()
  ]);
  const points = membership
    ? await new Membership_Admin(membership, Booking)
      .getpoints(membership.membernumber, membership.frequent_airline)
    : 0;
  return res.json({ bookings, membership, points });
}

async function book(req, res) {
  const { tripCode, selections, frequent_airline } = req.body;
  const companionnum = Number(req.body.companionnum ?? 0);
  if (typeof tripCode !== 'string' || !Array.isArray(selections) || !selections.length ||
      !Number.isSafeInteger(companionnum) || companionnum < 0 || companionnum > 20) {
    return res.status(400).json({ message: 'Choose a trip, options, and a valid companion count.' });
  }
  const available = await findOptions(tripCode);
  if (!available) return res.status(404).json({ message: 'Trip not found.' });
  const kinds = ['flight', 'hotel', 'cruise'];
  if (selections.some(kind => !kinds.includes(kind) || !available[kind])) {
    return res.status(400).json({ message: 'One or more options are unavailable.' });
  }
  const owner = req.auth._id;
  let membership = await Membership.findOne({ owner });
  if (!membership) {
    if (typeof frequent_airline !== 'string' || !frequent_airline.trim() ||
        frequent_airline.trim().length > 80) {
      return res.status(400).json({ message: 'Enter a frequent airline for your membership.' });
    }
    try {
      membership = await Membership.findOneAndUpdate({ owner }, {
        $setOnInsert: { membernumber: randomInt(100000000, 999999999999),
          frequent_airline: frequent_airline.trim(), companionnum }
      }, { upsert: true, returnDocument: 'after', runValidators: true });
    } catch (error) {
      if (error.code !== 11000) throw error;
      membership = await Membership.findOne({ owner });
      if (!membership) throw error;
    }
  }
  const traveller = new TravellerInfo({ ...membership.toObject(), companionnum });
  const admin = new Membership_Admin(membership, Booking);
  if (!admin.validate(traveller.membernumber, traveller.frequent_airline)) {
    return res.status(403).json({ message: 'Membership is inactive.' });
  }
  const itinerary = new Itinerary({
    ...Object.fromEntries(selections.map(kind => [kind, available[kind]])),
    totalmiles: selections.includes('flight') ? available.totalmiles : 0,
    stopover: selections.includes('flight') ? available.stopover : ''
  });
  const agent = new Travel_Agent(traveller);
  const reservation = new Booking({
    ...agent.BookPackage(itinerary), owner, tripCode, companionnum,
    membernumber: traveller.membernumber, frequent_airline: traveller.frequent_airline
  });
  admin.creditpoints(reservation);
  return res.status(201).json(await reservation.save());
}

module.exports = { options, list, book };
