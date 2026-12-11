// Module ID: 20466
// Function ID: 20467
// Name: PromotionsManager
// Dependencies: [2196, 2185, 9629, 1082, 7619, 9692, 2179, 2]

// Module 20466 (PromotionsManager)
import Constants from "Constants" /* 1082 */;
import EntitlementTypes from "EntitlementTypes" /* 2179 */;
import PromotionsActionCreators from "PromotionsActionCreators" /* 9692 */;
import LocaleStore from "LocaleStore" /* 2196 */;
import SubscriptionStore from "SubscriptionStore" /* 2185 */;
import PromotionsStore from "PromotionsStore" /* 9629 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7619 */;
import size from "module_2" /* 2 */;

let map;

const SubscriptionTypes = Constants.SubscriptionTypes;
class PromotionsManager extends AutomaticLifecycleManager {
  constructor() {
    let onMobilePurchaseSuccess;
    let onMobilePurchaseSuccess2;
    let onOfferUpdated;
    let onOfferUpdated2;
    let onOfferUpdated3;
    let onPostConnectionOpen;
    let onPostConnectionOpen2;
    let onUserOfferResponse;
    let onUserOfferResponse2;
    let onVCRedeemed;
    const applyArgumentsResult = HermesBuiltin.applyArguments(this, new.target);
    const obj = { POST_CONNECTION_OPEN: onPostConnectionOpen.bind(applyArgumentsResult), EXPERIMENTS_FETCH_SUCCESS: onPostConnectionOpen2.bind(applyArgumentsResult), IAP_PURCHASE_PRODUCT_SUCCESS: onMobilePurchaseSuccess.bind(applyArgumentsResult), GPLAY_PURCHASE_VERIFIED: onMobilePurchaseSuccess2.bind(applyArgumentsResult), BILLING_USER_OFFER_ACKNOWLEDGED_SUCCESS: onOfferUpdated.bind(applyArgumentsResult), BILLING_USER_TRIAL_OFFER_ACKNOWLEDGED_SUCCESS: onOfferUpdated2.bind(applyArgumentsResult), BILLING_REFERRAL_RESOLVE_SUCCESS: onOfferUpdated3.bind(applyArgumentsResult), VIRTUAL_CURRENCY_REDEEM_SUCCESS: onVCRedeemed.bind(applyArgumentsResult), BILLING_USER_OFFER_FETCH_SUCCESS: onUserOfferResponse.bind(applyArgumentsResult), BILLING_USER_OFFER_TRIGGER_SUCCESS: onUserOfferResponse2.bind(applyArgumentsResult) };
    onPostConnectionOpen = applyArgumentsResult.onPostConnectionOpen;
    onPostConnectionOpen2 = applyArgumentsResult.onPostConnectionOpen;
    onMobilePurchaseSuccess = applyArgumentsResult.onMobilePurchaseSuccess;
    onMobilePurchaseSuccess2 = applyArgumentsResult.onMobilePurchaseSuccess;
    onOfferUpdated = applyArgumentsResult.onOfferUpdated;
    onOfferUpdated2 = applyArgumentsResult.onOfferUpdated;
    onOfferUpdated3 = applyArgumentsResult.onOfferUpdated;
    onVCRedeemed = applyArgumentsResult.onVCRedeemed;
    onUserOfferResponse = applyArgumentsResult.onUserOfferResponse;
    onUserOfferResponse2 = applyArgumentsResult.onUserOfferResponse;
    applyArgumentsResult.actions = obj;
    const onLocaleChanged = applyArgumentsResult.onLocaleChanged;
    map = new Map();
    const result = map.set(LocaleStore, onLocaleChanged.bind(applyArgumentsResult));
    const onSubscriptionStateChanged = applyArgumentsResult.onSubscriptionStateChanged;
    const result1 = result.set(SubscriptionStore, onSubscriptionStateChanged.bind(applyArgumentsResult));
    const onPromotionsFetchSettled = applyArgumentsResult.onPromotionsFetchSettled;
    applyArgumentsResult.stores = result1.set(PromotionsStore, onPromotionsFetchSettled.bind(applyArgumentsResult));
    applyArgumentsResult.lastSubscriptionStateSignature = null;
    applyArgumentsResult.hasPendingSubscriptionRefetch = false;
    return applyArgumentsResult;
  }
  _terminate() {
    this.hasPendingSubscriptionRefetch = false;
    this.lastSubscriptionStateSignature = null;
  }
  onLocaleChanged() {
    const tmp = null != PromotionsStore.lastFetchedActivePromotions && PromotionsStore.lastFetchedActivePromotionsLocale !== LocaleStore.locale;
    if (tmp) {
      const obj = PromotionsActionCreators;
      const result = obj.maybeFetchActivePromotions(false);
    }
  }
  onPostConnectionOpen() {
    const obj = PromotionsActionCreators;
    const result = obj.maybeFetchActivePromotions();
  }
  onSubscriptionStateChanged() {
    let constants;
    const subscriptions = SubscriptionStore.getSubscriptions(false);
    let str = "";
    if (null != subscriptions) {
      const _Object = Object;
      const values = Object.values(subscriptions);
      const found = values.filter((type) => type.type === constants.PREMIUM);
      let mapped = found.map((id) => {
        const items = id.items;
        const mapped = items.map((planId) => planId.planId);
        const sorted = mapped.sort();
        return "" + id.id + ":" + id.type + ":" + id.status + ":" + sorted.join("|");
      });
      let sorted = mapped.sort();
      str = sorted.join(",");
    }
    const self = this;
    if (str !== this.lastSubscriptionStateSignature) {
      self.lastSubscriptionStateSignature = str;
      if (!tmp3) {
        if (PromotionsStore.isFetchingActivePromotions) {
          self.hasPendingSubscriptionRefetch = true;
        } else {
          const obj3 = PromotionsActionCreators;
          const result = obj3.maybeFetchActivePromotions(false);
        }
      }
    }
  }
  onPromotionsFetchSettled() {
    if (this.hasPendingSubscriptionRefetch) {
      if (!PromotionsStore.isFetchingActivePromotions) {
        tmp.hasPendingSubscriptionRefetch = false;
        const obj = PromotionsActionCreators;
        const result = obj.maybeFetchActivePromotions(false);
      }
    }
  }
  onMobilePurchaseSuccess() {
    const obj = PromotionsActionCreators;
    const result = obj.maybeFetchActivePromotions(false);
  }
  onOfferUpdated() {
    const obj = PromotionsActionCreators;
    const result = obj.maybeFetchActivePromotions(false);
  }
  onVCRedeemed(entitlements) {
    entitlements = entitlements.entitlements;
    if (entitlements.some((type) => type.type === EntitlementTypes.EntitlementTypes.FRACTIONAL_REDEMPTION)) {
      const obj = PromotionsActionCreators;
      const result = obj.maybeFetchActivePromotions(false);
    }
  }
  onUserOfferResponse(offerCreated) {
    if (offerCreated.offerCreated) {
      if (PromotionsStore.isFetchingActivePromotions) {
        const self = this;
        this.hasPendingSubscriptionRefetch = true;
      } else {
        const obj = PromotionsActionCreators;
        const result = obj.maybeFetchActivePromotions(false);
      }
    }
  }
}
const prototype = PromotionsManager.prototype;
const promotionsManager = new PromotionsManager();
let result = size.fileFinishedImporting("modules/premium/promotions/PromotionsManager.tsx");

export default promotionsManager;
