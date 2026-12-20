class MemberAccount {
  constructor({ membernumber, frequent_airline, memberstatus, memberclub }) {
    Object.assign(this, { membernumber, frequent_airline, memberstatus, memberclub });
  }
}

module.exports = MemberAccount;
