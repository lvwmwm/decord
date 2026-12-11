// Module ID: 1481
// Function ID: 1482
// Name: networkAwareRetry
// Dependencies: [5, 502, 1482, 1492, 2]
// Exports: default

// Module 1481 (networkAwareRetry)
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import NetworkUtilsDefault from "NetworkUtils" /* 1482 */;
import retryAsyncDefault from "retryAsync" /* 1492 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c3, c6, closure_4, dependencyMap, importDefault;

function getCurrentUserId() {
  const _default = AuthenticationStore.default;
  return _default.getId();
}
let maxAttempts = function _waitUntilOnline() {
  let obj = _asyncToGenerator(async function(arg0, value) {
    let closure_0 = arg0;
    let closure_1 = value;
    if (c6 === 2) {
      c6 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp2 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj4 = { value, done: true };
        return obj4;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      let c5;
      try {
        let stopWaiting;
        let timerId;
        let _Promise;
        c6 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            closure_0 = closure_1;
            stopWaiting = undefined;
            timerId = undefined;
            let aborted;
            if (closure_1 != null) {
              aborted = obj7.aborted;
            }
            if (true !== aborted) {
              stopWaiting = function stopWaiting() {

              };
              const self = this;
              const self2 = this;
              const promise = new Promise((arg0) => {
                let closure_1_1 = arg0;
              });
              timerId = undefined;
              if (null != closure_0) {
                const _setTimeout = setTimeout;
                const _Math = Math;
                timerId = setTimeout(stopWaiting, Math.max(0, tmp39));
              }
              if (closure_1 != null) {
                _Promise = obj7.addEventListener("abort", stopWaiting, { once: true });
              }
              c5 = 1;
              _Promise = Promise;
              const items = [, ];
              const obj3 = NetworkUtilsDefault;
              items[0] = obj3.awaitOnline(closure_1);
              items[1] = promise;
              c3 = 2;
              c6 = 1;
              const obj6 = { value: race(items), done: false };
              return obj6;
            }
          }
        } else if (1 === tmp3) {
          c5 = 0;
          const _clearTimeout3 = clearTimeout;
          _Promise = clearTimeout(timerId);
          const obj2 = closure_0;
          const tmp14 = closure_4;
          if (closure_0 != null) {
            const removed = obj2.removeEventListener("abort", stopWaiting);
          }
          throw tmp14;
        } else if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 0;
          const _clearTimeout2 = clearTimeout;
          clearTimeout(timerId);
          _Promise = closure_0;
          if (closure_0 != null) {
            const removed1 = _Promise.removeEventListener("abort", stopWaiting);
          }
          c6 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          c5 = 0;
          const _clearTimeout = clearTimeout;
          clearTimeout(timerId);
          _Promise = closure_0;
          if (closure_0 != null) {
            const removed2 = _Promise.removeEventListener("abort", stopWaiting);
          }
        }
        c6 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      } catch (tmp28) {
        closure_4 = tmp28;
        if (0 === c5) {
          c6 = 3;
          throw tmp28;
        } else {
          c3 = 1;
        }
      }
    }
  });
  return obj(...arguments);
};
const result = size.fileFinishedImporting("modules/network/networkAwareRetry.tsx");

export default function networkAwareRetry(arg0) {
  let c2;
  let isRetryable;
  let jitter;
  let max;
  let min;
  let obj4;
  let onRetry;
  let onUserChange;
  let retryAfterMs;
  _require = arg0;
  maxAttempts = arg1;
  if (arg1 === undefined) {
    maxAttempts = {};
  }
  importDefault = undefined;
  dependencyMap = undefined;
  let str;
  let signal;
  let id;
  let tmp = maxAttempts;
  if (typeof maxAttempts === "number") {
    let obj2 = { maxAttempts };
    tmp = obj2;
  }
  maxAttempts = tmp.maxAttempts;
  let num = 3;
  if (undefined !== maxAttempts) {
    num = maxAttempts;
  }
  ({ onlineTimeoutMs: c2, onUserChange } = tmp);
  str = "throwUserChanged";
  ({ isRetryable, retryAfterMs, onRetry } = tmp);
  if (undefined !== onUserChange) {
    str = onUserChange;
  }
  signal = tmp.signal;
  id = null;
  if ("ignore" !== str) {
    const tmp4 = dependencyMap;
    const _default = require("AuthenticationStore").default;
    id = _default.getId();
  }
  const tmp5 = retryAsyncDefault;
  if (null != tmp.delayMs) {
    let obj3 = { delayMs: tmp.delayMs };
    obj4 = obj3;
  } else {
    ({ min, max, jitter } = tmp);
    if (undefined === min) {
      if (undefined === max) {
        if (undefined === jitter) {
          obj4 = {
            delayMs(arg0) {
                      return 2000 * arg0;
                    }
          };
        }
      }
    }
    const range = { min, max, jitter };
    obj4 = range;
  }
  const fn = () => closure_0();
  const obj5 = {
    maxAttempts: num,
    isRetryable,
    retryAfterMs,
    onRetry,
    signal,
    beforeRetry() {
      return closure_1(...arguments);
    }
  };
  const merged = Object.assign(obj4);
  importDefault = str(function*(arg0, value) {
    let v3;
    function waitUntilOnline() {
      return closure_1_5(...arguments);
    }
    closure_0 = arg0;
    if (signal === 2) {
      signal = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        signal = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            signal = 3;
            throw value;
          } else if (arg0 === 2) {
            signal = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_2 = tmp;
            closure_1 = tmp2;
            let tmp17Result = c2;
            if (typeof c2 === "function") {
              tmp17Result = tmp17();
            }
            c3 = 1;
            signal = 1;
            const obj4 = { value: waitUntilOnline(tmp17Result, signal), done: false };
            return obj4;
          }
        } else if (arg0 === 1) {
          signal = 3;
          throw value;
        } else if (arg0 === 2) {
          signal = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          let aborted;
          if (closure_130_4 != null) {
            aborted = closure_130_4.aborted;
          }
          if (true !== aborted) {
            if ("ignore" !== closure_130_3) {
              if (closure_130_5 !== signal()) {
                let error;
                if ("throwLastError" === closure_130_3) {
                  error = closure_0;
                } else {
                  const _Error = Error;
                  const self = this;
                  const self2 = this;
                  error = new Error("User changed.");
                }
                throw error;
              }
            }
          }
          signal = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp20) {
        signal = 3;
        throw tmp20;
      }
    }
  });
  return tmp5(fn, obj5);
};
