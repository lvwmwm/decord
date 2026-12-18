// Module ID: 8729
// Function ID: 8730
// Name: useDiscountOffer
// Dependencies: [32, 19, 1391, 6151, 1393, 1071, 504, 2182, 5174, 2]
// Exports: default

// Module 8729 (useDiscountOffer)
import Constants from "Constants" /* 1071 */;
import PremiumConstants from "PremiumConstants" /* 1393 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import UserStore from "UserStore" /* 1391 */;
import UserOfferStore from "UserOfferStore" /* 6151 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let _slicedToArray = _slicedToArray_mod;
let react = react_mod;
const CHURN_DISCOUNT_IDS = PremiumConstants.CHURN_DISCOUNT_IDS;
const MAX_TIMEOUT_MS = Constants.MAX_TIMEOUT_MS;
const result = size.fileFinishedImporting("modules/premium/hooks/useDiscountOffer.tsx");

export default function useDiscountOffer(arg0, arg1) {
  let closure_0;
  let closure_2;
  let closure_3;
  let currentUser;
  let stateFromStores;
  _require = arg0;
  let tmp = _require;
  let obj = require("get initialized");
  const items = [UserOfferStore];
  const tmp2 = stateFromStores;
  stateFromStores = obj.useStateFromStores(items, () => UserOfferStore.getUserDiscountOffer(closure_0));
  let hasExpiredResult;
  const useState = react.useState;
  const obj3 = react;
  if (stateFromStores != null) {
    hasExpiredResult = stateFromStores.hasExpired();
  }
  let tmp4 = null;
  if (true === hasExpiredResult) {
    tmp4 = arg0;
  }
  const tmp5 = _slicedToArray(useState(tmp4), 2);
  _slicedToArray = tmp5[1];
  const tmp6 = null != arg0 && tmp5[0] === arg0;
  react = tmp6;
  const items1 = [UserStore];
  let hasItem = null != arg0;
  const tmpResult = tmp(tmp2[6]);
  const stateFromStores1 = tmpResult.useStateFromStores(items1, () => {
    const obj = closure_0(stateFromStores[7]);
    return obj.isPremium(currentUser.getCurrentUser());
  });
  if (hasItem) {
    hasItem = CHURN_DISCOUNT_IDS.includes(arg0);
  }
  const items2 = [tmp6, stateFromStores];
  const effect = obj3.useEffect(function() {
    const f143491 = () => {
      if (stateFromStores.hasExpired()) {
        closure_2(stateFromStores.discountId);
      } else {
        let hasAcknowledgedResult;
        if (stateFromStores != null) {
          hasAcknowledgedResult = obj.hasAcknowledged();
        }
        if (hasAcknowledgedResult) {
          let num = 0;
          if (null != stateFromStores.expiresAt) {
            const expiresAt = obj.expiresAt;
            const _Date = Date;
            const time = expiresAt.getTime();
            num = time - Date.now();
          }
          const obj2 = timeout;
          if (timeout != null) {
            const _Math = Math;
            obj2.start(Math.min(num, MAX_TIMEOUT_MS), f143491);
          }
        }
      }
    };
    const tmp = closure_3;
    if (!tmp) {
      const obj = stateFromStores;
      let hasAcknowledgedResult;
      if (stateFromStores != null) {
        hasAcknowledgedResult = obj.hasAcknowledged();
      }
      if (hasAcknowledgedResult) {
        const self = this;
        const self2 = this;
        const timeout = new closure_0(stateFromStores[8]).Timeout();
        let hasAcknowledgedResult1;
        if (obj != null) {
          hasAcknowledgedResult1 = obj.hasAcknowledged();
        }
        if (hasAcknowledgedResult1) {
          let num = 0;
          if (null != obj.expiresAt) {
            let expiresAt = obj.expiresAt;
            let _Date = Date;
            let time = expiresAt.getTime();
            num = time - Date.now();
          }
          let _Math = Math;
          timeout.start(Math.min(num, MAX_TIMEOUT_MS), f143491);
        }
        return () => timeout.stop();
      }
    }
  }, items2);
  let tmp11 = null;
  if (!tmp6) {
    if (stateFromStores1) {
      const tmp12 = arg1;
      if (!tmp12) {
        tmp11 = null;
      }
    }
    tmp11 = stateFromStores;
  }
  return tmp11;
};
