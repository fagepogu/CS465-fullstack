const TripInfo = require('./TripInfo');

class FlightInfo extends TripInfo {
  constructor(data) {
    super(data);
    const { name, seatclass, price } = data;
    Object.assign(this, { name, seatclass, price });
  }
}

module.exports = FlightInfo;
