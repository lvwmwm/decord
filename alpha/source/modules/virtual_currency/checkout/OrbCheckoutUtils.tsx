// Module ID: 7830
// Function ID: 7831
// Name: OrbCheckoutUtils
// Dependencies: [1071, 1073, 1114, 5986, 6107, 2]
// Exports: getOrbCheckoutDisclaimerMessage, getOrbPriceFromPrices, resolveOrbCheckoutErrorMessage

// Module 7830 (OrbCheckoutUtils)
import CollectiblesShopConstants from "CollectiblesShopConstants" /* 1073 */;
import intl7 from "intl" /* 1114 */;
import BillingError from "BillingError" /* 5986 */;
import payments_OrderActionCreators from "payments/OrderActionCreators" /* 6107 */;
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
  const intl = intl7.intl;
  const format = intl.format;
  const obj = { buyButtonLabel: intl2.string(intl7.t["zLch/S"]), paidServiceTermURL: null, virtualGoodsURL: null };
  const v5qdUrO = intl7.t["5qdUrO"];
  intl2 = intl7.intl;
  ({ PAID_TERMS: obj.paidServiceTermURL, PAID_TERMS_VIRTUAL_GOODS: obj.virtualGoodsURL } = _false);
  const formatResult = format(v5qdUrO, obj);
  const intl3 = intl7.intl;
  let stringResult = intl3.string(intl7.t["Sxed/G"]);
  if (skuId === EXTERNAL_PRODUCT_SKU_IDS.ORB_PROFILE_BADGE) {
    const intl5 = tmp(1114).intl;
    stringResult = intl5.string(tmp(1114).t.APcKRo);
  } else if (skuId === tmp6.FRACTIONAL_PREMIUM) {
    const intl4 = tmp(1114).intl;
    stringResult = intl4.string(tmp(1114).t.FhJ74j);
  }
  const items = [formatResult, " ", stringResult];
  return items;
}
export function resolveOrbCheckoutErrorMessage(orbRedemptionError, blockingConstraintMessage) {
  let intl6;
  let tmp = null;
  if (null != orbRedemptionError) {
    let message;
    if (orbRedemptionError.code === BillingError.ErrorCodes.BILLING_PURCHASE_BLOCKED_BY_RESTRICTION) {
      message = orbRedemptionError.message;
    } else if (orbRedemptionError instanceof payments_OrderActionCreators.OrderSigningFailedWithConstraintsError) {
      let userFacingMessage = blockingConstraintMessage;
      if (null == blockingConstraintMessage) {
        const getUserFacingMessage = orbRedemptionError.getUserFacingMessage;
        const obj = { fallbackMessage: intl6.string(intl7.t.fqJZ11) };
        intl6 = tmp2(1114).intl;
        userFacingMessage = getUserFacingMessage(obj);
      }
      message = userFacingMessage;
    } else if (orbRedemptionError instanceof payments_OrderActionCreators.OrderProcessingPendingError) {
      const intl5 = tmp2(1114).intl;
      message = intl5.string(tmp2(1114).t["ZF+8W4"]);
    } else if (orbRedemptionError.code === BillingError.ErrorCodes.VIRTUAL_CURRENCY_INSUFFICIENT_BALANCE) {
      const intl4 = tmp2(1114).intl;
      message = intl4.string(tmp2(1114).t.keFvXM);
    } else if (orbRedemptionError.code === BillingError.ErrorCodes.ALREADY_PURCHASED) {
      const intl3 = tmp2(1114).intl;
      message = intl3.string(tmp2(1114).t.m371Mx);
    } else if (orbRedemptionError.code === BillingError.ErrorCodes.BILLING_ORDER_NOT_SIGNABLE) {
      const intl2 = tmp2(1114).intl;
      message = intl2.string(tmp2(1114).t.ZHgEG7);
    } else {
      const intl = tmp2(1114).intl;
      message = intl.string(tmp2(1114).t.fqJZ11);
    }
    tmp = message;
  }
  return tmp;
}
