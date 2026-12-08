// Module ID: 8035
// Function ID: 8036
// Name: AgeVerificationRateLimit
// Dependencies: [19, 1287, 1113, 3564, 572, 2]
// Exports: clearAgeVerificationRateLimit, getRateLimitRetryAfterSeconds, getRateLimitToastMessage, setAgeVerificationRateLimited, useIsAgeVerificationRateLimited

// Module 8035 (AgeVerificationRateLimit)
import DispatcherDefault from "Dispatcher" /* 572 */;
import intl2 from "intl" /* 1113 */;
import HTTPUtils from "HTTPUtils" /* 1287 */;
import _modDef3564 from "module_3564" /* 3564 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const f93942 = (fn) => fn();
const f93943 = (item) => {
  const obj = closure_1_1(closure_1_2[4]);
  return obj.unsubscribe(item, closure_1_9);
};
function notify() {
  const item = set.forEach(f93942);
}
function handleForeground() {
  let tmp2 = 0 === c4;
  if (!tmp2) {
    const _Date = Date;
    tmp2 = tmp > Date.now();
  }
  let flag = !tmp2;
  if (flag) {
    c4 = 0;
    if (null != c5) {
      const _clearTimeout = clearTimeout;
      clearTimeout(c5);
      c5 = null;
    }
    const item = closure_7.forEach(f93943);
    flag = true;
  }
  if (flag) {
    const item1 = set.forEach(f93942);
  }
}
function isAgeVerificationRateLimited() {
  let tmp2 = 0 === c4;
  if (!tmp2) {
    const _Date = Date;
    tmp2 = tmp > Date.now();
  }
  let flag = !tmp2;
  if (flag) {
    c4 = 0;
    if (null != c5) {
      const _clearTimeout = clearTimeout;
      clearTimeout(c5);
      c5 = null;
    }
    const item = closure_7.forEach(f93943);
    flag = true;
  }
  if (flag) {
    const _queueMicrotask = queueMicrotask;
    queueMicrotask(notify);
  }
  return c4 > Date.now();
}
function subscribe(arg0) {
  let closure_0 = arg0;
  set.add(arg0);
  return () => {
    set.delete(closure_0);
  };
}
let c4 = 0;
let c5 = null;
const set = new Set();
let closure_7 = ["WINDOW_FOCUS", "WINDOW_VISIBILITY_CHANGE", "APP_STATE_UPDATE"];
const result = size.fileFinishedImporting("modules/age_assurance/AgeVerificationRateLimit.tsx");

export function getRateLimitRetryAfterSeconds(arg0) {
  let obj = arg0;
  if (arg0 == null) {
    obj = {};
  }
  let tmp3 = null;
  if (429 === obj.status) {
    const obj2 = HTTPUtils;
    let parseRetryAfterResult = obj2.parseRetryAfter(tmp, tmp2);
    if (parseRetryAfterResult == null) {
      parseRetryAfterResult = null;
    }
    tmp3 = parseRetryAfterResult;
  }
  return tmp3;
}
export function getRateLimitToastMessage() {
  const intl = intl2.intl;
  return intl.formatToPlainString(_modDef3564.XtOb8Q, {});
}
export { isAgeVerificationRateLimited };
export function setAgeVerificationRateLimited(c2) {
  let closure_5;
  let timeout;
  let tmp2;
  const f93944 = () => {
    let timeout = null;
    let tmp2 = 0 === c4;
    if (!tmp2) {
      const _Date = Date;
      tmp2 = tmp > Date.now();
    }
    let flag = !tmp2;
    if (flag) {
      c4 = 0;
      if (null != timeout) {
        const _clearTimeout = clearTimeout;
        clearTimeout(timeout);
        timeout = null;
      }
      const item = closure_1_7.forEach(f93943);
      flag = true;
    }
    if (flag) {
      const item1 = set.forEach(f93942);
    } else if (0 !== c4) {
      if (null != timeout) {
        const _clearTimeout2 = clearTimeout;
        clearTimeout(timeout);
      }
      const _setTimeout = setTimeout;
      const _Math = Math;
      const _Date2 = Date;
      timeout = setTimeout(f93944, Math.max(0, c4 - Date.now()));
    }
  };
  const sum = Date.now() + 1000 * c2;
  if (sum > c4) {
    c4 = sum;
    if (null != timeout) {
      let _clearTimeout = clearTimeout;
      clearTimeout(timeout);
    }
    let _setTimeout = setTimeout;
    let _Math = Math;
    let _Date = Date;
    timeout = setTimeout(f93944, Math.max(0, c4 - Date.now()));
    if (0 === tmp2) {
      let item = closure_7.forEach((item) => {
        const obj = DispatcherDefault;
        return obj.subscribe(item, handleForeground);
      });
    }
    let item1 = set.forEach(f93942);
  }
}
export function clearAgeVerificationRateLimit() {
  let tmp2 = 0 === c4;
  if (!tmp2) {
    const _Date = Date;
    tmp2 = tmp > Date.now();
  }
  let flag = !tmp2;
  if (flag) {
    c4 = 0;
    if (null != c5) {
      const _clearTimeout = clearTimeout;
      clearTimeout(c5);
      c5 = null;
    }
    const item = closure_7.forEach(f93943);
    flag = true;
  }
  if (flag) {
    const _queueMicrotask = queueMicrotask;
    queueMicrotask(notify);
  }
  c4 = 0;
  const tmp14 = c4 > Date.now();
  if (null != c5) {
    const _clearTimeout2 = clearTimeout;
    clearTimeout(c5);
    c5 = null;
  }
  const item1 = closure_7.forEach(f93943);
  if (tmp14) {
    const item2 = set.forEach(f93942);
  }
}
export function useIsAgeVerificationRateLimited() {
  return react.useSyncExternalStore(subscribe, isAgeVerificationRateLimited);
}
