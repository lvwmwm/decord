// Module ID: 8809
// Function ID: 8810
// Name: UserDiscountOfferRecord
// Dependencies: [1412, 6222, 6227, 2]

// Module 8809 (UserDiscountOfferRecord)
import OfferDateUtils from "OfferDateUtils" /* 6227 */;
import Record from "Record" /* 1412 */;
import DiscountRecord from "DiscountRecord" /* 6222 */;
import size from "module_2" /* 2 */;

class UserDiscountOfferRecord extends Record {
  constructor(deletedAt) {
    let appliedAt;
    let isGeneric;
    const tmp = new UserDiscountOfferRecord(new.target, this, deletedAt, UserDiscountOfferRecord);
    ({ id: tmp.id, discountId: tmp.discountId, discount: tmp.discount, userId: tmp.userId, appliedAt } = deletedAt);
    if (appliedAt == null) {
      appliedAt = null;
    }
    tmp.appliedAt = appliedAt;
    deletedAt = deletedAt.deletedAt;
    if (deletedAt == null) {
      deletedAt = null;
    }
    tmp.deletedAt = deletedAt;
    let expiresAt = deletedAt.expiresAt;
    if (expiresAt == null) {
      expiresAt = null;
    }
    tmp.expiresAt = expiresAt;
    ({ acknowledgedAt: tmp.acknowledgedAt, offerExpiresAt: tmp.offerExpiresAt, isGeneric } = deletedAt);
    if (isGeneric == null) {
      isGeneric = false;
    }
    tmp.isGeneric = isGeneric;
    let prop = deletedAt.paymentGatewayOfferNames;
    if (prop == null) {
      prop = {};
    }
    tmp.paymentGatewayOfferNames = prop;
    return tmp;
  }
  static createFromServer(discount) {
    let discount_id;
    let id;
    ({ id, discount_id } = discount);
    const fromServer = DiscountRecord.createFromServer(discount.discount);
    const user_id = discount.user_id;
    let date = null;
    if (null != discount.applied_at) {
      const _Date = Date;
      const self = this;
      const self2 = this;
      date = new Date(discount.applied_at);
    }
    let date1 = null;
    if (null != discount.deleted_at) {
      const _Date2 = Date;
      const self3 = this;
      const self4 = this;
      date1 = new Date(discount.deleted_at);
    }
    let date2 = null;
    if (null != discount.expires_at) {
      const _Date3 = Date;
      const self5 = this;
      const self6 = this;
      date2 = new Date(discount.expires_at);
    }
    const obj = OfferDateUtils;
    const result = obj.parseOptionalOfferDate(discount.acknowledged_at);
    const obj2 = OfferDateUtils;
    const result1 = obj2.parseOptionalOfferDate(discount.offer_expires_at);
    let flag = discount.is_generic;
    if (flag == null) {
      flag = false;
    }
    let prop = discount.payment_gateway_offer_names;
    if (prop == null) {
      prop = {};
    }
    if (typeof UserDiscountOfferRecord === "function") {
      const self7 = this;
      const self8 = this;
      const tmp13 = new UserDiscountOfferRecord(tmp5, obj, UserDiscountOfferRecord, this, id, discount_id, fromServer, user_id, date, date1, date2, result, result1, flag);
      tmp13.id = id;
      tmp13.discountId = discount_id;
      tmp13.discount = fromServer;
      tmp13.userId = user_id;
      if (date == null) {
        date = null;
      }
      tmp13.appliedAt = date;
      if (date1 == null) {
        date1 = null;
      }
      tmp13.deletedAt = date1;
      if (date2 == null) {
        date2 = null;
      }
      tmp13.expiresAt = date2;
      tmp13.acknowledgedAt = result;
      tmp13.offerExpiresAt = result1;
      if (flag == null) {
        flag = false;
      }
      tmp13.isGeneric = flag;
      if (prop == null) {
        prop = {};
      }
      tmp13.paymentGatewayOfferNames = prop;
      return tmp13;
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  }
  hasExpired() {
    let tmp2 = null != this.expiresAt;
    if (tmp2) {
      const _Date = Date;
      const expiresAt = tmp.expiresAt;
      const timestamp = Date.now();
      tmp2 = timestamp > expiresAt.getTime();
    }
    return tmp2;
  }
  isApplied() {
    return null != this.appliedAt;
  }
  isDeleted() {
    return null != this.deletedAt;
  }
  hasAcknowledged() {
    return null != this.expiresAt;
  }
}
const prototype = UserDiscountOfferRecord.prototype;
let result = size.fileFinishedImporting("modules/user_offers/records/UserDiscountOfferRecord.tsx");

export default UserDiscountOfferRecord;
