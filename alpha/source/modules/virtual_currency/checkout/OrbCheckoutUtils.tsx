// Module ID: 7759
// Function ID: 7760
// Name: OrbCheckoutUtils
// Dependencies: [1071, 1073, 1113, 5917, 6037, 2]
// Exports: getOrbCheckoutDisclaimerMessage, getOrbPriceFromPrices, resolveOrbCheckoutErrorMessage

// Module 7759 (OrbCheckoutUtils)
import CollectiblesShopConstants from "CollectiblesShopConstants" /* 1073 */;
import intl6 from "intl" /* 1113 */;
import BillingError from "BillingError" /* 5917 */;
import payments_OrderActionCreators from "payments/OrderActionCreators" /* 6037 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

let c2;
let c3;
let closure_4;
({ CurrencyCodes: c2, MarketingURLs: c3, PriceSetAssignmentPurchaseTypes: closure_4 } = Constants);
const EXTERNAL_PRODUCT_SKU_IDS = CollectiblesShopConstants.EXTERNAL_PRODUCT_SKU_IDS;
const result = size.fileFinishedImporting("modules/virtual_currency/checkout/OrbCheckoutUtils.tsx");

export function getOrbPriceFromPrices(prices, isPremiumResult) {
  let constants;
  const tmp = isPremiumResult;
  if (tmp) {
    let tmp3;
    if (null != prices[React3.PREMIUM_TIER_2]) {
      tmp3 = prices[React3.PREMIUM_TIER_2];
    }
    prices = undefined;
    if (tmp3 != null) {
      const countryPrices = tmp3.countryPrices;
      if (countryPrices != null) {
        prices = countryPrices.prices;
      }
    }
    if (prices == null) {
      prices = [];
    }
    let found = prices.find((currency) => currency.currency === constants.DISCORD_ORB);
    if (found == null) {
      found = null;
    }
    return found;
  }
  tmp3 = prices[React3.DEFAULT];
}
export function getOrbCheckoutDisclaimerMessage(skuId) {
  let intl2;
  const intl = intl6.intl;
  const format = intl.format;
  const obj = { buyButtonLabel: intl2.string(intl6.t["zLch/S"]), paidServiceTermURL: null, virtualGoodsURL: null };
  const v5qdUrO = intl6.t["5qdUrO"];
  intl2 = intl6.intl;
  ({ PAID_TERMS: obj.paidServiceTermURL, PAID_TERMS_VIRTUAL_GOODS: obj.virtualGoodsURL } = _false);
  const formatResult = format(v5qdUrO, obj);
  const intl3 = intl6.intl;
  let stringResult = intl3.string(intl6.t["Sxed/G"]);
  if (skuId === EXTERNAL_PRODUCT_SKU_IDS.ORB_PROFILE_BADGE) {
    const intl5 = tmp(1113).intl;
    stringResult = intl5.string(tmp(1113).t.APcKRo);
  } else if (skuId === tmp6.FRACTIONAL_PREMIUM) {
    const intl4 = tmp(1113).intl;
    stringResult = intl4.string(tmp(1113).t.FhJ74j);
  }
  const items = [formatResult, " ", stringResult];
  return items;
}
export function resolveOrbCheckoutErrorMessage(orbRedemptionError, reason_code) {
  if (null == orbRedemptionError) {
    return null;
  } else if (orbRedemptionError.code === BillingError.ErrorCodes.BILLING_PURCHASE_BLOCKED_BY_RESTRICTION) {
    return orbRedemptionError.message;
  } else {
    let stringResult;
    if (orbRedemptionError instanceof payments_OrderActionCreators.OrderSigningFailedWithConstraintsError) {
      const orbCheckoutErrorMessage = orbRedemptionError.getOrbCheckoutErrorMessage(reason_code);
      if (null != orbCheckoutErrorMessage) {
        return orbCheckoutErrorMessage;
      }
    }
    if (orbRedemptionError instanceof payments_OrderActionCreators.OrderProcessingPendingError) {
      const intl5 = tmp4(1113).intl;
      stringResult = intl5.string(tmp4(1113).t["ZF+8W4"]);
    } else if (orbRedemptionError.code === BillingError.ErrorCodes.VIRTUAL_CURRENCY_INSUFFICIENT_BALANCE) {
      const intl4 = tmp4(1113).intl;
      stringResult = intl4.string(tmp4(1113).t.keFvXM);
    } else if (orbRedemptionError.code === BillingError.ErrorCodes.ALREADY_PURCHASED) {
      const intl3 = tmp4(1113).intl;
      stringResult = intl3.string(tmp4(1113).t.m371Mx);
    } else if (orbRedemptionError.code === BillingError.ErrorCodes.BILLING_ORDER_NOT_SIGNABLE) {
      const intl2 = tmp4(1113).intl;
      stringResult = intl2.string(tmp4(1113).t.ZHgEG7);
    } else {
      const intl = tmp4(1113).intl;
      stringResult = intl.string(tmp4(1113).t.fqJZ11);
    }
    return stringResult;
  }
}
