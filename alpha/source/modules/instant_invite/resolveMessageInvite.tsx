// Module ID: 20393
// Function ID: 20394
// Name: resolveMessageInvite
// Dependencies: [32, 5, 5860, 1071, 3, 15128, 5861, 510, 7983, 13048, 2]
// Exports: default, isMessageInviteBudgetSpent, watchMessageInvite

// Module 20393 (resolveMessageInvite)
import LoggerDefault from "Logger" /* 3 */;
import Storage2 from "Storage" /* 510 */;
import Constants from "Constants" /* 1071 */;
import InviteCodeUtils from "InviteCodeUtils" /* 5861 */;
import inviteLookupCooldown from "inviteLookupCooldown" /* 15128 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import InviteStore from "InviteStore" /* 5860 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c3, closure_1_3, closure_3, closure_4, items;

function scheduleBudgetNotification() {
  let timeout;
  if (null == timeout) {
    if (0 !== set1.size) {
      let tmp7 = getRecentFailedLookups;
      const arr = getRecentFailedLookups();
      let tmp8 = c8;
      if (c8 - arr.length - map.size > 0) {
        let num = 0;
        if (arr.length >= tmp8) {
          num = arr[0] + c9;
        }
        const _Math = Math;
        let tmp3 = require;
        let tmp4 = dependencyMap;
        obj = inviteLookupCooldown;
        const _Date = Date;
        const _setTimeout = setTimeout;
        const _Math2 = Math;
        const _Math3 = Math;
        const maxResult = max(obj.getInviteLookupRetryAt(), num);
        timeout = setTimeout(() => {
          c3 = undefined;
          const timestamp = Date.now();
          obj = require("inviteLookupCooldown");
          if (timestamp < obj.getInviteLookupRetryAt()) {
            scheduleBudgetNotification();
          } else {
            let diff = closure_1_8 - getRecentFailedLookups().length - size.size;
            for (const item10014 of set) {
              let tmp3 = item10014;
              if (diff <= 0) {
                obj2.return();
                break;
              } else {
                diff = diff - 1;
                let deleteResult = set.delete(tmp3);
                let tmp3Result = tmp3();
                continue;
              }
              let tmp13 = scheduleBudgetNotification();
            }
          }
        }, Math.min(2147483647, Math.max(0, maxResult - Date.now())));
      }
    }
  }
}
function removeBudgetListener(arg0) {
  set1.delete(arg0);
  const tmp2 = 0 === set1.size && null != c3;
  if (tmp2) {
    const _clearTimeout = clearTimeout;
    clearTimeout(c3);
    c3 = undefined;
  }
}
function getRecentFailedLookups() {
  const diff = Date.now() - c9;
  const tmp3 = map2[Symbol.iterator]();
  while (tmp3 !== undefined) {
    let tmp6 = _slicedToArray(tmp4, 2);
    let first = tmp6[0];
    if (tmp6[1] <= diff) {
      let deleteResult = map2.delete(first);
    }
    continue;
  }
  if (null == closure_12) {
    let sorted;
    const Storage = Storage2.Storage;
    const value = Storage.get(MessageInviteFailedLookups);
    const _Array = Array;
    if (Array.isArray(value)) {
      const found = value.filter((item) => {
        let isFiniteResult = typeof item === "number";
        if (typeof item === "number") {
          const _Number = Number;
          isFiniteResult = Number.isFinite(item);
        }
        if (isFiniteResult) {
          isFiniteResult = item > diff;
        }
        return isFiniteResult;
      });
      sorted = found.sort((arg0, arg1) => arg0 - arg1);
    } else {
      sorted = [];
    }
    closure_12 = sorted;
  } else if (closure_12.length > 0) {
    if (closure_12[0] <= diff) {
      let num2 = 1;
      if (1 < closure_12.length) {
        let num = 1;
        num2 = 1;
        if (closure_12[1] <= diff) {
          const sum = num + 1;
          num2 = sum;
          while (sum < closure_12.length) {
            num = sum;
            num2 = sum;
            if (closure_12[sum] > diff) {
              break;
            }
          }
        }
      }
      closure_12 = closure_12.slice(num2);
    }
  }
  return closure_12;
}
function getLookupConsumer(arg0) {
  const value = map1.get(arg0);
  if (null != value) {
    for (const item10010 of value) {
      let signal = item10010.signal;
      let aborted;
      let tmp4 = item10010;
      if (signal != null) {
        aborted = signal.aborted;
      }
      if (aborted) {
        continue;
      } else {
        obj.return();
        return tmp4;
      }
    }
  }
}
function addLookupConsumer(arg0, signal) {
  let closure_0 = arg0;
  let closure_1 = signal;
  function cancelOrphanedLookup() {
    const get = map.get;
    obj = closure_0(set[6]);
    const value = get(obj.parseInviteCodeFromInviteKey(closure_0));
    let inviteKey;
    if (value != null) {
      inviteKey = value.inviteKey;
    }
    const tmp4 = inviteKey !== tmp || value.controller.signal.aborted || null != getLookupConsumer(tmp);
    if (!tmp4) {
      const controller = value.controller;
      controller.abort();
    }
  }
  set = map1.get(arg0);
  obj = map1;
  if (set == null) {
    const _Set = Set;
    const self = this;
    const self2 = this;
    set = new Set();
  }
  const result = obj.set(arg0, set);
  set.add(signal);
  signal = signal.signal;
  if (signal != null) {
    const listener = signal.addEventListener("abort", cancelOrphanedLookup, { once: true });
  }
  return () => {
    const signal = obj.signal;
    const tmp = obj;
    if (signal != null) {
      const removed = signal.removeEventListener("abort", cancelOrphanedLookup);
    }
    set.delete(tmp);
    if (0 === set.size) {
      set.delete(closure_0);
    }
    const get = map.get;
    obj = closure_0(set[6]);
    const value = get(obj.parseInviteCodeFromInviteKey(closure_0));
    let inviteKey;
    if (value != null) {
      inviteKey = value.inviteKey;
    }
    const tmp11 = inviteKey !== tmp8 || value.controller.signal.aborted || null != getLookupConsumer(tmp8);
    if (!tmp11) {
      const controller = value.controller;
      controller.abort();
    }
  };
}
function wakeLookupWaiters() {
  if (0 !== set.size) {
    const length = getRecentFailedLookups().length;
    let diff = c8 - length - map.size;
    const _Date = Date;
    const timestamp = Date.now();
    const _Set = Set;
    const self = this;
    const self2 = this;
    const obj3 = inviteLookupCooldown;
    const tmp32 = timestamp < obj3.getInviteLookupRetryAt();
    set = new Set();
    const iter = set[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      obj = nextResult;
      let obj2 = InviteCodeUtils;
      let result = obj2.parseInviteCodeFromInviteKey(nextResult.inviteKey);
      if (null == InviteStore.getInvite(nextResult.inviteKey)) {
        if (!map2.has(result)) {
          if (length < c8) {
            if (!tmp32) {
              let tmp13 = diff > 0;
              if (tmp13) {
                tmp13 = !map.has(result);
              }
              if (tmp13) {
                tmp13 = !set.has(result);
              }
              if (tmp13) {
                diff = diff - 1;
                let addResult = set.add(result);
                let finishResult = obj.finish();
              }
            }
            continue;
          }
        }
      }
      let finishResult1 = obj.finish();
    }
  }
}
function hasPendingLookup(inviteKey) {
  const get = map.get;
  obj = InviteCodeUtils;
  const value = get(obj.parseInviteCodeFromInviteKey(inviteKey));
  inviteKey = undefined;
  if (value != null) {
    inviteKey = value.inviteKey;
  }
  return inviteKey === inviteKey && !value.controller.signal.aborted;
}
function notifyPendingLookup(inviteKey) {
  const value = map1.get(inviteKey);
  if (null != value) {
    const iter = value[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      obj = nextResult;
      let tmp6 = null == nextResult.onPendingChange;
      if (!tmp6) {
        let signal = obj.signal;
        let aborted;
        if (signal != null) {
          aborted = signal.aborted;
        }
        tmp6 = aborted;
      }
      if (!tmp6) {
        let onPendingChangeResult = obj.onPendingChange(hasPendingLookup(inviteKey));
      }
      continue;
    }
  }
}
function isMessageInviteLookupPending(inviteKey) {
  const get = map.get;
  obj = InviteCodeUtils;
  const value = get(obj.parseInviteCodeFromInviteKey(inviteKey));
  inviteKey = undefined;
  if (value != null) {
    inviteKey = value.inviteKey;
  }
  const tmp5 = inviteKey === inviteKey && !value.controller.signal.aborted;
  if (tmp5) {
    return true;
  } else {
    const tmpResult = InviteCodeUtils;
    const result = tmpResult.parseInviteCodeFromInviteKey(inviteKey);
    const length = getRecentFailedLookups().length;
    const hasItem = map2.has(result);
    let tmp10 = !hasItem && length < c8;
    if (tmp10) {
      const _Date = Date;
      const timestamp = Date.now();
      const tmpResult2 = inviteLookupCooldown;
      tmp10 = timestamp >= tmpResult2.getInviteLookupRetryAt();
    }
    return tmp10;
  }
}
function tryReserve(arg0, arg1, aborted) {
  let closure_0;
  const f122078 = (fn) => {
    inviteKey = fn;
    function abort() {
      set.delete(obj);
      if (closure_1 != null) {
        const removed = obj.removeEventListener("abort", abort);
      }
      fn(false);
    }
    obj = {
      inviteKey,
      finish() {
        set.delete(obj);
        if (closure_1 != null) {
          const removed = obj.removeEventListener("abort", abort);
        }
        fn(true);
      }
    };
    aborted = undefined;
    if (obj != null) {
      aborted = obj2.aborted;
    }
    if (aborted) {
      fn(false);
    } else {
      set.add(obj);
      if (obj != null) {
        const listener = obj2.addEventListener("abort", abort, { once: true });
      }
    }
  };
  aborted = undefined;
  if (aborted != null) {
    aborted = aborted.aborted;
  }
  if (aborted) {
    return "blocked";
  } else {
    const value = map.get(arg0);
    let aborted1;
    const tmp3 = map;
    if (value != null) {
      aborted1 = value.controller.signal.aborted;
    }
    if (!aborted1) {
      if (null != InviteStore.getInvite(arg1)) {
        const str = "cached";
        return "cached";
      }
    }
    const length = getRecentFailedLookups().length;
    let str3 = "blocked";
    if (!map2.has(arg0)) {
      str3 = "blocked";
      if (length < c8) {
        const _Date = Date;
        const timestamp = Date.now();
        obj = require("inviteLookupCooldown");
        str3 = "blocked";
        if (timestamp >= obj.getInviteLookupRetryAt()) {
          let str4;
          if (null != value) {
            _require = arg1;
            let closure_1 = aborted;
            const self3 = this;
            const self4 = this;
            str4 = new Promise(f122078);
          } else {
            str4 = "reserved";
            if (length + tmp3.size >= tmp10) {
              _require = arg1;
              closure_1 = aborted;
              const self = this;
              const self2 = this;
              str4 = new Promise(f122078);
            }
          }
          str3 = str4;
        }
      }
    }
    return str3;
  }
}
let obj = function _resolveMessageInvite() {
  obj = _asyncToGenerator(async (arg0, extraOptions, signal) => {
    let closure_0 = arg0;
    let c4 = 0;
    let c7 = 0;
    let c6 = 0;
    return (async (arg0, value, arg2) => {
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
          c7 = 2;
          if (0 === c4) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              return { value, done: true };
            } else {
              closure_3 = tmp;
              closure_0 = undefined;
              const obj4 = { signal, extraOptions };
              closure_0 = addLookupConsumer(closure_0, obj4);
              c6 = 1;
              c4 = 2;
              c7 = 1;
              const obj5 = { value: resolveWithReservation(closure_0, signal), done: false };
              return obj5;
            }
          } else if (1 === tmp4) {
            c6 = 0;
            closure_0();
            throw closure_5;
          } else if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 0;
            closure_0();
            c7 = 3;
            return { value, done: true };
          } else {
            c6 = 0;
            closure_0();
            c7 = 3;
            return { value, done: true };
          }
        } catch (tmp21) {
          closure_5 = tmp21;
          if (0 === c6) {
            c7 = 3;
            throw tmp21;
          } else {
            c4 = 1;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
function resolveWithReservation() {
  return obj(...arguments);
}
obj = function _resolveWithReservation() {
  obj = _asyncToGenerator(async (inviteKey, arg1) => {
    let closure_1 = arg1;
    let c6 = 0;
    let c7 = 0;
    let c5 = 0;
    return (async function(arg0, value) {
      let abortController;
      let obj11;
      let tmp3;
      if (c7 === 2) {
        c7 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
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
          let obj5;
          let c2;
          c7 = 2;
          const tmp4 = c6;
          if (0 === c6) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_2 = tmp4;
              obj5 = undefined;
              let closure_5;
              const obj9 = require("InviteCodeUtils");
              let result = obj9.parseInviteCodeFromInviteKey(inviteKey);
              c2 = result;
              value = tryReserve(result, inviteKey, closure_1);
              if (!(value instanceof Promise)) {
                if ("reserved" !== value) {
                  c7 = 3;
                  let obj4 = { value: "cached" === value, done: true };
                  return obj4;
                } else {
                  obj5 = { controller: abortController, inviteKey };
                  const _AbortController = AbortController;
                  const self = this;
                  const self2 = this;
                  abortController = new AbortController();
                  const result1 = closure_131_13.set(c2, obj5);
                  closure_131_25(inviteKey);
                  c5 = 2;
                  closure_5 = (() => {
                    let constants;
                    let closure_0 = closure_1_5(function*() {
                      let tmp2;
                      function recordFailedLookup() {
                        const arr = closure_1_20();
                        const timestamp = Date.now();
                        items = [];
                        items[HermesBuiltin.arraySpread(items, arr, 0)] = timestamp;
                        const tmp3 = arr.length > 0 && timestamp < arr[arr.length - 1];
                        if (tmp3) {
                          const sorted = items.sort((arg0, arg1) => arg0 - arg1);
                        }
                        const Storage = closure_1_0(closure_1_2[7]).Storage;
                        const result = Storage.set(closure_1_10, items);
                      }
                      const tmp48 = closure_2_21(tmp2);
                      if (null == tmp48) {
                        return false;
                      }
                      if (null != closure_2_6.getInvite(tmp2)) {
                        return true;
                      }
                      const _Date2 = Date;
                      let timestamp = Date.now();
                      const obj6 = tmp2(closure_2_2[5]);
                      const tmp55 = closure_2_2;
                      if (timestamp < obj6.getInviteLookupRetryAt()) {
                        return false;
                      }
                      const obj4 = { signal: controller.controller.signal, failImmediatelyWhenRateLimited: true };
                      const resolveInvite = closure_2_1(tmp55[8]).resolveInvite;
                      const tmp23 = closure_2_1(tmp55[8]);
                      const merged = Object.assign(tmp48.extraOptions);
                      tmp2 = yield resolveInvite(tmp2, undefined, obj4);
                      let invite = tmp2.invite;
                      const status = tmp2.status;
                      const rateLimitedLocally = tmp2.rateLimitedLocally;
                      if (tmp2.cancelled) {
                        return false;
                      }
                      if (null == invite) {
                        const tmp38 = rateLimitedLocally;
                        if (!tmp38) {
                          if (null != status) {
                            if (0 !== status) {
                              recordFailedLookup();
                              invite = closure_2_6.getInvite(tmp2);
                              let state;
                              if (invite != null) {
                                state = invite.state;
                              }
                              const tmp13 = 404 !== status && state !== constants.BANNED;
                              if (!tmp13) {
                                const _Date = Date;
                                let result = closure_2_15.set(c2, Date.now());
                              }
                            }
                          }
                        }
                      }
                      return true;
                    });
                    return function lookup() {
                      return closure_0(...arguments);
                    };
                  })();
                  c6 = 4;
                  c7 = 1;
                  let obj6 = { value: obj11.queueMessageInviteFetch(closure_5, obj5.controller.signal, false), done: false };
                  obj11 = closure_131_0(closure_131_2[9]);
                  return obj6;
                }
              }
            }
          } else if (1 === tmp4) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              return { value, done: true };
            } else if (value) {
              const tmp67 = closure_131_27(c2, inviteKey, closure_1);
              value = tmp67;
              const tmp68 = "blocked" !== tmp67 && "cached" !== value;
              if (!tmp68) {
                closure_131_23();
                closure_131_18();
              }
            } else {
              c7 = 3;
              return { value: false, done: true };
            }
          } else if (2 === tmp4) {
            let tmp48 = value;
            c5 = 0;
            closure_131_13.delete(c2);
            let tmp55 = inviteKey;
            closure_131_25(inviteKey);
            closure_131_23();
            closure_131_18();
            throw closure_4;
          } else if (3 === tmp4) {
            c5 = 1;
            let closure_6 = closure_4;
            if (obj5.controller.signal.aborted) {
              c5 = 0;
              let tmp38 = c2;
              closure_131_13.delete(c2);
              closure_131_25(inviteKey);
              closure_131_23();
              closure_131_18();
              c7 = 3;
              return { value: false, done: true };
            } else {
              throw closure_6;
            }
          } else if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 0;
            closure_131_13.delete(c2);
            let tmp23 = inviteKey;
            closure_131_25(inviteKey);
            closure_131_23();
            const tmp28 = closure_131_18();
            c7 = 3;
            return { value, done: true };
          } else {
            c5 = 0;
            closure_131_13.delete(c2);
            closure_131_25(inviteKey);
            let tmp13 = closure_131_23;
            closure_131_23();
            closure_131_18();
            c7 = 3;
            obj = { value, done: true };
            return obj;
          }
          c6 = 1;
          c7 = 1;
          return { value, done: false };
        } catch (tmp81) {
          closure_4 = tmp81;
          if (0 === c5) {
            c7 = 3;
            throw tmp81;
          } else if (1 === tmp83) {
            c6 = 2;
          } else {
            c6 = 3;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
const InviteStates = Constants.InviteStates;
let c8 = 100;
let c9 = 3600000;
const MessageInviteFailedLookups = "MessageInviteFailedLookups";
let tmp2 = new LoggerDefault("resolveMessageInvite");
let closure_11 = tmp2;
let closure_12 = null;
const map = new Map();
const map1 = new Map();
const map2 = new Map();
let set = new Set();
const set1 = new Set();
let result = size.fileFinishedImporting("modules/instant_invite/resolveMessageInvite.tsx");

export default function resolveMessageInvite() {
  return obj(...arguments);
};
export function watchMessageInvite(arg0, extraOptions, arg2, arg3) {
  let closure_0 = arg0;
  let closure_1 = arg2;
  let closure_2 = arg3;
  function isActive() {
    return !abortController.signal.aborted;
  }
  function retry() {
    return obj(...arguments);
  }
  obj = function _retry() {
    let signal;
    obj = _asyncToGenerator(async (arg0, value) => {
      let has;
      if (c4 === 2) {
        c4 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        let c2;
        try {
          c4 = 2;
          if (0 === c3) {
            if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_1 = tmp;
              closure_0 = undefined;
              if (isActive()) {
                closure_1_19(retry);
                if (onPendingChange != null) {
                  tmp46(closure_1_26(closure_2_0));
                }
                if (isActive()) {
                  c2 = 1;
                  c3 = 2;
                  c4 = 1;
                  const obj4 = { value: closure_1_29(closure_2_0, signal.signal), done: false };
                  return obj4;
                }
              }
            }
          } else if (1 === c3) {
            c2 = 0;
            if (closure_129_7()) {
              let tmp37Result;
              if (closure_129_5 != null) {
                tmp37Result = tmp37(closure_1_24(closure_129_0));
              }
            }
            c4 = 3;
            const obj5 = { value: undefined, done: true };
            return obj5;
          } else if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c2 = 0;
            c4 = 3;
            const obj6 = { value, done: true };
            return obj6;
          } else {
            closure_0 = value;
            c2 = 0;
            if (closure_129_7()) {
              if (closure_129_5 != null) {
                tmp6(closure_1_24(closure_129_0));
              }
              if (closure_129_7()) {
                if (closure_129_1 != null) {
                  tmp14(closure_0);
                }
                let hasItem = !closure_129_7();
                const tmp20 = closure_129_7();
                if (!hasItem) {
                  hasItem = closure_0;
                }
                if (!hasItem) {
                  has = has.has;
                  obj = closure_0(c2[6]);
                  hasItem = has(obj.parseInviteCodeFromInviteKey(closure_129_0));
                }
                if (!hasItem) {
                  set.add(closure_129_8);
                  closure_1_18();
                }
              }
            }
          }
          c4 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        } catch (tmp54) {
          if (0 === c2) {
            c4 = 3;
            throw tmp54;
          } else {
            c3 = 1;
          }
        }
      }
    });
    return obj(...arguments);
  };
  const abortController = new AbortController();
  let onPendingChange;
  if (null != arg3) {
    onPendingChange = (arg0) => {
      if (closure_1_3 !== arg0) {
        closure_1_3 = arg0;
        try {
          closure_2(arg0);
        } catch (err) {
          logger.error("Message invite pending listener failed");
        }
      }
    };
  }
  obj = { signal: abortController.signal, extraOptions, onPendingChange };
  closure_0 = arg0;
  function cancelOrphanedLookup() {
    const get = map.get;
    obj = closure_0(set[6]);
    const value = get(obj.parseInviteCodeFromInviteKey(closure_0));
    let inviteKey;
    if (value != null) {
      inviteKey = value.inviteKey;
    }
    const tmp4 = inviteKey !== tmp || value.controller.signal.aborted || null != getLookupConsumer(tmp);
    if (!tmp4) {
      const controller = value.controller;
      controller.abort();
    }
  }
  let obj2 = map1;
  set = map1.get(arg0);
  if (set == null) {
    const _Set = Set;
    const self = this;
    const self2 = this;
    set = new Set();
  }
  const result = obj2.set(arg0, set);
  set.add(obj);
  let signal = obj.signal;
  if (signal != null) {
    const listener = signal.addEventListener("abort", cancelOrphanedLookup, { once: true });
  }
  const f122080 = () => {
    const signal = obj.signal;
    const tmp = obj;
    if (signal != null) {
      const removed = signal.removeEventListener("abort", cancelOrphanedLookup);
    }
    set.delete(tmp);
    if (0 === set.size) {
      set.delete(closure_0);
    }
    const get = map.get;
    obj = closure_0(set[6]);
    const value = get(obj.parseInviteCodeFromInviteKey(closure_0));
    let inviteKey;
    if (value != null) {
      inviteKey = value.inviteKey;
    }
    const tmp11 = inviteKey !== tmp8 || value.controller.signal.aborted || null != getLookupConsumer(tmp8);
    if (!tmp11) {
      const controller = value.controller;
      controller.abort();
    }
  };
  retry();
  return () => {
    abortController.abort();
    f122080();
    set1.delete(retry);
    const tmp4 = 0 === set1.size && null != c3;
    if (tmp4) {
      const _clearTimeout = clearTimeout;
      clearTimeout(c3);
      c3 = undefined;
    }
  };
}
export function isMessageInviteBudgetSpent() {
  return getRecentFailedLookups().length >= c8;
}
export { isMessageInviteLookupPending };
