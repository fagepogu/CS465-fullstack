const TripInfo = require('./TripInfo');

class CruiseInfo extends TripInfo {
  constructor(data) {
    super(data);
    const { name, cabintype, price } = data;
    Object.assign(this, { name, cabintype, price });
  }
}

module.exports = CruiseInfo;
