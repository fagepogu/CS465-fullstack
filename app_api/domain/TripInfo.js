class TripInfo {
  constructor({ starting_date, returning_date, origin, destination }) {
    Object.assign(this, { starting_date, returning_date, origin, destination });
  }
}

module.exports = TripInfo;
