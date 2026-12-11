// Module ID: 20389
// Function ID: 20390
// Name: resolveUserProfileCodedLink
// Dependencies: [5, 5091, 7847, 1088, 559, 572, 8801, 1287, 11886, 5361, 13048, 2]
// Exports: default

// Module 20389 (resolveUserProfileCodedLink)
import BackoffDefault from "Backoff" /* 559 */;
import DurationsDefault from "Durations" /* 1088 */;
import maybeFetchUserProfile from "maybeFetchUserProfile" /* 8801 */;
import _asyncToGenerator_mod from "_asyncToGenerator" /* 5 */;
import ChannelStore from "ChannelStore" /* 5091 */;
import UserProfileStore from "UserProfileStore" /* 7847 */;
import Dispatcher from "Dispatcher" /* 572 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
const maybeFetchUserProfileDefault = maybeFetchUserProfile;
let _require, c1, c4, c7, closure_5;

let abortController;
let set;
let tmp3;
function canStartLookup(windowStart, id) {
  let num = 0;
  if (Date.now() - windowStart.windowStart < closure_6) {
    num = windowStart.lookupCount;
  }
  let tmp = num < 50;
  if (tmp) {
    const _Date = Date;
    tmp = Date.now() >= windowStart.pausedUntil;
  }
  if (tmp) {
    obj = maybeFetchUserProfile;
    tmp = !obj.hasRecentProfileFetchFailure(UserProfileStore.getUserProfile(id));
  }
  return tmp;
}
let obj = function _runLookup() {
  obj = _asyncToGenerator(async (arg0, value, arg2) => {
    function reserveLookup(windowStart) {
      let num = 0;
      if (Date.now() - windowStart.windowStart < closure_1_6) {
        num = windowStart.lookupCount;
      }
      if (0 === num) {
        const _Date = Date;
        windowStart.windowStart = Date.now();
        windowStart.lookupCount = 0;
      }
      windowStart.lookupCount = windowStart.lookupCount + 1;
      return windowStart.windowStart;
    }
    function releaseLookup(windowStart, arg1) {
      const tmp = windowStart.windowStart === arg1 && windowStart.lookupCount > 0;
      if (tmp) {
        windowStart.lookupCount = windowStart.lookupCount - 1;
      }
    }
    function pauseAfterRateLimit(rateLimitBackoff, status) {
      const tmp = closure_1_0;
      if (status instanceof closure_1_0(closure_1_2[7]).HTTPResponseError) {
        const tmpResult = tmp(closure_1_2[7]);
        if (tmpResult.isRateLimitedStatus(status.status)) {
          let result;
          if (null != status.retryAfter) {
            result = status.retryAfter * closure_1_1(tmp2[3]).Millis.SECOND;
          } else {
            rateLimitBackoff = rateLimitBackoff.rateLimitBackoff;
            result = rateLimitBackoff.fail();
          }
          const _Date = Date;
          const _Math = Math;
          const timestamp = Date.now();
          const _Math2 = Math;
          rateLimitBackoff.pausedUntil = Math.max(rateLimitBackoff.pausedUntil, timestamp + Math.min(result, closure_1_8));
        }
      }
    }
    let closure_0 = arg0;
    let closure_1 = value;
    let closure_2 = arg2;
    if (c7 === 2) {
      c7 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp2 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      let c6;
      try {
        let rateLimitBackoff;
        let num = 2;
        c7 = 2;
        if (0 === c4) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_1 = undefined;
            const tmp19 = closure_0;
            const tmp20 = closure_1;
            const tmp21 = closure_2;
            if (canStartLookup(closure_0, closure_1)) {
              closure_1 = reserveLookup(tmp19);
              c6 = 1;
              const obj4 = { guildId: tmp21, withMutualGuilds: true, withMutualFriends: true };
              rateLimitBackoff = maybeFetchUserProfileDefault(tmp20, undefined, obj4);
              c4 = 2;
              c7 = 1;
              const obj5 = { value: rateLimitBackoff, done: false };
              return obj5;
            }
          }
        } else if (1 === tmp3) {
          c6 = 0;
          rateLimitBackoff = closure_0;
          pauseAfterRateLimit(closure_0, closure_5);
        } else if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 0;
          c7 = 3;
          obj = { value, done: true };
          return obj;
        } else {
          const tmp4 = closure_0;
          if (value) {
            rateLimitBackoff = tmp4.rateLimitBackoff;
            rateLimitBackoff.succeed();
          } else {
            rateLimitBackoff = releaseLookup(tmp4, closure_1);
          }
          c6 = 0;
        }
        c7 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      } catch (tmp13) {
        closure_5 = tmp13;
        if (0 === c6) {
          c7 = 3;
          throw tmp13;
        } else {
          c4 = 1;
        }
      }
    }
  });
  return obj(...arguments);
};
let _asyncToGenerator = _asyncToGenerator_mod;
let closure_6 = 10 * DurationsDefault.Millis.MINUTE;
const MINUTE = DurationsDefault.Millis.MINUTE;
const HOUR = DurationsDefault.Millis.HOUR;
obj = { controller: abortController, lookupCount: 0, windowStart: 0, pausedUntil: 0, rateLimitBackoff: tmp3, pendingLookupKeys: set };
abortController = new AbortController();
tmp3 = new BackoffDefault(MINUTE, HOUR);
set = new Set();
const subscription = Dispatcher.subscribe("LOGOUT", () => {
  let abortController;
  const controller = obj.controller;
  controller.abort();
  obj = { controller: abortController, lookupCount: 0, windowStart: 0, pausedUntil: 0, rateLimitBackoff: new BackoffDefault(MINUTE, HOUR), pendingLookupKeys: new Set() };
  abortController = new AbortController();
  new BackoffDefault(MINUTE, HOUR);
  new Set();
});
let result = size.fileFinishedImporting("modules/user_profile/resolveUserProfileCodedLink.tsx");

export default function resolveUserProfileCodedLink(id, arg1) {
  let closure_3;
  _require = id;
  let flag = arg2;
  if (arg2 === undefined) {
    flag = true;
  }
  let str2;
  let combined;
  _asyncToGenerator = undefined;
  if (!flag) {
    const tmp3 = arg1;
    const tmp4 = null;
    str2 = undefined;
    if (null != arg1) {
      const channel = ChannelStore.getChannel(arg1);
      let guild_id;
      if (channel != null) {
        guild_id = channel.guild_id;
      }
      str2 = guild_id;
    }
    if (str2 == null) {
      str2 = "";
    }
    const _HermesInternal = HermesInternal;
    combined = "" + id + ":" + str2;
    _asyncToGenerator = obj;
    let pendingLookupKeys = obj.pendingLookupKeys;
    const hasItem = pendingLookupKeys.has(combined);
    let tmp12 = !hasItem;
    if (tmp12) {
      const _Date = Date;
      let num = 0;
      if (Date.now() - obj.windowStart < closure_6) {
        num = tmp10.lookupCount;
      }
      let tmp14 = num < 50;
      if (tmp14) {
        const _Date2 = Date;
        tmp14 = Date.now() >= tmp10.pausedUntil;
      }
      if (tmp14) {
        let obj2 = require("maybeFetchUserProfile");
        tmp14 = !obj2.hasRecentProfileFetchFailure(UserProfileStore.getUserProfile(id));
      }
      tmp12 = tmp14;
    }
    if (tmp12) {
      let pendingLookupKeys2 = tmp10.pendingLookupKeys;
      pendingLookupKeys2.add(combined);
      const ignoreErrors = require("utils/FunctionUtils").ignoreErrors;
      const tmp21 = require("utils/FunctionUtils");
      let obj3 = require("codedLinkQueue");
      const tmp22 = _asyncToGenerator;
      ignoreErrors(obj3.queueMessageLinkFetch(_asyncToGenerator(async (arg0, value) => {
        function runLookup() {
          return closure_1_11(...arguments);
        }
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
          let c3;
          try {
            c4 = 2;
            if (0 === c1) {
              if (arg0 === 1) {
                c4 = 3;
                throw value;
              } else if (arg0 === 2) {
                c4 = 3;
                const obj3 = { value, done: true };
                return obj3;
              } else {
                let closure_0 = tmp;
                c3 = 1;
                c1 = 2;
                c4 = 1;
                const obj4 = { value: runLookup(closure_3, closure_0, str2), done: false };
                return obj4;
              }
            } else if (1 === tmp4) {
              c3 = 0;
              const pendingLookupKeys3 = closure_128_3.pendingLookupKeys;
              pendingLookupKeys3.delete(closure_128_2);
              throw closure_2;
            } else if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              const pendingLookupKeys2 = closure_128_3.pendingLookupKeys;
              pendingLookupKeys2.delete(closure_128_2);
              c4 = 3;
              obj = { value, done: true };
              return obj;
            } else {
              c3 = 0;
              const pendingLookupKeys = closure_128_3.pendingLookupKeys;
              pendingLookupKeys.delete(closure_128_2);
              c4 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            }
          } catch (tmp22) {
            closure_2 = tmp22;
            if (0 === c3) {
              c4 = 3;
              throw tmp22;
            } else {
              c1 = 1;
            }
          }
        }
      }), obj.controller.signal));
    }
  } else {
    const tmp = _require;
    obj = require("UserProfileEmbedRenderingMobileExperiment");
  }
};
