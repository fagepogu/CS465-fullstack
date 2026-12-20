class Itinerary {
  constructor({ flight, hotel, cruise, totalmiles = 0, stopover = '' }) {
    Object.assign(this, { flight, hotel, cruise, totalmiles, stopover });
    const cents = [flight, hotel, cruise].reduce(
      (total, option) => total + Math.round((option?.price ?? 0) * 100), 0
    );
    this.totalprice = cents / 100;
  }
}

module.exports = Itinerary;
