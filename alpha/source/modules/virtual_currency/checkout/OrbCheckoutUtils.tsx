// Module ID: 7728
// Function ID: 7729
// Name: OrbCheckoutUtils
// Dependencies: [1071, 1073, 1113, 6006, 5891, 6009, 2]
// Exports: getOrbCheckoutDisclaimerMessage, getOrbConstraintMessage, getOrbPriceFromPrices, resolveOrbCheckoutErrorMessage

// Module 7728 (OrbCheckoutUtils)
import CollectiblesShopConstants from "CollectiblesShopConstants" /* 1073 */;
import intl7 from "intl" /* 1113 */;
import BillingError from "BillingError" /* 5891 */;
import OrderConstraintUtils from "OrderConstraintUtils" /* 6006 */;
import payments_OrderActionCreators from "payments/OrderActionCreators" /* 6009 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

let c2;
let c3;
let closure_4;
({ CurrencyCodes: c2, MarketingURLs: c3, PriceSetAssignmentPurchaseTypes: closure_4 } = Constants);
const EXTERNAL_PRODUCT_SKU_IDS = CollectiblesShopConstants.EXTERNAL_PRODUCT_SKU_IDS;
const result = size.fileFinishedImporting("modules/virtual_currency/checkout/OrbCheckoutUtils.tsx");

export function getOrbPriceFromPrices(prices, isPremiumResult) {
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
    const intl5 = tmp(1113).intl;
    stringResult = intl5.string(tmp(1113).t.APcKRo);
  } else if (skuId === tmp6.FRACTIONAL_PREMIUM) {
    const intl4 = tmp(1113).intl;
    stringResult = intl4.string(tmp(1113).t.FhJ74j);
  }
  const items = [formatResult, " ", stringResult];
  return items;
}
export function getOrbConstraintMessage(reason_code) {
  const getOrderConstraintMessage = OrderConstraintUtils.getOrderConstraintMessage;
  OrderConstraintUtils;
  const intl = intl7.intl;
  return getOrderConstraintMessage(reason_code, intl.string(intl7.t.fqJZ11));
}
export function resolveOrbCheckoutErrorMessage(orbRedemptionError, reason_code) {
  if (null == orbRedemptionError) {
    return null;
  } else if (orbRedemptionError.code === BillingError.ErrorCodes.BILLING_PURCHASE_BLOCKED_BY_RESTRICTION) {
    return orbRedemptionError.message;
  } else {
    let stringResult;
    if (orbRedemptionError instanceof payments_OrderActionCreators.OrderSigningFailedWithConstraintsError) {
      let tmp = reason_code;
      if (reason_code == null) {
        let prop = orbRedemptionError.order.unsatisfied_constraints;
        if (prop == null) {
          prop = [];
        }
        const found = prop.find((reason_code) => {
          reason_code = reason_code.reason_code;
          const obj = OrderConstraintUtils;
          return !obj.isOrderDriftReasonCode(reason_code);
        });
        reason_code = null;
        if (null != found) {
          reason_code = found.reason_code;
        }
        tmp = reason_code;
      }
      if (null != tmp) {
        const getOrderConstraintMessage = OrderConstraintUtils.getOrderConstraintMessage;
        OrderConstraintUtils;
        const intl6 = tmp6(1113).intl;
        return getOrderConstraintMessage(tmp, intl6.string(intl7.t.fqJZ11));
      }
    }
    if (orbRedemptionError instanceof payments_OrderActionCreators.OrderProcessingPendingError) {
      const intl5 = tmp6(1113).intl;
      stringResult = intl5.string(tmp6(1113).t["2BmwgV"]);
    } else if (orbRedemptionError.code === BillingError.ErrorCodes.VIRTUAL_CURRENCY_INSUFFICIENT_BALANCE) {
      const intl4 = tmp6(1113).intl;
      stringResult = intl4.string(tmp6(1113).t.keFvXM);
    } else if (orbRedemptionError.code === BillingError.ErrorCodes.ALREADY_PURCHASED) {
      const intl3 = tmp6(1113).intl;
      stringResult = intl3.string(tmp6(1113).t.m371Mx);
    } else if (orbRedemptionError.code === BillingError.ErrorCodes.BILLING_ORDER_NOT_SIGNABLE) {
      const intl2 = tmp6(1113).intl;
      stringResult = intl2.string(tmp6(1113).t.ZHgEG7);
    } else {
      const intl = tmp6(1113).intl;
      stringResult = intl.string(tmp6(1113).t.fqJZ11);
    }
    return stringResult;
  }
}
