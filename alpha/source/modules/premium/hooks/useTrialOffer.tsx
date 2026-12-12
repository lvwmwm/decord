// Module ID: 6056
// Function ID: 6057
// Name: useTrialOffer
// Dependencies: [32, 19, 1389, 6057, 504, 2180, 5087, 2]
// Exports: useTrialOffer

// Module 6056 (useTrialOffer)
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import UserStore from "UserStore" /* 1389 */;
import UserOfferStore from "UserOfferStore" /* 6057 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let _slicedToArray = _slicedToArray_mod;
let react = react_mod;
let result = size.fileFinishedImporting("modules/premium/hooks/useTrialOffer.tsx");

export function useTrialOffer(arg0) {
  let closure_0;
  let closure_2;
  let closure_3;
  let currentUser;
  let stateFromStores;
  _require = arg0;
  let tmp = _require;
  let tmp2 = stateFromStores;
  let obj = require("get initialized");
  const items = [UserOfferStore];
  stateFromStores = obj.useStateFromStores(items, () => UserOfferStore.getUserTrialOffer(closure_0));
  let hasExpired;
  const useState = react.useState;
  const obj2 = UserOfferStore;
  const obj3 = react;
  if (stateFromStores != null) {
    hasExpired = stateFromStores.hasExpired;
  }
  let tmp5 = null;
  if (true === hasExpired) {
    tmp5 = arg0;
  }
  const tmp6 = _slicedToArray(useState(tmp5), 2);
  _slicedToArray = tmp6[1];
  react = tmp7;
  const items1 = [UserStore];
  const tmpResult = tmp(tmp2[4]);
  const stateFromStores1 = tmpResult.useStateFromStores(items1, () => {
    const obj = closure_0(stateFromStores[5]);
    return obj.isPremium(currentUser.getCurrentUser());
  });
  let result = !stateFromStores1;
  if (stateFromStores1) {
    result = obj2.canFractionalPremiumUserUseOffer();
  }
  const items2 = [tmp7, stateFromStores];
  const effect = obj3.useEffect(function() {
    const f141028 = () => {
      const tmp = closure_3;
      if (!tmp) {
        if (stateFromStores.hasExpired) {
          closure_2(tmp2.trialId);
        }
      }
      if (null != stateFromStores) {
        let num = 0;
        if (null != stateFromStores.expiresAt) {
          const expiresAt = tmp5.expiresAt;
          const _Date = Date;
          const time = expiresAt.getTime();
          num = time - Date.now();
        }
        const obj = timeout;
        if (timeout != null) {
          obj.start(num, f141028);
        }
      }
    };
    let tmp = stateFromStores;
    if (null != stateFromStores) {
      if (tmp.hasAcknowledged) {
        const tmp2 = closure_0;
        const self = this;
        const self2 = this;
        const timeout = new closure_0(stateFromStores[6]).Timeout();
        if (null != tmp) {
          let num = 0;
          if (null != tmp.expiresAt) {
            let expiresAt = tmp.expiresAt;
            let _Date = Date;
            let time = expiresAt.getTime();
            num = time - Date.now();
          }
          timeout.start(num, f141028);
        }
        return () => timeout.stop();
      }
    }
  }, items2);
  let tmp11 = null;
  if (!(null != arg0 && tmp6[0] === arg0)) {
    tmp11 = null;
    if (result) {
      tmp11 = stateFromStores;
    }
  }
  return tmp11;
}
