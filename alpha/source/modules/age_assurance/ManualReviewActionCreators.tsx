// Module ID: 8242
// Function ID: 8243
// Name: ManualReviewActionCreators
// Dependencies: [5, 502, 1071, 8005, 1088, 1287, 572, 8039, 8034, 8010, 2]
// Exports: handleManualReviewCta, invalidateAgeVerificationCaches, invalidateManualReviewCache

// Module 8242 (ManualReviewActionCreators)
import DispatcherDefault from "Dispatcher" /* 572 */;
import Constants from "Constants" /* 1071 */;
import DurationsDefault from "Durations" /* 1088 */;
import HTTPUtils from "HTTPUtils" /* 1287 */;
import Constants2 from "Constants" /* 8005 */;
import SafetyHubUtils from "SafetyHubUtils" /* 8039 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import size from "module_2" /* 2 */;

let c4, c5, closure_2, suspendedUserToken;

let obj = function _requestManualReview() {
  let constants;
  obj = _asyncToGenerator(async () => {
    let c0;
    let c1;
    const HTTP = HTTPUtils.HTTP;
    const obj4 = { url: constants.AGE_VERIFICATION_MANUAL_REVIEW, rejectWithError: true, failImmediatelyWhenRateLimited: true };
    await HTTP.post(obj4);
    return arg1.body;
  });
  return obj(...arguments);
};
obj = function _requestManualReviewSuspendedUser() {
  let constants;
  obj = _asyncToGenerator(async () => {
    let c0;
    let c1;
    let obj4;
    suspendedUserToken = suspendedUserToken.getSuspendedUserToken();
    const HTTP = HTTPUtils.HTTP;
    const request = { url: constants.AGE_VERIFICATION_SUSPENDED_MANUAL_REVIEW, body: obj4, rejectWithError: true, failImmediatelyWhenRateLimited: true };
    obj4 = { token: suspendedUserToken };
    await HTTP.post(request);
    return arg1.body;
  });
  return obj(...arguments);
};
obj = function _handleManualReviewCta() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let tmp;
    function requestManualReviewSuspendedUser() {
      return closure_1_10(...arguments);
    }
    function requestManualReview() {
      return closure_1_9(...arguments);
    }
    if (c5 === 2) {
      c5 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj5 = { value, done: true };
        return obj5;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      let c3;
      try {
        let closure_0;
        c5 = 2;
        if (0 === c4) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj6 = { value, done: true };
            return obj6;
          } else {
            let closure_1 = tmp;
            closure_0 = undefined;
            const tmp57 = c11;
            if (!tmp57) {
              c11 = true;
              c3 = 2;
              closure_0 = closure_2_12;
              let tmp19 = null == closure_0;
              if (!tmp19) {
                const _Date2 = Date;
                tmp19 = Date.now() - closure_2_13 >= MINUTE;
              }
              if (tmp19) {
                let tmp48;
                const obj9 = SafetyHubUtils;
                if (obj9.isCurrentUserSuspended()) {
                  tmp48 = requestManualReviewSuspendedUser();
                } else {
                  tmp48 = requestManualReview();
                }
                c4 = 3;
                c5 = 1;
                const obj8 = { value: tmp48, done: false };
                return obj8;
              } else if (closure_0.status === constants2.SUBMITTED) {
                const obj7 = closure_129_1(closure_129_2[8]);
                const result = obj7.showManualReviewPendingModal();
                c3 = 0;
                c11 = false;
                c5 = 3;
                const obj10 = { value: undefined, done: true };
                return obj10;
              } else if (closure_0.status === constants2.DECIDED_TEEN) {
                const obj11 = { teenAgeRange: closure_0.teen_age_range, decidedPassed: true === closure_0.decided_passed };
                const obj4 = closure_129_1(closure_129_2[8]);
                const result1 = obj4.showManualReviewDecidedTeenModal(obj11);
                c3 = 0;
                c11 = false;
                c5 = 3;
                const obj12 = { value: undefined, done: true };
                return obj12;
              } else {
                const obj3 = closure_129_1(closure_129_2[8]);
                const result2 = obj3.showManualReviewWebview(closure_0.verification_webview_url, () => {
                  obj = closure_1_0(closure_1_2[7]);
                  const tmp = closure_1_2;
                  if (obj.isCurrentUserSuspended()) {
                    c12 = null;
                    const obj2 = closure_1_1(tmp[6]);
                    obj2.dispatch({ type: "AGE_VERIFICATION_METHODS_V2_INVALIDATE" });
                  }
                });
                c3 = 1;
              }
            }
            c5 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } else if (1 === c4) {
          c3 = 0;
          c11 = false;
          throw closure_2;
        } else if (2 === c4) {
          c3 = 1;
          let obj2 = closure_129_1(closure_129_2[9]);
          obj2.showFailedToast(constants.AGE_VERIFICATION_ERROR);
        } else if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 0;
          c11 = false;
          c5 = 3;
          obj = { value, done: true };
          return obj;
        } else {
          closure_0 = value;
          let closure_12 = closure_0;
          const _Date = Date;
          let closure_13 = Date.now();
        }
        c3 = 0;
        c11 = false;
      } catch (tmp49) {
        closure_2 = tmp49;
        if (0 === c3) {
          c5 = 3;
          throw tmp49;
        } else if (1 === tmp51) {
          c4 = 1;
        } else {
          c4 = 2;
        }
      }
    }
  });
  return obj(...arguments);
};
const Endpoints = Constants.Endpoints;
const SafetyToastType = Constants2.SafetyToastType;
obj = { IN_PROGRESS: "in_progress", SUBMITTED: "submitted", DECIDED_TEEN: "decided_teen" };
const MINUTE = DurationsDefault.Millis.MINUTE;
let c11 = false;
let c12 = null;
let c13 = 0;
let result = size.fileFinishedImporting("modules/age_assurance/ManualReviewActionCreators.tsx");

export const ManualReviewStatus = obj;
export function invalidateManualReviewCache() {
  c12 = null;
}
export function invalidateAgeVerificationCaches() {
  c12 = null;
  obj = DispatcherDefault;
  obj.dispatch({ type: "AGE_VERIFICATION_METHODS_V2_INVALIDATE" });
}
export function handleManualReviewCta() {
  return obj(...arguments);
}
