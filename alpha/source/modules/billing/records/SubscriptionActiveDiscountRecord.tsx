// Module ID: 2187
// Function ID: 2188
// Name: SubscriptionActiveDiscountRecord
// Dependencies: [1409, 1391, 2]

// Module 2187 (SubscriptionActiveDiscountRecord)
import PremiumConstants from "PremiumConstants" /* 1391 */;
import Record from "Record" /* 1409 */;
import size from "module_2" /* 2 */;

const React = PremiumConstants.DiscountUserUsageLimitIntervalTypes;
class SubscriptionActiveDiscountRecord extends Record {
  constructor(userUsageLimit) {
    let expiresAt;
    const tmp = new SubscriptionActiveDiscountRecord(new.target, this, userUsageLimit);
    ({ id: tmp.id, amount: tmp.amount, expiresAt } = userUsageLimit);
    if (expiresAt == null) {
      expiresAt = null;
    }
    tmp.expiresAt = expiresAt;
    userUsageLimit = userUsageLimit.userUsageLimit;
    if (userUsageLimit == null) {
      userUsageLimit = null;
    }
    tmp.userUsageLimit = userUsageLimit;
    let prop = userUsageLimit.userUsageLimitInterval;
    if (prop == null) {
      prop = null;
    }
    tmp.userUsageLimitInterval = prop;
    return tmp;
  }
  static createFromServer(expires_at) {
    let _Date;
    let amount;
    let id;
    let user_usage_limit;
    let user_usage_limit_interval;
    ({ id, amount } = expires_at);
    let date = null;
    if (null != expires_at.expires_at) {
      const self = this;
      const self2 = this;
      _Date = Date;
      date = new Date(expires_at.expires_at);
    }
    ({ user_usage_limit, user_usage_limit_interval } = expires_at);
    if (typeof SubscriptionActiveDiscountRecord === "function") {
      const self3 = this;
      const self4 = this;
      const tmp6 = new SubscriptionActiveDiscountRecord(tmp4, _Date, SubscriptionActiveDiscountRecord, this, id, amount, date, user_usage_limit);
      tmp6.id = id;
      tmp6.amount = amount;
      if (date == null) {
        date = null;
      }
      tmp6.expiresAt = date;
      if (user_usage_limit == null) {
        user_usage_limit = null;
      }
      tmp6.userUsageLimit = user_usage_limit;
      if (user_usage_limit_interval == null) {
        user_usage_limit_interval = null;
      }
      tmp6.userUsageLimitInterval = user_usage_limit_interval;
      return tmp6;
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  }
  getDurationMonths() {
    const self = this;
    let tmp = null;
    if (null != this.userUsageLimit) {
      tmp = null;
      if (self.userUsageLimit > 0) {
        let userUsageLimit;
        if (self.userUsageLimitInterval === constants.MONTH) {
          userUsageLimit = self.userUsageLimit;
        } else {
          userUsageLimit = null;
          if (self.userUsageLimitInterval === tmp2.YEAR) {
            userUsageLimit = 12 * self.userUsageLimit;
          }
        }
        tmp = userUsageLimit;
      }
    }
    return tmp;
  }
  getMarketingInfo() {
    const self = this;
    const durationMonths = this.getDurationMonths();
    let tmp2 = null;
    if (null != durationMonths) {
      tmp2 = { percentage: self.amount, duration: durationMonths, discountId: self.id };
      const obj = { percentage: self.amount, duration: durationMonths, discountId: self.id };
    }
    return tmp2;
  }
}
const prototype = SubscriptionActiveDiscountRecord.prototype;
const result = size.fileFinishedImporting("modules/billing/records/SubscriptionActiveDiscountRecord.tsx");

export default SubscriptionActiveDiscountRecord;
