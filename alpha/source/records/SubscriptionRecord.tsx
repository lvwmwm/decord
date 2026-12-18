// Module ID: 2188
// Function ID: 2189
// Name: SubscriptionRecord
// Dependencies: [1411, 2189, 2190, 2191, 1071, 2193, 1393, 2194, 38, 1382, 2195, 2116, 2]

// Module 2188 (SubscriptionRecord)
import PremiumTypeUtils from "PremiumTypeUtils" /* 2116 */;
import PremiumSubscription from "PremiumSubscription" /* 2194 */;
import Record from "Record" /* 1411 */;
import SubscriptionActiveDiscountRecord from "SubscriptionActiveDiscountRecord" /* 2189 */;
import GooglePlayPriceChangeRecord from "GooglePlayPriceChangeRecord" /* 2190 */;
import InvoiceRecord from "InvoiceRecord" /* 2191 */;
import Constants from "Constants" /* 1071 */;
import BillingConstants from "BillingConstants" /* 2193 */;
import PremiumConstants from "PremiumConstants" /* 1393 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

let c10;
let c9;
let closure_12;
let closure_14;
let map1;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let unpackModuleId;
function createSubscriptionItemFromServer(id) {
  return { id: id.id, planId: id.plan_id, quantity: id.quantity };
}
({ PaymentGateways: metroRequire, SubscriptionStatusTypes: metroImportDefault, SubscriptionStatusTypesSets: metroImportAll, SubscriptionTypes: c9 } = Constants);
({ SubscriptionPauseReason: c10, SubscriptionPauseReasonSets: unpackModuleId } = BillingConstants);
({ PREMIUM_PLANS: closure_12, SubscriptionPlanInfo: map1, SubscriptionPlans: closure_14 } = PremiumConstants);
class SubscriptionRecord extends Record {
  constructor(type) {
    let activeDiscount;
    let interval;
    let intervalCount;
    let tmp8;
    let tmp9;
    const tmp6 = new SubscriptionRecord(tmp5, tmp4, tmp3, tmp2, tmp);
    ({ id: tmp6.id, type: tmp6.type, items: tmp6.items, createdAt: tmp6.createdAt, canceledAt: tmp6.canceledAt, currentPeriodStart: tmp6.currentPeriodStart, currentPeriodEnd: tmp6.currentPeriodEnd, status: tmp6.status, paymentSourceId: tmp6.paymentSourceId, paymentGateway: tmp6.paymentGateway, paymentGatewayPlanId: tmp6.paymentGatewayPlanId, paymentGatewaySubscriptionId: tmp6.paymentGatewaySubscriptionId, trialId: tmp6.trialId, trialEndsAt: tmp6.trialEndsAt, renewalMutations: tmp6.renewalMutations, currency: tmp6.currency, pauseEndsAt: tmp6.pauseEndsAt, pauseReason: tmp6.pauseReason, metadata: tmp6.metadata, activeDiscount } = type);
    if (activeDiscount == null) {
      activeDiscount = null;
    }
    tmp6.activeDiscount = activeDiscount;
    ({ latestInvoice: tmp6.latestInvoice, useStorekitResubscribe: tmp6.useStorekitResubscribe, price: tmp6.price, userId: tmp6.userId, streakStartedAt: tmp6.streakStartedAt, eligiblePaymentGateways: tmp6.eligiblePaymentGateways, priceChange: tmp6.priceChange, giftSubscription: tmp6.giftSubscription, pause: tmp6.pause } = type);
    const renewalMutations = tmp6.renewalMutations;
    let planId = type.items[0].planId;
    let planId2 = null;
    if (type.type === constants4.PREMIUM) {
      ({ interval, intervalCount } = map1[type.items[0].planId]);
      const obj = PremiumSubscription;
      const basePlanIdForSubscriptionItems = obj.getBasePlanIdForSubscriptionItems(type.items, interval, intervalCount);
      planId = basePlanIdForSubscriptionItems;
      tmp8 = null;
      tmp9 = basePlanIdForSubscriptionItems;
      const tmp11 = require;
      if (null != renewalMutations) {
        const tmp11Result = tmp11(2194);
        const basePlanIdForSubscriptionItems1 = tmp11Result.getBasePlanIdForSubscriptionItems(renewalMutations.items, interval, intervalCount);
        planId2 = basePlanIdForSubscriptionItems1;
        tmp8 = basePlanIdForSubscriptionItems1;
        tmp9 = basePlanIdForSubscriptionItems;
      }
    } else {
      tmp8 = null;
      tmp9 = planId;
      const tmp7 = null != renewalMutations && renewalMutations.items.length > 0;
      if (tmp7) {
        planId2 = renewalMutations.items[0].planId;
        tmp8 = planId2;
        tmp9 = planId;
      }
    }
    tmp6.planId = tmp9;
    const items = type.items;
    tmp6.additionalPlans = items.filter((planId) => planId.planId !== planId);
    const tmp15 = null != renewalMutations && null != tmp8;
    if (tmp15) {
      renewalMutations.planId = tmp8;
      const items1 = renewalMutations.items;
      renewalMutations.additionalPlans = items1.filter((planId) => planId.planId !== planId2);
    }
    return tmp6;
  }
  static createFromServer(id) {
    let date1;
    let date4;
    let date5;
    let date6;
    let date7;
    let fromServer;
    let fromServer1;
    let items;
    let items1;
    let obj4;
    let prop;
    let tmp18;
    let tmp8;
    const obj = { id: id.id, type: id.type, createdAt: new Date(id.created_at), canceledAt: date1, currentPeriodStart: new Date(id.current_period_start), currentPeriodEnd: new Date(id.current_period_end), status: null, paymentSourceId: null, paymentGateway: null, paymentGatewayPlanId: null, paymentGatewaySubscriptionId: null, trialId: null, trialEndsAt: date4, items: items.map(createSubscriptionItemFromServer), renewalMutations: tmp8, streakStartedAt: date5, currency: id.currency, pauseEndsAt: date6, pauseReason: null, metadata: null, activeDiscount: fromServer, useStorekitResubscribe: null, price: null, userId: null, eligiblePaymentGateways: prop, priceChange: fromServer1, giftSubscription: tmp18, pause: id.pause };
    date1 = null;
    new Date(id.created_at);
    const tmp = SubscriptionRecord;
    if (null != id.canceled_at) {
      const _Date = Date;
      const self = this;
      const self2 = this;
      date1 = new Date(id.canceled_at);
    }
    new Date(id.current_period_start);
    ({ status: obj.status, payment_source_id: obj.paymentSourceId, payment_gateway: obj.paymentGateway, payment_gateway_plan_id: obj.paymentGatewayPlanId, payment_gateway_subscription_id: obj.paymentGatewaySubscriptionId, trial_id: obj.trialId } = id);
    date4 = null;
    new Date(id.current_period_end);
    if (null != id.trial_ends_at) {
      const _Date2 = Date;
      const self3 = this;
      const self4 = this;
      date4 = new Date(id.trial_ends_at);
    }
    items = id.items;
    tmp8 = null;
    const tmp7 = createSubscriptionItemFromServer;
    if (null != id.renewal_mutations) {
      const obj2 = { items: items1.map(tmp7), paymentGatewayPlanId: id.renewal_mutations.payment_gateway_plan_id };
      items1 = id.renewal_mutations.items;
      tmp8 = obj2;
    }
    date5 = null;
    if (null != id.streak_started_at) {
      const _Date3 = Date;
      const self5 = this;
      const self6 = this;
      date5 = new Date(id.streak_started_at);
    }
    date6 = null;
    if (null != id.pause_ends_at) {
      const _Date4 = Date;
      const self7 = this;
      const self8 = this;
      date6 = new Date(id.pause_ends_at);
    }
    ({ pause_reason: obj.pauseReason, metadata: obj.metadata } = id);
    fromServer = null;
    if (null != id.active_discount) {
      fromServer = SubscriptionActiveDiscountRecord.createFromServer(id.active_discount);
    }
    ({ use_storekit_resubscribe: obj.useStorekitResubscribe, price: obj.price, user_id: obj.userId } = id);
    if (null != id.latest_invoice) {
      obj4 = { latestInvoice: InvoiceRecord.createInvoiceFromServer(id.latest_invoice) };
      const obj3 = { latestInvoice: InvoiceRecord.createInvoiceFromServer(id.latest_invoice) };
    } else {
      obj4 = {};
    }
    const merged = Object.assign(obj4);
    prop = id.eligible_payment_gateways;
    if (prop == null) {
      prop = null;
    }
    fromServer1 = null;
    if (null != id.price_change) {
      fromServer1 = GooglePlayPriceChangeRecord.createFromServer(id.price_change);
    }
    const gift_subscription = id.gift_subscription;
    tmp18 = gift_subscription;
    if (null != gift_subscription) {
      const obj9 = { id: null, status: null, recipientUserId: null, acceptanceExpiresAt: date7, initialGiftCode: null, initialEntitlementId: null };
      ({ id: obj5.id, status: obj5.status, recipient_user_id: obj5.recipientUserId } = gift_subscription);
      const _Date5 = Date;
      const self9 = this;
      const self10 = this;
      ({ initial_gift_code: obj5.initialGiftCode, initial_entitlement_id: obj5.initialEntitlementId } = gift_subscription);
      tmp18 = obj9;
      date7 = new Date(gift_subscription.acceptance_expires_at);
    }
    return new tmp(obj);
  }
  getCurrentSubscriptionPlanIdForGroup(items) {
    items = this.items;
    const found = items.find((planId) => items.includes(planId.planId));
    let planId;
    if (found != null) {
      planId = found.planId;
    }
    return planId;
  }
  hasPremiumAtLeast(TIER_2) {
    let closure_0 = TIER_2;
    let someResult = this.isPremium;
    if (someResult) {
      const items = this.items;
      someResult = items.some((item) => {
        const tmp = map1[item.planId];
        const obj = PremiumTypeUtils;
        return obj.isPremiumAtLeast(tmp.premiumType, TIER_2);
      });
    }
    return someResult;
  }
}
const prototype = SubscriptionRecord.prototype;
Object.defineProperty(prototype, "isPremium", {
  get: function isPremium() {
    return this.type === constants4.PREMIUM;
  },
  set: undefined
});
Object.defineProperty(prototype, "isACOM", {
  get: function isACOM() {
    return this.paymentGateway === metroRequire.APPLE_ADVANCED_COMMERCE;
  },
  set: undefined
});
Object.defineProperty(prototype, "planIdForCurrencies", {
  get: function planIdForCurrencies() {
    let planId;
    const self = this;
    if (this.isPremium) {
      let tmp5 = null != self.planIdFromItems;
      const tmp3 = require("module_38");
      if (tmp5) {
        tmp5 = "" !== self.planIdFromItems;
      }
      tmp3(tmp5, "Premium subscription has no planId for currencies");
      planId = self.planIdFromItems;
    } else {
      planId = self.planId;
    }
    return planId;
  },
  set: undefined
});
Object.defineProperty(prototype, "planIdFromItems", {
  get: function planIdFromItems() {
    return this.getCurrentSubscriptionPlanIdForGroup(Object.values(gesture));
  },
  set: undefined
});
Object.defineProperty(prototype, "premiumPlanIdFromItems", {
  get: function premiumPlanIdFromItems() {
    const items = [...closure_1_12];
    return this.getCurrentSubscriptionPlanIdForGroup(items);
  },
  set: undefined
});
Object.defineProperty(prototype, "isPurchasedViaDesktop", {
  get: function isPurchasedViaDesktop() {
    return null == this.paymentGateway;
  },
  set: undefined
});
Object.defineProperty(prototype, "isPurchasedViaAppleGeneric", {
  get: function isPurchasedViaAppleGeneric() {
    return this.paymentGateway === metroRequire.APPLE_PARTNER || this.isACOM;
  },
  set: undefined
});
Object.defineProperty(prototype, "isPurchasedViaApple", {
  get: function isPurchasedViaApple() {
    return this.paymentGateway === metroRequire.APPLE || this.isACOM;
  },
  set: undefined
});
Object.defineProperty(prototype, "isPurchasedViaGoogle", {
  get: function isPurchasedViaGoogle() {
    return this.paymentGateway === metroRequire.GOOGLE;
  },
  set: undefined
});
Object.defineProperty(prototype, "isPurchasedExternally", {
  get: function isPurchasedExternally() {
    return this.isPurchasedViaApple || this.isPurchasedViaGoogle;
  },
  set: undefined
});
Object.defineProperty(prototype, "isOnPlatformMatchingExternalPaymentGateway", {
  get: function isOnPlatformMatchingExternalPaymentGateway() {
    let isPurchasedViaApple = this.isPurchasedViaApple;
    if (isPurchasedViaApple) {
      const obj = require("PlatformUtils");
      isPurchasedViaApple = obj.isIOS();
    }
    if (!isPurchasedViaApple) {
      let isPurchasedViaGoogle = this.isPurchasedViaGoogle;
      if (isPurchasedViaGoogle) {
        const obj2 = require("BillingPlatformUtils");
        isPurchasedViaGoogle = obj2.isGooglePlayBillingSupported();
      }
      isPurchasedViaApple = isPurchasedViaGoogle;
    }
    return isPurchasedViaApple;
  },
  set: undefined
});
Object.defineProperty(prototype, "hasExternalPlanChange", {
  get: function hasExternalPlanChange() {
    const self = this;
    const isPurchasedExternally = this.isPurchasedExternally && null != self.renewalMutations && self.paymentGatewayPlanId !== self.renewalMutations.paymentGatewayPlanId;
    return isPurchasedExternally;
  },
  set: undefined
});
Object.defineProperty(prototype, "hasPremiumNitroMonthly", {
  get: function hasPremiumNitroMonthly() {
    let PREMIUM_MONTH_TIER_2;
    const items = this.items;
    return null != items.find((planId) => planId.planId === PREMIUM_MONTH_TIER_2.PREMIUM_MONTH_TIER_2);
  },
  set: undefined
});
Object.defineProperty(prototype, "isBoostOnly", {
  get: function isBoostOnly() {
    let items = this.items;
    return items.every((planId) => {
      const items = [, ];
      ({ PREMIUM_MONTH_GUILD: arr[0], PREMIUM_YEAR_GUILD: arr[1] } = closure_1_14);
      return items.includes(planId.planId);
    });
  },
  set: undefined
});
Object.defineProperty(prototype, "isPausedOrPausePending", {
  get: function isPausedOrPausePending() {
    const ALL_PAUSE = metroImportAll.ALL_PAUSE;
    return ALL_PAUSE.has(this.status);
  },
  set: undefined
});
Object.defineProperty(prototype, "isPaused", {
  get: function isPaused() {
    return this.status === metroImportDefault.PAUSED;
  },
  set: undefined
});
Object.defineProperty(prototype, "isPausedForFractionalPremium", {
  get: function isPausedForFractionalPremium() {
    return this.status === metroImportDefault.PAUSED && this.pauseReason === constants5.FRACTIONAL_PREMIUM;
  },
  set: undefined
});
Object.defineProperty(prototype, "isPausedAllowsUpdatesButNotResume", {
  get: function isPausedAllowsUpdatesButNotResume() {
    let hasItem = this.status === metroImportDefault.PAUSED;
    if (hasItem) {
      const CAN_MAKE_SUBSCRIPTION_UPDATES = unpackModuleId.CAN_MAKE_SUBSCRIPTION_UPDATES;
      hasItem = CAN_MAKE_SUBSCRIPTION_UPDATES.has(tmp.pauseReason);
    }
    return hasItem;
  },
  set: undefined
});
Object.defineProperty(prototype, "isPausedAllowsResumeButNotUpdates", {
  get: function isPausedAllowsResumeButNotUpdates() {
    const self = this;
    let tmp = this.status === metroImportDefault.PAUSED;
    if (tmp) {
      let tmp3 = null === self.pauseReason;
      if (!tmp3) {
        const CAN_MAKE_SUBSCRIPTION_UPDATES = unpackModuleId.CAN_MAKE_SUBSCRIPTION_UPDATES;
        tmp3 = !CAN_MAKE_SUBSCRIPTION_UPDATES.has(self.pauseReason);
      }
      tmp = tmp3;
    }
    return tmp;
  },
  set: undefined
});
Object.defineProperty(prototype, "isEnded", {
  get: function isEnded() {
    return this.status === metroImportDefault.ENDED;
  },
  set: undefined
});
Object.defineProperty(prototype, "endedAt", {
  get: function endedAt() {
    const self = this;
    let tmp = null;
    if (this.status === metroImportDefault.ENDED) {
      let currentPeriodEnd;
      const metadata = self.metadata;
      let ended_at;
      if (metadata != null) {
        ended_at = metadata.ended_at;
      }
      if (null != ended_at) {
        const _Date = Date;
        const self2 = this;
        const self3 = this;
        currentPeriodEnd = new Date(self.metadata.ended_at);
      } else {
        currentPeriodEnd = self.currentPeriodEnd;
      }
      tmp = currentPeriodEnd;
    }
    return tmp;
  },
  set: undefined
});
Object.defineProperty(prototype, "isActive", {
  get: function isActive() {
    return this.status === metroImportDefault.ACTIVE;
  },
  set: undefined
});
Object.defineProperty(prototype, "statusAllowsPerks", {
  get: function statusAllowsPerks() {
    const ALLOW_PERKS = metroImportAll.ALLOW_PERKS;
    return ALLOW_PERKS.has(this.status);
  },
  set: undefined
});
Object.defineProperty(prototype, "hasActiveTrial", {
  get: function hasActiveTrial() {
    const self = this;
    let tmp = null != this.trialId && null != self.trialEndsAt;
    if (tmp) {
      const _Date = Date;
      const self2 = this;
      const self3 = this;
      tmp = new Date() < self.trialEndsAt;
      const date = new Date();
    }
    return tmp;
  },
  set: undefined
});
Object.defineProperty(prototype, "hasActiveDiscount", {
  get: function hasActiveDiscount() {
    const self = this;
    if (null == this.metadata) {
      return false;
    } else {
      const active_discount_expires_at = self.metadata.active_discount_expires_at;
      let tmp = null != self.metadata.active_discount_id && null != active_discount_expires_at;
      if (tmp) {
        const _Date = Date;
        const self2 = this;
        const self3 = this;
        const _Date2 = Date;
        const self4 = this;
        const self5 = this;
        const date = new Date();
        tmp = date <= new Date(active_discount_expires_at);
        const date1 = new Date(active_discount_expires_at);
      }
      return tmp;
    }
  },
  set: undefined
});
Object.defineProperty(prototype, "premiumSince", {
  get: function premiumSince() {
    let createdAt = this.streakStartedAt;
    if (createdAt == null) {
      createdAt = this.createdAt;
    }
    return createdAt;
  },
  set: undefined
});
Object.defineProperty(prototype, "hasAnyPremiumNitro", {
  get: function hasAnyPremiumNitro() {
    const items = this.items;
    return items.some((planId) => set.has(planId.planId));
  },
  set: undefined
});
Object.defineProperty(prototype, "hasAnyPremiumGroup", {
  get: function hasAnyPremiumGroup() {
    const items = this.items;
    return items.some((planId) => planId.planId === constants.PREMIUM_GROUP_MONTH);
  },
  set: undefined
});
const result = size.fileFinishedImporting("records/SubscriptionRecord.tsx");

export default SubscriptionRecord;
export { SubscriptionRecord };
