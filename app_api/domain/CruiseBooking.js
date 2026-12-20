const TravellerInfo = require('./TravellerInfo');
const CruiseInfo = require('./CruiseInfo');

class CruiseBooking {
  getCruise(traveller, cruise) {
    if (!(traveller instanceof TravellerInfo) || !(cruise instanceof CruiseInfo)) {
      throw new TypeError('Select a cruise for this traveller.');
    }
    return cruise;
  }
}

module.exports = CruiseBooking;
