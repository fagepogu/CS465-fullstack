const MemberAccount = require('./MemberAccount');

class TravellerInfo extends MemberAccount {
  constructor(data) {
    super(data);
    this.companionnum = data.companionnum;
  }
}

module.exports = TravellerInfo;
