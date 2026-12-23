// Module ID: 6225
// Function ID: 6226
// Name: UserTrialOfferRecord
// Dependencies: [1412, 6226, 1394, 6227, 2]

// Module 6225 (UserTrialOfferRecord)
import PremiumConstants from "PremiumConstants" /* 1394 */;
import OfferDateUtils from "OfferDateUtils" /* 6227 */;
import Record from "Record" /* 1412 */;
import SubscriptionTrialRecord from "SubscriptionTrialRecord" /* 6226 */;
import size from "module_2" /* 2 */;

let closure_3 = PremiumConstants.PREMIUM_TIER_2_REFERRAL_TRIAL_ID;
class UserTrialOfferRecord extends Record {
  constructor(referrer) {
    let expiresAt;
    let referrerId;
    const tmp = new UserTrialOfferRecord(new.target, this, referrer, UserTrialOfferRecord);
    ({ id: tmp.id, userId: tmp.userId, trialId: tmp.trialId, expiresAt } = referrer);
    if (expiresAt == null) {
      expiresAt = null;
    }
    tmp.expiresAt = expiresAt;
    ({ acknowledgedAt: tmp.acknowledgedAt, offerExpiresAt: tmp.offerExpiresAt, referrerId } = referrer);
    if (referrerId == null) {
      referrerId = null;
    }
    tmp.referrerId = referrerId;
    referrer = referrer.referrer;
    if (referrer == null) {
      referrer = null;
    }
    tmp.referrer = referrer;
    let subscriptionTrial = referrer.subscriptionTrial;
    if (subscriptionTrial == null) {
      subscriptionTrial = null;
    }
    tmp.subscriptionTrial = subscriptionTrial;
    let redeemedAt = referrer.redeemedAt;
    if (redeemedAt == null) {
      redeemedAt = null;
    }
    tmp.redeemedAt = redeemedAt;
    let flag = referrer.isGeneric;
    if (flag == null) {
      flag = false;
    }
    tmp.isGeneric = flag;
    let prop = referrer.paymentGatewayOfferNames;
    if (prop == null) {
      prop = {};
    }
    tmp.paymentGatewayOfferNames = prop;
    return tmp;
  }
  static createFromServer(id) {
    let date;
    let date1;
    let flag;
    let fromServer;
    let obj2;
    let obj3;
    let prop;
    let referrer;
    let referrer_id;
    const obj = { id: id.id, userId: id.user_id, trialId: id.trial_id, expiresAt: date, acknowledgedAt: obj2.parseOptionalOfferDate(id.acknowledged_at), offerExpiresAt: obj3.parseOptionalOfferDate(id.offer_expires_at), referrerId: referrer_id, referrer, subscriptionTrial: fromServer, redeemedAt: date1, isGeneric: flag, paymentGatewayOfferNames: prop };
    date = null;
    const tmp = UserTrialOfferRecord;
    if (null != id.expires_at) {
      const _Date = Date;
      const self = this;
      const self2 = this;
      date = new Date(id.expires_at);
    }
    obj2 = OfferDateUtils;
    referrer_id = id.referrer_id;
    obj3 = OfferDateUtils;
    if (referrer_id == null) {
      referrer_id = null;
    }
    referrer = id.referrer;
    if (referrer == null) {
      referrer = null;
    }
    fromServer = null;
    if (null != id.subscription_trial) {
      fromServer = SubscriptionTrialRecord.createFromServer(id.subscription_trial);
    }
    date1 = null;
    if (null != id.redeemed_at) {
      const _Date2 = Date;
      const self3 = this;
      const self4 = this;
      date1 = new Date(id.redeemed_at);
    }
    flag = id.is_generic;
    if (flag == null) {
      flag = false;
    }
    prop = id.payment_gateway_offer_names;
    if (prop == null) {
      prop = {};
    }
    return new tmp(obj);
  }
}
const prototype = UserTrialOfferRecord.prototype;
Object.defineProperty(prototype, "hasExpired", {
  get: function hasExpired() {
    let tmp2 = null != this.expiresAt;
    if (tmp2) {
      const _Date = Date;
      const expiresAt = tmp.expiresAt;
      const timestamp = Date.now();
      tmp2 = timestamp > expiresAt.getTime();
    }
    return tmp2;
  },
  set: undefined
});
Object.defineProperty(prototype, "isRedeemed", {
  get: function isRedeemed() {
    return null != this.redeemedAt;
  },
  set: undefined
});
Object.defineProperty(prototype, "hasAcknowledged", {
  get: function hasAcknowledged() {
    return null != this.expiresAt;
  },
  set: undefined
});
Object.defineProperty(prototype, "isReferralTrial", {
  get: function isReferralTrial() {
    return this.trialId === closure_3 || null != this.referrerId;
  },
  set: undefined
});
const result = size.fileFinishedImporting("modules/user_offers/records/UserTrialOfferRecord.tsx");

export default UserTrialOfferRecord;
