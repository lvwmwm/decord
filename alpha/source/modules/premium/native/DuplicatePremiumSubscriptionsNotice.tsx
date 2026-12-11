// Module ID: 14151
// Function ID: 14152
// Name: DuplicatePremiumSubscriptionsNotice
// Dependencies: [5, 19, 10339, 1071, 21, 10255, 5950, 2180, 7666, 7693, 14152, 14153, 504, 10338, 14154, 8097, 1113, 2195, 1361, 2]
// Exports: default

// Module 14151 (DuplicatePremiumSubscriptionsNotice)
import Fragment from "Fragment" /* 21 */;
import Constants from "Constants" /* 1071 */;
import DuplicatePremiumSubscriptionsUtils from "DuplicatePremiumSubscriptionsUtils" /* 14153 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import ApplePurchasesStore from "ApplePurchasesStore" /* 10339 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, closure_1, closure_2;

let obj = function _openAppleSubscriptionManagement() {
  obj = _asyncToGenerator(async (arg0) => {
    const paymentGateway = arg0;
    let c4 = 0;
    let c5 = 0;
    let c3 = 0;
    return (async (arg0, value) => {
      let obj3;
      let tmp18;
      if (c5 === 2) {
        c5 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          c5 = 2;
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              return { value, done: true };
            } else {
              closure_2 = tmp;
              closure_1 = tmp18;
              c3 = 1;
              c4 = 2;
              c5 = 1;
              const obj6 = { value: obj3.manageSubscription(), done: false };
              obj3 = require("IAPUtils");
              return obj6;
            }
          } else {
            if (1 === tmp4) {
              c3 = 0;
              const openURL = closure_130_1(closure_130_2[6]).openURL;
              closure_130_1(closure_130_2[6]);
              const obj2 = closure_130_0(closure_130_2[7]);
              openURL(obj2.getExternalSubscriptionMethodUrl(paymentGateway.paymentGateway, "SUBSCRIPTION_MANAGEMENT"));
            } else if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              c5 = 3;
              return { value, done: true };
            } else {
              c3 = 0;
            }
            c5 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp17) {
          tmp18 = c3;
          if (0 === c3) {
            c5 = 3;
            throw tmp17;
          } else {
            c4 = 1;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
const HelpdeskArticles = Constants.HelpdeskArticles;
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/premium/native/DuplicatePremiumSubscriptionsNotice.tsx");

export default function DuplicatePremiumSubscriptionsNotice() {
  let closure_0;
  let format;
  let intl;
  let intl3;
  let memo;
  let obj5;
  let stateFromStores;
  let tmp15;
  let tmpResult;
  let zLZyT6;
  const tmp3 = memo(stateFromStores[8]);
  const analyticsLocations = tmp3(memo(stateFromStores[9]).MOBILE_PREMIUM_DUPLICATE_SUBSCRIPTIONS_NOTICE).analyticsLocations;
  obj = { subscriptionFilter: require("DuplicatePremiumSubscriptionsUtils").isViewablePremiumSubscription };
  const tmp4 = memo(stateFromStores[10]);
  const tmp4Result = tmp4(obj);
  _require = tmp4Result;
  const items = [tmp4Result];
  const tmp = memo;
  memo = react.useMemo(() => {
    obj = DuplicatePremiumSubscriptionsUtils;
    return obj.getAppleSubscriptionsWithDuplicates(closure_0);
  }, items);
  const items1 = [ApplePurchasesStore];
  const items2 = [memo];
  const obj2 = require("get initialized");
  stateFromStores = obj2.useStateFromStores(items1, () => {
    obj = DuplicatePremiumSubscriptionsUtils;
    return obj.getAppleSubscriptionForManagement(memo, (prop) => closure_1_5.hasOwnership(prop));
  }, items2);
  let tmp13Result = null;
  const obj3 = require("useAppleSubscriptionOwnership");
  const appleSubscriptionOwnership = obj3.useAppleSubscriptionOwnership(stateFromStores);
  const isMismatchResult = appleSubscriptionOwnership.isMismatch();
  memo(stateFromStores[14])(null != stateFromStores, analyticsLocations);
  if (null != stateFromStores) {
    const obj4 = { type: "critical", role: "none", title: intl.string(require("intl").t.jmqTOL), message: format(zLZyT6, obj5), action: tmp15 };
    const InlineNotice = tmp5(tmp2[15]).InlineNotice;
    intl = tmp5(tmp2[16]).intl;
    const intl2 = tmp5(tmp2[16]).intl;
    format = intl2.format;
    obj5 = { helpCenterLink: tmpResult.getArticleURL(HelpdeskArticles.PREMIUM_DETAILS_CANCEL_SUB) };
    zLZyT6 = tmp5(tmp2[16]).t.zLZyT6;
    tmp15 = undefined;
    tmpResult = tmp(stateFromStores[17]);
    const tmp13 = jsx;
    const tmp5Result = require("utils/PlatformUtils");
    if (tmp5Result.isIOS()) {
      if (!isMismatchResult) {
        const obj6 = {
          text: intl3.string(require("intl").t.cJ6rdY),
          onPress() {
                  function openAppleSubscriptionManagement() {
                    return closure_1_8(...arguments);
                  }
                  return openAppleSubscriptionManagement(stateFromStores);
                }
        };
        intl3 = tmp5(tmp2[16]).intl;
        tmp15 = obj6;
      }
    }
    tmp13Result = tmp13(InlineNotice, obj4);
  }
  return tmp13Result;
};
