const TravellerInfo = require('./TravellerInfo');
const HotelInfo = require('./HotelInfo');

class HotelBooking {
  getHotel(traveller, hotel) {
    if (!(traveller instanceof TravellerInfo) || !(hotel instanceof HotelInfo)) {
      throw new TypeError('Select a hotel for this traveller.');
    }
    return hotel;
  }
}

module.exports = HotelBooking;
