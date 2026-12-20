const TravellerInfo = require('./TravellerInfo');
const FlightInfo = require('./FlightInfo');

class FlightBooking {
  getFlight(traveller, flight) {
    if (!(traveller instanceof TravellerInfo) || !(flight instanceof FlightInfo)) {
      throw new TypeError('Select a flight for this traveller.');
    }
    return flight;
  }
}

module.exports = FlightBooking;
