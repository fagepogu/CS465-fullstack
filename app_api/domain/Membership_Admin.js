class Membership_Admin {
  constructor(membership, Booking) {
    this.membership = membership;
    this.Booking = Booking;
  }

  creditpoints(itinerary) {
    if (!this.validate(itinerary.membernumber, itinerary.frequent_airline) ||
        itinerary.pointscredited || !Number.isSafeInteger(itinerary.totalmiles) ||
        itinerary.totalmiles < 0) {
      return false;
    }
    itinerary.pointscredited = true;
    return true;
  }

  async getpoints(membernum, frequent_airline) {
    if (!this.validate(membernum, frequent_airline)) return 0;
    const result = await this.Booking.aggregate([
      { $match: { membernumber: membernum, frequent_airline, pointscredited: true } },
      { $group: { _id: null, points: { $sum: '$totalmiles' } } }
    ]);
    return result[0]?.points ?? 0;
  }

  validate(membernum, frequent_airline) {
    return this.membership.memberstatus === 1 &&
      this.membership.membernumber === membernum &&
      this.membership.frequent_airline === frequent_airline;
  }
}

module.exports = Membership_Admin;
