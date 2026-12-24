// Module ID: 10329
// Function ID: 10330
// Name: usePremiumPlanPrice
// Dependencies: [19, 2187, 6204, 1071, 1082, 10330, 504, 10334, 8795, 1383, 6884, 559, 7914, 6193, 2]
// Exports: default

// Module 10329 (usePremiumPlanPrice)
import Constants from "Constants" /* 1071 */;
import Constants2 from "Constants" /* 1082 */;
import SubscriptionPlanActionCreators from "SubscriptionPlanActionCreators" /* 7914 */;
import react from "react" /* 19 */;
import SubscriptionPlanStore from "SubscriptionPlanStore" /* 2187 */;
import IAPStore from "IAPStore" /* 6204 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let closure_6 = Constants.PriceSetAssignmentPurchaseTypes;
const PaymentGateways = Constants2.PaymentGateways;
const PremiumPlanPriceSource = { IAP: "IAP", API: "API" };
const result = size.fileFinishedImporting("modules/premium/native/hooks/usePremiumPlanPrice.tsx");

export default function usePremiumPlanPrice(arg0) {
  let _undefined;
  let closure_0;
  let country;
  let country1;
  let price;
  let priceState;
  let tmp4Result6;
  _require = arg0;
  let obj = arg1;
  if (arg1 === undefined) {
    obj = {};
  }
  let flag = obj.isGift;
  if (flag === undefined) {
    flag = false;
  }
  let mobileStoreFront;
  priceState = undefined;
  let c4;
  let closure_5;
  const tmp2 = priceState;
  let tmp = mobileStoreFront;
  const obj2 = mobileStoreFront(priceState[5]);
  mobileStoreFront = obj2.useMobileStoreFront();
  const tmp4 = _require;
  const items = [c4];
  const items1 = [arg0];
  const obj3 = require("get initialized");
  const stateFromStores = obj3.useStateFromStores(items, () => {
    let value = null;
    if (null != closure_0) {
      value = SubscriptionPlanStore.get(tmp);
    }
    return value;
  }, items1);
  const tmp6 = closure_6;
  const tmp7 = mobileStoreFront(priceState[7])(stateFromStores, mobileStoreFront, flag ? tmp6.MOBILE_GIFT : tmp6.MOBILE);
  ({ price, priceState } = tmp7);
  let productIdForGift = null;
  let tmp8 = null;
  if (null != arg0) {
    const tmp4Result = tmp4(tmp2[8]);
    if (flag) {
      productIdForGift = tmp4Result.getProductIdForGift(arg0);
    } else {
      productIdForGift = tmp4Result.BasePlanIdToProductId[arg0];
    }
    tmp8 = productIdForGift;
  }
  const items2 = [closure_5];
  const items3 = [tmp8];
  const tmp4Result4 = tmp4(tmp2[6]);
  const stateFromStores1 = tmp4Result4.useStateFromStores(items2, () => {
    let product = null;
    if (null != productIdForGift) {
      product = IAPStore.getProduct(tmp);
    }
    return product;
  }, items3);
  const tmp4Result5 = tmp4(tmp2[9]);
  const isIOSResult = tmp4Result5.isIOS();
  c4 = isIOSResult;
  const tmp12 = tmp(tmp2[10])(() => {
    const tmp = new mobileStoreFront(priceState[11])(500, 10000);
    return tmp;
  });
  closure_5 = tmp12;
  const items4 = [isIOSResult, arg0, priceState, mobileStoreFront, tmp12];
  const effect = productIdForGift.useEffect(() => {
    let country2;
    const tmp = _undefined;
    if (tmp) {
      if (null != country2) {
        if (priceState !== closure_0(priceState[7]).PriceStates.PRICE_AVAILABLE) {
          let country;
          if (mobileStoreFront != null) {
            country = tmp6.country;
          }
          if (null != country) {
            let obj = closure_5;
            if (!closure_5.pending) {
              if (!_undefined.isFetchingForPremiumSKUs()) {
                if (obj.fails < 3) {
                  country2 = tmp6.country;
                  obj.fail(() => {
                    if (!SubscriptionPlanStore.isFetchingForPremiumSKUs()) {
                      const obj = SubscriptionPlanActionCreators;
                      const premiumSubscriptionPlans = obj.fetchPremiumSubscriptionPlans(country2, undefined, undefined, PaymentGateways.APPLE_ADVANCED_COMMERCE);
                      premiumSubscriptionPlans.catch(() => {

                      });
                    }
                  });
                  return () => {
                    closure_1_5.cancel();
                  };
                }
              }
            }
          }
        } else {
          closure_5.succeed();
        }
      }
    }
  }, items4);
  let tmp14 = null;
  if (null != arg0) {
    let tmp15;
    if (isIOSResult) {
      let tmp18 = null;
      if (priceState === tmp4(tmp2[7]).PriceStates.PRICE_AVAILABLE) {
        tmp18 = null;
        if (null != price) {
          ({ amount: obj8.price, currency: obj8.currency } = price);
          const obj4 = { price: null, currency: null, countryCode: country, priceString: tmp4Result6.formatPrice(price.amount, price.currency), source: obj.API };
          country = undefined;
          if (mobileStoreFront != null) {
            country = mobileStoreFront.country;
          }
          tmp18 = obj4;
          tmp4Result6 = tmp4(tmp2[13]);
        }
      }
      tmp15 = tmp18;
    } else {
      tmp15 = null;
      if (null != stateFromStores1) {
        const obj5 = { price: null, currency: null, countryCode: country1, priceString: stateFromStores1.priceString, source: obj.IAP };
        ({ price: obj7.price, currencyCode: obj7.currency } = stateFromStores1);
        country1 = undefined;
        if (mobileStoreFront != null) {
          country1 = mobileStoreFront.country;
        }
        if (country1 == null) {
          country1 = stateFromStores1.countryCode;
        }
        tmp15 = obj5;
      }
    }
    tmp14 = tmp15;
  }
  return tmp14;
};
export { PremiumPlanPriceSource };
