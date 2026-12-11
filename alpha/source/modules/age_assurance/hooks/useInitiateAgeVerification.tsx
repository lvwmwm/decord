// Module ID: 8089
// Function ID: 8090
// Name: useInitiateAgeVerification
// Dependencies: [5, 32, 19, 1389, 1071, 8005, 8010, 8090, 504, 572, 8034, 8091, 8038, 2]
// Exports: useInitiateAgeVerification, useInitiateAgeVerificationV2

// Module 8089 (useInitiateAgeVerification)
import DispatcherDefault from "Dispatcher" /* 572 */;
import Constants from "Constants" /* 1071 */;
import Constants2 from "Constants" /* 8005 */;
import SafetyToastsActionCreatorsDefault from "SafetyToastsActionCreators" /* 8010 */;
import AgeVerificationURLActionCreators from "AgeVerificationURLActionCreators" /* 8038 */;
import AgeVerificationRateLimit from "AgeVerificationRateLimit" /* 8090 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import UserStore from "UserStore" /* 1389 */;
import size from "module_2" /* 2 */;

let v2;

function showRateLimitedToast() {
  const showFailedToast = SafetyToastsActionCreatorsDefault.showFailedToast;
  const AGE_VERIFICATION_ERROR = SafetyToastType.AGE_VERIFICATION_ERROR;
  SafetyToastsActionCreatorsDefault;
  const obj = AgeVerificationRateLimit;
  showFailedToast(AGE_VERIFICATION_ERROR, obj.getRateLimitToastMessage());
}
function useAgeVerificationRunner(onComplete) {
  let closure_4;
  let first;
  onComplete = onComplete.onComplete;
  let entryPoint = onComplete.entryPoint;
  let flag = onComplete.shouldShowExpressiveModal;
  if (flag === undefined) {
    flag = false;
  }
  const onMethodUnavailable = onComplete.onMethodUnavailable;
  _slicedToArray = undefined;
  let current;
  let callback;
  let obj = current;
  [first, _slicedToArray] = current.useState(false);
  let obj2 = onComplete(flag[7]);
  const isAgeVerificationRateLimited = obj2.useIsAgeVerificationRateLimited();
  const obj3 = onComplete(flag[8]);
  const items = [callback];
  const stateFromStores = obj3.useStateFromStores(items, () => callback.getCurrentUser());
  let prop;
  const useRef = current.useRef;
  if (stateFromStores != null) {
    prop = stateFromStores.ageVerificationStatus;
  }
  current = useRef(prop).current;
  const items1 = [current];
  callback = obj.useCallback(() => {
    const obj = DispatcherDefault;
    const obj2 = { type: "CLOSE_AGE_VERIFICATION_MODAL", status: current };
    obj.dispatch(obj2);
  }, items1);
  const useCallback = obj.useCallback;
  let closure_0 = onMethodUnavailable((onComplete, entryPoint) => {
    let closure_3;
    let c6 = 0;
    let c7 = 0;
    let c5 = 0;
    return (function*(arg0, value) {
      let externalWindow;
      if (c7 === 2) {
        c7 = 3;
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
          let c2;
          c7 = 2;
          if (0 === v2) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              return { value, done: true };
            } else {
              onComplete = entryPoint;
              entryPoint = undefined;
              c2 = undefined;
              const obj11 = onComplete(true[7]);
              result = obj11.isAgeVerificationRateLimited();
              const tmp92 = onComplete;
              if (result) {
                closure_2_9();
              } else {
                tmp80(true);
                c5 = 2;
                const obj7 = closure_2_1(true[9]);
                obj7.dispatch({ type: "INITIATE_AGE_VERIFICATION" });
                result = tmp92();
                v2 = 3;
                c7 = 1;
                return { value: result, done: false };
              }
            }
          } else if (1 === v2) {
            c5 = 0;
            result = tmp80(false);
            throw tmp80;
          } else {
            if (2 === v2) {
              c5 = 1;
              v2();
              const obj4 = onComplete(true[7]);
              result = obj4.getRateLimitRetryAfterSeconds(tmp);
              c2 = result;
              if (null != c2) {
                result = onComplete(flag[11]);
                if (result.isAgeVerificationRateLimitUxEnabled("age_verification_rate_limit")) {
                  const obj6 = onComplete(true[7]);
                  result = obj6.setAgeVerificationRateLimited(c2);
                  closure_2_9();
                }
              }
              if (null != tmp80) {
                result = undefined;
                if (tmp80 != null) {
                  const body = tmp.body;
                  if (body != null) {
                    result = body.code;
                  }
                }
                if (result === constants.AGE_VERIFICATION_METHOD_UNAVAILABLE) {
                  const obj5 = closure_2_1(true[6]);
                  result = obj5.showFailedToast(constants2.AGE_VERIFICATION_METHOD_UNAVAILABLE);
                  tmp80();
                }
              }
              result = closure_2_1(true[6]).showFailedToast;
              closure_2_1(true[6]);
              result(constants2.AGE_VERIFICATION_ERROR);
            } else if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 0;
              tmp80(false);
              c7 = 3;
              return { value, done: true };
            } else {
              entryPoint = value;
              result = closure_2_1(true[10]).showAgeVerification;
              let method;
              closure_2_1(true[10]);
              if (onComplete != null) {
                method = onComplete.method;
              }
              const obj = { method, externalWindow, webviewUrl: entryPoint.verification_webview_url, verificationRequestId: entryPoint.verification_request_id, verificationVendorName: entryPoint.verification_vendor_name, incodeParameters: entryPoint.incode_parameters, onComplete, onClose: v2, onCancel: v2, entryPoint, shouldShowExpressiveModal: result };
              externalWindow = undefined;
              if (onComplete != null) {
                externalWindow = onComplete.externalWindow;
              }
              if (false === result(obj)) {
                const obj2 = closure_2_1(true[6]);
                result = obj2.showFailedToast(constants2.AGE_VERIFICATION_ERROR);
                v2();
              }
              c5 = 1;
            }
            c5 = 0;
            tmp80(false);
          }
          c7 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        } catch (tmp80) {
          if (0 === c5) {
            c7 = 3;
            throw tmp80;
          } else if (1 === tmp82) {
            v2 = 1;
          } else {
            v2 = 2;
          }
        }
      }
    })();
  });
  const items2 = [onComplete, callback, flag, entryPoint, onMethodUnavailable];
  let obj4 = {
    loading: first,
    rateLimited: isAgeVerificationRateLimited,
    startVerification: useCallback(function() {
      return closure_0(...arguments);
    }, items2)
  };
  return obj4;
}
let _slicedToArray = _slicedToArray_mod;
const AbortCodes = Constants.AbortCodes;
const SafetyToastType = Constants2.SafetyToastType;
let result = size.fileFinishedImporting("modules/age_assurance/hooks/useInitiateAgeVerification.tsx");

export function useInitiateAgeVerification(shouldShowExpressiveModal) {
  let entryPoint;
  let items;
  let onComplete;
  let flag = shouldShowExpressiveModal.shouldShowExpressiveModal;
  ({ onComplete, entryPoint } = shouldShowExpressiveModal);
  if (flag === undefined) {
    flag = false;
  }
  let classificationId = shouldShowExpressiveModal.classificationId;
  if (classificationId === undefined) {
    classificationId = null;
  }
  const tmp2 = useAgeVerificationRunner({ onComplete, entryPoint, shouldShowExpressiveModal: flag });
  let startVerification = tmp2.startVerification;
  let obj = {
    loading: tmp2.loading,
    rateLimited: tmp2.rateLimited,
    initiateAgeVerification: react.useCallback((method, vendor) => {
      startVerification = vendor;
      return startVerification(() => {
        const obj = { method, classificationId, vendor };
        const requestAgeVerification = AgeVerificationURLActionCreators.requestAgeVerification;
        AgeVerificationURLActionCreators;
        return requestAgeVerification(obj);
      });
    }, items)
  };
  items = [startVerification, classificationId];
  return obj;
}
export function useInitiateAgeVerificationV2(onComplete) {
  let items;
  let obj = { onComplete: onComplete.onComplete, entryPoint: onComplete.entryPoint, shouldShowExpressiveModal: true, onMethodUnavailable: onComplete.onMethodUnavailable };
  const tmp = useAgeVerificationRunner(obj);
  const startVerification = tmp.startVerification;
  const obj2 = {
    loading: tmp.loading,
    rateLimited: tmp.rateLimited,
    initiateAgeVerificationV2: react.useCallback((arg0) => {
      let closure_0 = arg0;
      return startVerification(() => {
        const obj = startVerification(closure_2_2[12]);
        return obj.requestAgeVerificationV2(closure_0.method, closure_0.vendor);
      }, arg0);
    }, items)
  };
  items = [startVerification];
  return obj2;
}
