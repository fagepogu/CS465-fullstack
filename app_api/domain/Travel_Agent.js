const Itinerary = require('./Itinerary');
const FlightBooking = require('./FlightBooking');
const HotelBooking = require('./HotelBooking');
const CruiseBooking = require('./CruiseBooking');

class Travel_Agent {
  constructor(traveller) {
    this.traveller = traveller;
    this.flightBooking = new FlightBooking();
    this.hotelBooking = new HotelBooking();
    this.cruiseBooking = new CruiseBooking();
  }

  BookPackage(itinerary) {
    return new Itinerary({
      flight: itinerary.flight && this.BookFlight(itinerary),
      hotel: itinerary.hotel && this.BookHotel(itinerary),
      cruise: itinerary.cruise && this.BookCruise(itinerary),
      totalmiles: itinerary.totalmiles,
      stopover: itinerary.stopover
    });
  }

  BookFlight(itinerary) {
    return this.flightBooking.getFlight(this.traveller, itinerary.flight);
  }

  BookHotel(itinerary) {
    return this.hotelBooking.getHotel(this.traveller, itinerary.hotel);
  }

  BookCruise(itinerary) {
    return this.cruiseBooking.getCruise(this.traveller, itinerary.cruise);
  }
}

module.exports = Travel_Agent;
