// Module ID: 8810
// Function ID: 8811
// Name: UserOfferActionCreators
// Dependencies: [5, 8811, 6225, 6221, 1394, 1071, 1383, 572, 1259, 1289, 1245, 7931, 5234, 5231, 2]
// Exports: acknowledgeUserOffer, fetchChurnDiscountOffer, fetchExistingChurnDiscountOffer, fetchUserOffer, triggerUserOffer

// Module 8810 (UserOfferActionCreators)
import DispatcherDefault from "Dispatcher" /* 572 */;
import HTTPUtils from "HTTPUtils" /* 1289 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import PremiumConstants from "PremiumConstants" /* 1394 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import UserDiscountOfferRecord from "UserDiscountOfferRecord" /* 8811 */;
import UserTrialOfferRecord from "UserTrialOfferRecord" /* 6225 */;
import UserOfferStore from "UserOfferStore" /* 6221 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c7, closure_11, closure_5, closure_9, payment_gateway, shouldTriggerOffer;

let c10;
let c9;
let metroImportAll;
function getPaymentGateway() {
  let GOOGLE;
  obj = PlatformUtils;
  if (obj.isAndroid()) {
    GOOGLE = constants2.GOOGLE;
  } else {
    GOOGLE = null;
    const tmpResult = PlatformUtils;
    if (tmpResult.isIOS()) {
      GOOGLE = constants2.APPLE_ADVANCED_COMMERCE;
    }
  }
  return GOOGLE;
}
let obj = function _fetchUserOffer() {
  obj = _asyncToGenerator(async (call_location) => {
    let closure_1 = arg1;
    let closure_2 = arg2;
    let retries = arg3;
    let closure_4 = arg4;
    let c13 = 0;
    let c14 = 0;
    let c12 = 0;
    const iter = (async function(arg0, value) {
      let fromServer1;
      let obj16;
      let tmp64;
      if (c14 === 2) {
        c14 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        try {
          let obj5;
          let flag;
          let offerId;
          let obj11;
          let available_nudge;
          let error;
          c14 = 2;
          if (0 === c13) {
            if (arg0 === 1) {
              c14 = 3;
              throw value;
            } else if (arg0 === 2) {
              c14 = 3;
              return { value, done: true };
            } else {
              user_discount_offer = tmp;
              closure_9 = tmp4;
              obj5 = undefined;
              retries = undefined;
              closure_4 = undefined;
              flag = closure_1;
              if (closure_1 === undefined) {
                flag = true;
              }
              obj5 = closure_2;
              if (closure_2 === undefined) {
                obj5 = { offerId: "useEffect" };
              }
              offerId = undefined;
              payment_gateway = undefined;
              obj11 = undefined;
              shouldTriggerOffer = undefined;
              closure_9 = undefined;
              user_discount_offer = undefined;
              available_nudge = undefined;
              error = undefined;
              c13 = 1;
              c14 = 1;
              return { value: "formatToPlainString", done: true };
            }
          } else if (1 === c13) {
            if (arg0 === 1) {
              c14 = 3;
              throw value;
            } else if (arg0 === 2) {
              c14 = 3;
              return { value, done: true };
            } else {
              const tmp131 = flag;
              if (tmp131) {
                const obj8 = closure_138_1(closure_138_2[7]);
                obj8.dispatch({ type: "BILLING_USER_OFFER_FETCH_START" });
                c12 = 1;
                if (null != call_location) {
                  const obj10 = { call_location };
                  const obj9 = closure_138_1(closure_138_2[8]);
                  obj9.track(closure_138_8.FETCH_USER_OFFER_STARTED, obj10);
                }
                offerId = obj5.offerId;
                payment_gateway = closure_138_11();
                if (null == payment_gateway) {
                  if (null == offerId) {
                    obj11 = { allow_triggers: false };
                  }
                  const HTTP = closure_138_0(closure_138_2[9]).HTTP;
                  const request = { url: closure_138_9.USER_OFFER, body: obj11, rejectWithError: true, retries };
                  retries = undefined;
                  const post = HTTP.post;
                  if (null != retries) {
                    retries = retries.retries;
                  }
                  c13 = 3;
                  c14 = 1;
                  const obj12 = { value: post(request), done: false };
                  return obj12;
                }
                obj11 = { payment_gateway, offer_id: offerId, allow_triggers: false };
                const obj13 = { payment_gateway, offer_id: offerId, allow_triggers: false };
              } else {
                c14 = 3;
                return { value: false, done: true };
              }
            }
          } else if (2 === c13) {
            c12 = 0;
            const obj7 = closure_138_1(closure_138_2[7]);
            obj7.dispatch({ type: "BILLING_USER_OFFER_FETCH_FAIL" });
            c14 = 3;
            return { value: false, done: true };
          } else if (arg0 === 1) {
            c14 = 3;
            throw value;
          } else if (arg0 === 2) {
            c12 = 0;
            c14 = 3;
            return { value, done: true };
          } else {
            const body = value.body;
            closure_5 = body;
            if (body == null) {
              closure_5 = {};
            }
            shouldTriggerOffer = closure_5;
            const user_trial_offer = shouldTriggerOffer.user_trial_offer;
            let c6 = user_trial_offer;
            if (user_trial_offer == null) {
              c6 = null;
            }
            closure_9 = c6;
            user_discount_offer = shouldTriggerOffer.user_discount_offer;
            c7 = user_discount_offer;
            if (user_discount_offer == null) {
              c7 = null;
            }
            user_discount_offer = c7;
            available_nudge = shouldTriggerOffer.available_nudge;
            if (null != offerId) {
              if (null != user_discount_offer) {
                if (user_discount_offer.discount_id !== offerId) {
                  const _Error = Error;
                  const self = this;
                  const self2 = this;
                  error = new Error("Returned user discount offer does not match offer ID request parameter");
                  const obj15 = { extra: obj16 };
                  obj16 = { offer_id: offerId, user_discount_offer };
                  const captureException = closure_138_1(closure_138_2[10]).captureException;
                  closure_138_1(closure_138_2[10]);
                  const merged = Object.assign(closure_4);
                  captureException(error, obj15);
                  throw error;
                }
              }
            }
            let result = null == closure_9;
            if (result) {
              obj = closure_138_0(closure_138_2[11]);
              result = obj.UNSAFE_isDismissibleContentDismissed(closure_138_0(closure_138_2[12]).DismissibleContent.NAGBAR_NOTICE_PREMIUM_TIER_TWO_TRIAL_ENDING);
            }
            if (result) {
              const obj2 = closure_138_0(closure_138_2[13]);
              const result1 = obj2.removeDismissedContent(closure_138_0(closure_138_2[12]).DismissibleContent.NAGBAR_NOTICE_PREMIUM_TIER_TWO_TRIAL_ENDING);
            }
            let fromServer = null;
            const dispatch = closure_138_1(closure_138_2[7]).dispatch;
            closure_138_1(closure_138_2[7]);
            if (null != closure_9) {
              fromServer = closure_138_5.createFromServer(closure_9);
            }
            const obj17 = { type: "BILLING_USER_OFFER_FETCH_SUCCESS", userTrialOffer: fromServer, userDiscountOffer: fromServer1, shouldTriggerOffer, offerCreated: true === shouldTriggerOffer.offer_created, availableNudge: tmp64 };
            fromServer1 = null;
            if (null != user_discount_offer) {
              fromServer1 = closure_138_4.createFromServer(user_discount_offer);
            }
            const should_trigger_offer = shouldTriggerOffer.should_trigger_offer;
            shouldTriggerOffer = should_trigger_offer;
            if (should_trigger_offer == null) {
              shouldTriggerOffer = null;
            }
            if (available_nudge === closure_138_7.LARGE_FILE_UPLOADS) {
              tmp64 = available_nudge;
            } else {
              tmp64 = null;
            }
            dispatch(obj17);
            c12 = 0;
            c14 = 3;
            return { value: true, done: true };
          }
        } catch (tmp122) {
          closure_11 = tmp122;
          if (0 === c12) {
            c14 = 3;
            throw tmp122;
          } else {
            c13 = 2;
          }
        }
      }
    })();
    iter.next();
    return iter;
  });
  return obj(...arguments);
};
obj = function _fetchExistingChurnDiscountOffer() {
  obj = _asyncToGenerator(async () => {
    let c4;
    let c5;
    let c6;
    let closure_1;
    let closure_2;
    let closure_3;
    const obj10 = DispatcherDefault;
    obj10.dispatch({ type: "BILLING_USER_OFFER_FETCH_START" });
    const HTTP = require("HTTPUtils").HTTP;
    const obj4 = { url: constants.CHURN_USER_OFFER, rejectWithError: true };
    await HTTP.get(obj4);
    const obj6 = closure_130_1(closure_130_2[7]);
    obj6.dispatch({ type: "BILLING_USER_OFFER_FETCH_FAIL" });
    await "JSON";
    const offer = arg1.body.offer;
    let c0 = offer;
    if (offer == null) {
      c0 = null;
    }
    let closure_0 = c0;
    let fromServer = null;
    if (null != closure_0) {
      fromServer = closure_130_4.createFromServer(closure_0);
    }
    const obj8 = { type: "BILLING_USER_OFFER_FETCH_SUCCESS", userDiscountOffer: fromServer };
    obj = closure_130_1(closure_130_2[7]);
    obj.dispatch(obj8);
    const obj9 = { userDiscountOffer: fromServer };
    return obj9;
  });
  return obj(...arguments);
};
obj = function _fetchChurnDiscountOffer() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let closure_2;
    let closure_3;
    let closure_1 = tmp4;
    let _null = null;
    const HTTP = require("HTTPUtils").HTTP;
    const obj4 = { url: constants.CHURN_USER_OFFER, rejectWithError: true };
    await HTTP.post(obj4);
    if (1 === c5) {
      let c4 = 0;
    } else if (arg0 === 1) {
      let c6 = 3;
      throw value;
    } else if (arg0 === 2) {
      c4 = 0;
      c6 = 3;
      const obj6 = { value, done: true };
      return obj6;
    } else {
      const offer = value.body.offer;
      let c0 = offer;
      if (offer == null) {
        c0 = null;
      }
      closure_1 = c0;
      if (null != closure_1) {
        _null = closure_130_4.createFromServer(closure_1);
        const obj7 = { type: "BILLING_USER_OFFER_FETCH_SUCCESS", userDiscountOffer: _null };
        obj = closure_130_1(closure_130_2[7]);
        obj.dispatch(obj7);
      }
      c4 = 0;
    }
    return _null;
  });
  return obj(...arguments);
};
const HighIntentNudgeType = PremiumConstants.HighIntentNudgeType;
({ AnalyticEvents: metroImportAll, Endpoints: c9, PaymentGateways: c10 } = Constants);
let result = size.fileFinishedImporting("modules/premium/UserOfferActionCreators.tsx");

export function fetchUserOffer() {
  return obj(...arguments);
}
export function fetchExistingChurnDiscountOffer() {
  return obj(...arguments);
}
export function fetchChurnDiscountOffer() {
  return obj(...arguments);
}
export function acknowledgeUserOffer(hasAcknowledged, userDiscountOffer) {
  let GOOGLE;
  let id;
  if (null != hasAcknowledged) {
    if (!hasAcknowledged.hasAcknowledged) {
      id = hasAcknowledged.id;
    }
  }
  let id1;
  if (null != userDiscountOffer) {
    if (!userDiscountOffer.hasAcknowledged()) {
      id1 = userDiscountOffer.id;
    }
  }
  const HTTP = HTTPUtils.HTTP;
  const request = { url: constants.USER_OFFER_ACKNOWLEDGED, body: obj, oldFormErrors: true, rejectWithError: false };
  obj = { user_trial_offer_id: id, user_discount_offer_id: id1, payment_gateway: GOOGLE };
  const post = HTTP.post;
  const obj3 = PlatformUtils;
  if (obj3.isAndroid()) {
    GOOGLE = constants2.GOOGLE;
  } else {
    GOOGLE = null;
    const tmp3Result = PlatformUtils;
    if (tmp3Result.isIOS()) {
      GOOGLE = constants2.APPLE_ADVANCED_COMMERCE;
    }
  }
  const postResult = post(request);
  const nextPromise = postResult.then((body) => {
    let fromServer1;
    let fromServer2;
    let user_discount = body.body.user_discount;
    if (user_discount == null) {
      user_discount = null;
    }
    let user_discount_offer = body.body.user_discount_offer;
    if (user_discount_offer == null) {
      user_discount_offer = null;
    }
    let user_trial_offer = body.body.user_trial_offer;
    if (user_trial_offer == null) {
      user_trial_offer = null;
    }
    let fromServer = null;
    const dispatch = DispatcherDefault.dispatch;
    DispatcherDefault;
    if (null != user_trial_offer) {
      fromServer = UserTrialOfferRecord.createFromServer(user_trial_offer);
    }
    obj = { type: "BILLING_USER_OFFER_ACKNOWLEDGED_SUCCESS", userTrialOffer: fromServer, userDiscount: fromServer1, userDiscountOffer: fromServer2 };
    fromServer1 = null;
    if (null != user_discount) {
      fromServer1 = UserDiscountOfferRecord.createFromServer(user_discount);
    }
    fromServer2 = null;
    if (null != user_discount_offer) {
      fromServer2 = UserDiscountOfferRecord.createFromServer(user_discount_offer);
    }
    dispatch(obj);
  });
  return nextPromise.catch((error) => {
    if (404 === error.status) {
      obj = DispatcherDefault;
      obj.dispatch({ type: "BILLING_USER_OFFER_ACKNOWLEDGED_SUCCESS", userTrialOffer: null, userDiscount: null, userDiscountOffer: null });
    }
  });
}
export function triggerUserOffer(triggerType, trigger_location_stack, fn) {
  _require = triggerType;
  obj = UserOfferStore;
  if (UserOfferStore.canTriggerUserOffer(triggerType)) {
    let GOOGLE;
    const obj3 = { type: "BILLING_USER_OFFER_TRIGGER_ATTEMPT", triggerType };
    const obj2 = DispatcherDefault;
    obj2.dispatch(obj3);
    let tmp6;
    if (fn != null) {
      tmp6 = fn();
    }
    const obj4 = require("PlatformUtils");
    if (obj4.isAndroid()) {
      GOOGLE = constants2.GOOGLE;
    } else {
      GOOGLE = null;
      const tmp7Result = require("PlatformUtils");
      if (tmp7Result.isIOS()) {
        GOOGLE = constants2.APPLE_ADVANCED_COMMERCE;
      }
    }
    const _JSON = JSON;
    const obj5 = { payment_gateway: GOOGLE, trigger_type: triggerType, trigger_location_stack, trigger_metadata: JSON.stringify(tmp6), trigger_uptime_app: obj.getUptimeForTrigger() };
    const HTTP = tmp7(1289).HTTP;
    const request = { url: constants.USER_OFFER_TRIGGER, body: obj5, rejectWithError: true };
    const postResult = HTTP.post(request);
    postResult.then((body) => {
      let fromServer;
      let fromServer1;
      body = body.body;
      const offer = body.offer;
      let user_trial_offer;
      if (offer != null) {
        user_trial_offer = offer.user_trial_offer;
      }
      const offer2 = body.offer;
      let user_discount_offer;
      if (offer2 != null) {
        user_discount_offer = offer2.user_discount_offer;
      }
      obj = { type: "BILLING_USER_OFFER_TRIGGER_SUCCESS", triggerType, retryAfter: body.retry_after, triggerSuccess: body.trigger_success, userTrialOffer: fromServer, userDiscountOffer: fromServer1, offerCreated: true === body.offer_created };
      fromServer = null;
      const dispatch = DispatcherDefault.dispatch;
      DispatcherDefault;
      if (null != user_trial_offer) {
        fromServer = UserTrialOfferRecord.createFromServer(user_trial_offer);
      }
      fromServer1 = null;
      if (null != user_discount_offer) {
        fromServer1 = UserDiscountOfferRecord.createFromServer(user_discount_offer);
      }
      dispatch(obj);
    });
  }
}
