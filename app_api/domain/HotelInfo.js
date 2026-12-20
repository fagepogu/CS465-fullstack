const TripInfo = require('./TripInfo');

class HotelInfo extends TripInfo {
  constructor(data) {
    super(data);
    const { name, star, location, roomsrequested, price } = data;
    Object.assign(this, { name, star, location, roomsrequested, price });
  }
}

module.exports = HotelInfo;
