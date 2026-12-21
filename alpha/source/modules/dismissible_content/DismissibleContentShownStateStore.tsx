// Module ID: 5143
// Function ID: 5144
// Name: DismissibleContentShownStateStore
// Dependencies: [5, 32, 5144, 5145, 5138, 5146, 1071, 559, 1261, 5139, 1288, 5147, 1266, 504, 5148, 572, 2]
// Exports: addCandidateContent, default, getCurrentFatigableWinner, getCurrentlyShownCounts, getLastShownDismissibleContent, isAnyContentShown, isContentShown, isPostConnectionOpen, isStateInCooldown, removeCandidateContent, reset, resetFatigueCooldown, useIsAnyContentShown, useIsContentShown

// Module 5143 (DismissibleContentShownStateStore)
import get_initializedDefault from "get initialized" /* 504 */;
import BackoffDefault from "Backoff" /* 559 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import react_native from "react-native" /* 1266 */;
import DismissibleContentFatigueConfig from "DismissibleContentFatigueConfig" /* 5139 */;
import DismissibleContentConstants from "DismissibleContentConstants" /* 5146 */;
import Timers from "Timers" /* 5147 */;
import isActionRequiredDefault from "isActionRequired" /* 5148 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import LoginRequiredActionStore from "LoginRequiredActionStore" /* 5144 */;
import UserRequiredActionStore from "UserRequiredActionStore" /* 5145 */;
import DismissibleContentFrameworkStore from "DismissibleContentFrameworkStore" /* 5138 */;
import Constants from "Constants" /* 1071 */;
import module_1261 from "module_1261" /* 1261 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let body, closure_3, closure_4, context, dependencyMap;

let c10;
let c9;
const f90459 = (item) => {
  content = undefined;
  if (content != null) {
    content = content.content;
  }
  return item !== content;
};
const f90461 = () => {
  state.setState(() => {
    obj = { candidates: new Map(), deferredExclusiveCandidates: new Map(), shownFatigableCandidate: null, prevFatigableCandidate: null, recentlyShown: [], currentlyShown: new Set(), currentlyShownGroup: new Set(), lastWinnerTime: 0, postConnectionOpen: true };
    new Map();
    new Map();
    new Set();
    new Set();
    return obj;
  });
};
function withContent(currentlyShown, content) {
  let closure_0 = content;
  let tmp = arg2;
  if (arg2 === undefined) {
    tmp = null;
  }
  if (null == content) {
    return currentlyShown;
  } else {
    currentlyShown = currentlyShown.currentlyShown;
    currentlyShown.add(content.content);
    const recentlyShown = currentlyShown.recentlyShown;
    const found = recentlyShown.filter((item) => item !== content.content);
    found.unshift(content.content);
    found.splice(5);
    currentlyShown.recentlyShown = found;
    if (null != content.groupName) {
      const currentlyShownGroup = currentlyShown.currentlyShownGroup;
      currentlyShownGroup.add(content.groupName);
    }
    obj = DismissibleContentFatigueConfig;
    if (!obj.bypassesFatigue(content.content)) {
      currentlyShown.shownFatigableCandidate = content;
      const prevFatigableCandidate = currentlyShown.prevFatigableCandidate;
      content = undefined;
      if (prevFatigableCandidate != null) {
        content = prevFatigableCandidate.content;
      }
      if (content !== content.content) {
        currentlyShown.prevFatigableCandidate = content;
        const _Date = Date;
        const self = this;
        const self2 = this;
        const date = new Date();
        currentlyShown.lastWinnerTime = date.getTime();
      }
    }
    const onAdded = content.onAdded;
    if (onAdded != null) {
      onAdded(tmp);
    }
    return currentlyShown;
  }
}
let obj = function _arbitrateCandidates() {
  let constants;
  let pending;
  obj = _asyncToGenerator(async (context, arg1) => {
    context = arg1;
    let c3 = 0;
    let c5 = 0;
    let c4 = 0;
    return (async (arg0, value) => {
      let items;
      let obj8;
      function addWeightsToClientCandidates(arr) {
        return arr.map((content) => ({ content, weight: 1 }));
      }
      function validateArbitrationResponseCandidates(found, candidates) {
        const mapped = candidates.map((content) => content.content);
        found = mapped.filter((item, index) => mapped.indexOf(item) !== index);
        if (found.length > 0) {
          const _Error2 = Error;
          const _HermesInternal2 = HermesInternal;
          const self3 = this;
          const self4 = this;
          const error = new Error("Duplicate content in dismissible content arbitration response: " + found.join(", "));
          throw error;
        } else {
          const found1 = mapped.filter((item) => !found.includes(item));
          if (found1.length > 0) {
            const _Error = Error;
            const _HermesInternal = HermesInternal;
            const self = this;
            const self2 = this;
            const error1 = new Error("Unexpected content in dismissible content arbitration response: " + found1.join(", "));
            throw error1;
          } else {
            return candidates;
          }
        }
      }
      if (c5 === 2) {
        c5 = 3;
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
          let found;
          c5 = 2;
          if (0 === c3) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              return { value, done: true };
            } else {
              body = undefined;
              found = context.filter(require("DismissibleContentFatigueConfig").isServerArbitrated);
              const tmp28 = addWeightsToClientCandidates(context.filter((item) => {
                obj = context(candidates[9]);
                return !obj.isServerArbitrated(item);
              }));
              candidates = tmp28;
              let HTTP = found.length;
              const tmp26 = _require;
              const tmp27 = dependencyMap;
              if (0 === HTTP) {
                c5 = 3;
                return { value: { context, candidates: tmp28, outcome: "client-only" }, done: true };
              } else {
                HTTP = pending.pending;
                if (HTTP) {
                  c5 = 3;
                  return { value: { context, candidates: tmp28, outcome: "server-backoff" }, done: true };
                } else {
                  c4 = 1;
                  HTTP = tmp26(tmp27[10]).HTTP;
                  const request = { url: constants.DISMISSIBLE_CONTENT_ARBITRATE, body: obj8, oldFormErrors: true, rejectWithError: true };
                  const post = HTTP.post;
                  c3 = 2;
                  c5 = 1;
                  obj8 = { candidates: found.map((content) => ({ content })) };
                  const obj9 = { value: post(request), done: false };
                  return obj9;
                }
              }
            }
          } else if (1 === tmp4) {
            c4 = 0;
            c5 = 3;
            return { value: { context, candidates, outcome: "server-failure" }, done: true };
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 0;
            c5 = 3;
            return { value, done: true };
          } else {
            body = value;
            candidates = body.body.candidates;
            validateArbitrationResponseCandidates(found, candidates);
            const obj13 = { context, candidates: items, outcome: "server-success" };
            items = [];
            HermesBuiltin.arraySpread(items, candidates, HermesBuiltin.arraySpread(items, candidates, 0));
            c4 = 0;
            c5 = 3;
            obj = { value: obj13, done: true };
            return obj;
          }
        } catch (tmp9) {
          if (0 === c4) {
            c5 = 3;
            throw tmp9;
          } else {
            c3 = 1;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
function withUpdateWinner(candidates, arg1) {
  let items1;
  let items3;
  let items4;
  let obj7;
  if (0 !== candidates.candidates.size) {
    const items = [];
    HermesBuiltin.arraySpread(items, candidates.currentlyShown, 0);
    if (!items.some(DismissibleContentFatigueConfig.isExclusiveBypassFatigue)) {
      let tmp19;
      let tmp28;
      const _Date = Date;
      const self = this;
      let self2 = this;
      let hasItem = null != candidates.prevFatigableCandidate;
      const date = new Date();
      const diff = date.getTime() - candidates.lastWinnerTime;
      if (hasItem) {
        candidates = candidates.candidates;
        hasItem = candidates.has(candidates.prevFatigableCandidate.content);
      }
      if (hasItem) {
        hasItem = null == candidates.shownFatigableCandidate;
      }
      if (hasItem) {
        if (diff <= 300000) {
          obj = { state: null, arbitration: null };
          if (batchInvocationManager.isInvoking()) {
            let obj3;
            obj.state = candidates;
            if (null != arg1) {
              const obj2 = { type: "request", candidates: items1 };
              items1 = [arg1];
              obj3 = obj2;
            } else {
              obj3 = { type: "unchanged" };
            }
            obj.arbitration = obj3;
            tmp19 = obj;
          } else {
            let value;
            if (null != candidates.prevFatigableCandidate) {
              const candidates2 = candidates.candidates;
              value = candidates2.get(candidates.prevFatigableCandidate.content);
            }
            const candidates3 = candidates.candidates;
            const items2 = [];
            HermesBuiltin.arraySpread(items2, candidates3.keys(), 0);
            const shownFatigableCandidate = candidates.shownFatigableCandidate;
            const found = items2.filter(f90459);
            const tmp14 = withContent;
            if (null != shownFatigableCandidate) {
              if (null != shownFatigableCandidate.content) {
                const currentlyShown = candidates.currentlyShown;
                currentlyShown.delete(shownFatigableCandidate.content);
              }
              if (null != shownFatigableCandidate.groupName) {
                const currentlyShownGroup = candidates.currentlyShownGroup;
                currentlyShownGroup.delete(shownFatigableCandidate.groupName);
              }
              const shownFatigableCandidate2 = candidates.shownFatigableCandidate;
              let content;
              if (shownFatigableCandidate2 != null) {
                content = shownFatigableCandidate2.content;
              }
              if (content === shownFatigableCandidate.content) {
                candidates.shownFatigableCandidate = null;
              }
            }
            tmp14(candidates, value, found);
            obj.state = candidates;
            obj.arbitration = { type: "settled" };
            tmp19 = obj;
          }
        }
        return tmp19;
      }
      if (null != candidates.shownFatigableCandidate) {
        let obj4;
        if (diff <= 300000) {
          obj4 = { state: candidates, arbitration: { type: "settled" } };
        }
        tmp19 = obj4;
      }
      if (batchInvocationManager.isPending()) {
        const obj5 = { state: candidates, arbitration: obj7 };
        if (null != arg1) {
          const obj6 = { type: "request", candidates: items3 };
          items3 = [arg1];
          obj7 = obj6;
        } else {
          obj7 = { type: "unchanged" };
        }
        tmp28 = obj5;
      } else {
        let flag = false;
        if (!DismissibleContentFrameworkStore.upsellBackoffOverridden) {
          const _Date2 = Date;
          const self3 = this;
          self2 = this;
          let tmp25 = null == candidates.shownFatigableCandidate;
          new Date();
          if (tmp25) {
            tmp25 = tmp24 - candidates.lastWinnerTime < 3600000;
          }
          flag = tmp25;
        }
        const obj8 = { state: candidates, arbitration: null };
        if (flag) {
          obj8.arbitration = { type: "unchanged" };
          tmp28 = obj8;
        } else {
          const candidates4 = candidates.candidates;
          const obj9 = { type: "request", candidates: items4 };
          items4 = [];
          HermesBuiltin.arraySpread(items4, candidates4.keys(), 0);
          obj8.arbitration = obj9;
          tmp28 = obj8;
        }
      }
      obj4 = tmp28;
    }
  }
  return { state: candidates, arbitration: { type: "settled" } };
}
function applyWinnerUpdateResult(c2, c3) {
  let flag = c3;
  if (c3 === undefined) {
    flag = false;
  }
  if ("settled" === c2.arbitration.type) {
    closure_12 = {};
    c13 = null;
    closure_11.succeed();
    batchInvocationManager.reset();
  } else if (flag) {
    closure_11.succeed();
  }
  if ("request" === c2.arbitration.type) {
    const isPendingResult = batchInvocationManager.isPending();
    const tmp8 = !isPendingResult && !obj2.isInvoking() && closure_11.fails >= 3;
    if (tmp8) {
      closure_11.succeed();
    }
    if (closure_12 === closure_12) {
      if (!batchInvocationManager.isPending()) {
        c13 = { epoch: tmp13, source: "candidate" };
        obj = { epoch: tmp13, source: "candidate" };
      }
      const queueResult = batchInvocationManager.queue(tmp12);
      queueResult.catch(authStore);
    }
  }
}
function invalidateArbitration() {
  closure_12 = {};
  c13 = null;
  closure_11.succeed();
  batchInvocationManager.reset();
}
function isInCooldown() {
  const state = closure_14.getState();
  let flag = false;
  if (!DismissibleContentFrameworkStore.upsellBackoffOverridden) {
    const _Date = Date;
    const self = this;
    const self2 = this;
    let tmp7 = null == state.shownFatigableCandidate;
    new Date();
    if (tmp7) {
      tmp7 = tmp5 - state.lastWinnerTime < 3600000;
    }
    flag = tmp7;
  }
  return flag;
}
let closure_8 = DismissibleContentConstants.DismissibleContentGroupName;
({ Endpoints: c9, NOOP: c10 } = Constants);
const tmp4 = new BackoffDefault(1000, 60000);
let closure_11 = tmp4;
let closure_12 = {};
let c13 = null;
let closure_14 = module_1261.createWithEqualityFn(function initState() {
  obj = { candidates: new Map(), deferredExclusiveCandidates: new Map(), shownFatigableCandidate: null, prevFatigableCandidate: null, recentlyShown: [], currentlyShown: new Set(), currentlyShownGroup: new Set(), lastWinnerTime: 0, postConnectionOpen: false };
  new Map();
  new Map();
  new Set();
  new Set();
  return obj;
});
let closure_15 = false;
const BatchInvocationManager = Timers.BatchInvocationManager;
let _require = _asyncToGenerator(async (arg0, value) => {
  let tmp;
  function arbitrateCandidates() {
    return closure_1_17(...arguments);
  }
  function applyArbitrateCandidatesResult(outcome) {
    const tmp = "client-only" !== outcome.outcome && "server-success" !== outcome.outcome;
    if (!tmp) {
      closure_11.succeed();
    }
    if ("server-failure" === outcome.outcome) {
      state = state.getState();
      let flag = false;
      if (!closure_7.upsellBackoffOverridden) {
        const _Date = Date;
        const self = this;
        const self2 = this;
        let tmp9 = null == state.shownFatigableCandidate;
        new Date();
        if (tmp9) {
          tmp9 = tmp7 - state.lastWinnerTime < 3600000;
        }
        flag = tmp9;
      }
      obj = closure_11;
      if (flag) {
        obj.succeed();
      } else if (obj.fails >= 3) {
        obj.cancel();
      } else {
        obj.fail(() => {
          const candidates = state.getState().candidates;
          const items = [...candidates.keys()];
          let epoch = outcome.context.epoch;
          if (epoch === undefined) {
            epoch = closure_2_12;
          }
          if (epoch === closure_2_12) {
            obj = pending;
            const queueResult = obj.queue(items);
            queueResult.catch(closure_2_10);
          }
        });
      }
    }
  }
  closure_0 = arg0;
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
      return { value: "JSON", done: null };
    }
  } else {
    try {
      let closure_2;
      let closure_1;
      let c1;
      let num = 2;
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
          closure_2 = tmp4;
          closure_1 = tmp;
          closure_0 = undefined;
          c1 = undefined;
          c13 = null;
          if (null != c13) {
            if (c13.epoch === closure_1_12) {
              const str = "retry";
              if ("retry" === c13.source) {
                if (isInCooldown()) {
                  const succeedResult = closure_1_11.succeed();
                }
              }
              c3 = 1;
              c4 = 1;
              const obj4 = { value: arbitrateCandidates(tmp35, c13), done: false };
              return obj4;
            }
          }
        }
      } else if (arg0 === 1) {
        c4 = 3;
        throw value;
      } else if (arg0 === 2) {
        c4 = 3;
        const obj5 = { value, done: true };
        return obj5;
      } else {
        closure_0 = value;
        if (closure_0.context.epoch === closure_1_12) {
          if ("retry" === closure_0.context.source) {
            let tmp6 = isInCooldown;
            if (isInCooldown()) {
              const succeedResult1 = closure_1_11.succeed();
            }
          }
          let tmp7 = closure_1;
          let tmp9 = closure_0;
          let tmp10 = applyArbitrateCandidatesResult(closure_0);
          let flag = false;
          c1 = false;
          obj = closure_0(closure_2[12]);
          obj.batchUpdates(() => {
            state.setState(function(candidates) {
              function nextFatigableContent(prevFatigableCandidate, candidates) {
                const found = candidates.filter((weight) => {
                  candidates = prevFatigableCandidate.candidates;
                  weight = weight.weight;
                  const hasItem = candidates.has(weight.content) && weight > 0;
                  return hasItem;
                });
                let hasItem = null !== prevFatigableCandidate.prevFatigableCandidate;
                if (hasItem) {
                  candidates = prevFatigableCandidate.candidates;
                  hasItem = candidates.has(prevFatigableCandidate.prevFatigableCandidate.content);
                }
                if (hasItem) {
                  hasItem = found.length > 1;
                }
                let found1 = found;
                if (hasItem) {
                  found1 = found.filter((content) => {
                    prevFatigableCandidate = prevFatigableCandidate.prevFatigableCandidate;
                    let content1;
                    content = content.content;
                    if (prevFatigableCandidate != null) {
                      content1 = prevFatigableCandidate.content;
                    }
                    return content !== content1;
                  });
                }
                const reduced = found1.reduce((acc, weight) => acc + weight.weight, 0);
                if (Number.isFinite(reduced)) {
                  if (reduced > 0) {
                    const _Math = Math;
                    let result = Math.random() * reduced;
                    for (const item10035 of found1) {
                      let diff = result - item10035.weight;
                      result = diff;
                      if (diff < 0) {
                        let candidates2 = prevFatigableCandidate.candidates;
                        let value = candidates2.get(item10035.content);
                        obj.return();
                        return value;
                      }
                    }
                  }
                }
              }
              obj = { candidates: new Map(candidates.candidates), deferredExclusiveCandidates: new Map(candidates.deferredExclusiveCandidates), currentlyShown: new Set(candidates.currentlyShown), currentlyShownGroup: new Set(candidates.currentlyShownGroup) };
              const merged = Object.assign(candidates);
              new Map(candidates.candidates);
              new Map(candidates.deferredExclusiveCandidates);
              const self = this;
              new Set(candidates.currentlyShown);
              const items = [...obj.currentlyShown];
              let tmp6 = closure_2_0;
              let tmp7 = closure_2_2;
              new Set(candidates.currentlyShownGroup);
              if (items.some(closure_2_0(closure_2_2[9]).isExclusiveBypassFatigue)) {
                return obj;
              } else {
                const tmp9 = nextFatigableContent(obj, candidates.candidates);
                let tmp10 = closure_2_11;
                if (!closure_2_11.pending) {
                  closure_1 = null != tmp9;
                  closure_0 = tmp9;
                  candidates = obj.candidates;
                  const items1 = [];
                  HermesBuiltin.arraySpread(items1, candidates.keys(), 0);
                  const shownFatigableCandidate = obj.shownFatigableCandidate;
                  let found = items1.filter(f90459);
                  if (null != shownFatigableCandidate) {
                    if (null != shownFatigableCandidate.content) {
                      const currentlyShown = obj.currentlyShown;
                      currentlyShown.delete(shownFatigableCandidate.content);
                    }
                    if (null != shownFatigableCandidate.groupName) {
                      const currentlyShownGroup = obj.currentlyShownGroup;
                      currentlyShownGroup.delete(shownFatigableCandidate.groupName);
                    }
                    const shownFatigableCandidate2 = obj.shownFatigableCandidate;
                    let content;
                    if (shownFatigableCandidate2 != null) {
                      content = shownFatigableCandidate2.content;
                    }
                    if (content === shownFatigableCandidate.content) {
                      obj.shownFatigableCandidate = null;
                    }
                  }
                  closure_2_16(obj, tmp9, found);
                  const deferredExclusiveCandidates = obj.deferredExclusiveCandidates;
                  const first = closure_2_4(deferredExclusiveCandidates.values(), 1)[0];
                  if (null != first) {
                    const shownFatigableCandidate3 = obj.shownFatigableCandidate;
                    let someResult = null != shownFatigableCandidate3 && shownFatigableCandidate3.groupName !== constants.NOTICE_BAR;
                    if (!someResult) {
                      const items2 = [];
                      HermesBuiltin.arraySpread(items2, obj.currentlyShown, 0);
                      someResult = items2.some(tmp6(tmp7[9]).isExclusiveBypassFatigue);
                    }
                    if (!someResult) {
                      const deferredExclusiveCandidates2 = obj.deferredExclusiveCandidates;
                      deferredExclusiveCandidates2.delete(first.content);
                      closure_2_16(obj, first);
                    }
                  }
                }
                return obj;
              }
            });
          });
          const tmp14 = c1;
          if (tmp14) {
            invalidateArbitration();
          }
        }
      }
      c4 = 3;
      return { value: "JSON", done: null };
    } catch (tmp25) {
      c4 = 3;
      throw tmp25;
    }
  }
});
const batchInvocationManager = new BatchInvocationManager(function() {
  return closure_0(...arguments);
}, { delay: 250, maxConcurrentInvocations: 1 });
const Store = get_initializedDefault.Store;
class DismissibleContentShownStateStore extends Store {
  initialize() {
    const self = this;
    this.waitFor(DismissibleContentFrameworkStore, LoginRequiredActionStore, UserRequiredActionStore);
    const items = [LoginRequiredActionStore, UserRequiredActionStore];
    this.syncWith(items, () => self.setHasRequiredAction());
  }
  setHasRequiredAction() {
    closure_15 = isActionRequiredDefault(LoginRequiredActionStore, UserRequiredActionStore);
  }
}
const prototype = DismissibleContentShownStateStore.prototype;
DismissibleContentShownStateStore.displayName = "DismissibleContentShownStateStore";
obj = {
  CONNECTION_OPEN() {
    obj = react_native;
    obj.batchUpdates(f90461);
    closure_12 = {};
    c13 = null;
    closure_11.succeed();
    batchInvocationManager.reset();
  },
  LOGOUT() {
    let state;
    obj = react_native;
    obj.batchUpdates(f90461);
    closure_12 = {};
    c13 = null;
    closure_11.succeed();
    batchInvocationManager.reset();
  }
};
const dismissibleContentShownStateStore = new DismissibleContentShownStateStore(DispatcherDefault, obj);
let result = size.fileFinishedImporting("modules/dismissible_content/DismissibleContentShownStateStore.tsx");

export default function useDismissibleContentShownStateStore(arg0, arg1) {
  return closure_14(arg0, arg1);
};
export { isInCooldown };
export function isStateInCooldown(shownFatigableCandidate) {
  if (DismissibleContentFrameworkStore.upsellBackoffOverridden) {
    return false;
  } else {
    const _Date = Date;
    const self = this;
    const self2 = this;
    let tmp7 = null == shownFatigableCandidate.shownFatigableCandidate;
    new Date();
    if (tmp7) {
      tmp7 = tmp5 - shownFatigableCandidate.lastWinnerTime < 3600000;
    }
    return tmp7;
  }
}
export function addCandidateContent(content) {
  let c2;
  let constants;
  _require = content;
  obj = require("DismissibleContentFatigueConfig");
  let closure_1 = obj.bypassesFatigue(content.content);
  dependencyMap = null;
  let obj2 = require("react-native");
  obj2.batchUpdates(() => {
    state.setState((candidates) => {
      obj = { candidates: new Map(candidates.candidates), deferredExclusiveCandidates: new Map(candidates.deferredExclusiveCandidates), currentlyShown: new Set(candidates.currentlyShown), currentlyShownGroup: new Set(candidates.currentlyShownGroup) };
      const merged = Object.assign(candidates);
      new Map(candidates.candidates);
      new Map(candidates.deferredExclusiveCandidates);
      new Set(candidates.currentlyShown);
      let tmp6 = obj;
      new Set(candidates.currentlyShownGroup);
      if (!closure_2_15) {
        const tmp7 = closure_1_1;
        if (tmp7) {
          const obj2 = closure_0(c2[9]);
          const tmp12 = closure_0;
          const tmp13 = c2;
          if (obj2.isExclusiveBypassFatigue(closure_1_0.content)) {
            const shownFatigableCandidate = obj.shownFatigableCandidate;
            let someResult = null != shownFatigableCandidate && shownFatigableCandidate.groupName !== constants.NOTICE_BAR;
            if (!someResult) {
              const items = [];
              HermesBuiltin.arraySpread(items, obj.currentlyShown, 0);
              someResult = items.some(tmp12(tmp13[9]).isExclusiveBypassFatigue);
            }
            if (someResult) {
              const deferredExclusiveCandidates = obj.deferredExclusiveCandidates;
              const result = deferredExclusiveCandidates.set(tmp14.content, tmp14);
              state = obj;
            }
          }
          withContent(obj, closure_1_0);
          state = obj;
        } else {
          candidates = obj.candidates;
          const result1 = candidates.set(closure_1_0.content, closure_1_0);
          const tmp11 = withUpdateWinner(obj, closure_1_0.content);
          closure_2 = tmp11;
          state = tmp11.state;
        }
        tmp6 = state;
      }
      return tmp6;
    });
  });
  if (null != dependencyMap) {
    applyWinnerUpdateResult(dependencyMap);
  }
}
export function removeCandidateContent(arg0, arg1) {
  let c2;
  let closure_0;
  let constants;
  _require = arg0;
  let closure_1 = arg1;
  dependencyMap = null;
  let c3 = false;
  let c4 = false;
  obj = require("react-native");
  obj.batchUpdates(() => {
    state.setState((candidates) => {
      obj = { candidates: new Map(candidates.candidates), deferredExclusiveCandidates: new Map(candidates.deferredExclusiveCandidates), currentlyShown: new Set(candidates.currentlyShown), currentlyShownGroup: new Set(candidates.currentlyShownGroup) };
      const merged = Object.assign(candidates);
      new Map(candidates.candidates);
      new Map(candidates.deferredExclusiveCandidates);
      new Set(candidates.currentlyShown);
      const deferredExclusiveCandidates = obj.deferredExclusiveCandidates;
      new Set(candidates.currentlyShownGroup);
      deferredExclusiveCandidates.delete(closure_1_0.content);
      const obj2 = closure_0(c2[9]);
      let result = obj2.isExclusiveBypassFatigue(closure_1_0.content);
      const tmp8 = closure_0;
      const tmp9 = c2;
      if (result) {
        const currentlyShown = obj.currentlyShown;
        result = currentlyShown.has(tmp6.content);
      }
      if (closure_1_1) {
        candidates = obj.candidates;
        if (!candidates.has(closure_1_0.content)) {
          if (!result) {
            const candidates2 = obj.candidates;
            candidates2.delete(closure_1_0.content);
            if (null != closure_1_0) {
              if (null != closure_1_0.content) {
                const currentlyShown2 = obj.currentlyShown;
                currentlyShown2.delete(closure_1_0.content);
              }
              if (null != closure_1_0.groupName) {
                const currentlyShownGroup = obj.currentlyShownGroup;
                currentlyShownGroup.delete(closure_1_0.groupName);
              }
              const shownFatigableCandidate = obj.shownFatigableCandidate;
              let content;
              if (shownFatigableCandidate != null) {
                content = shownFatigableCandidate.content;
              }
              if (content === closure_1_0.content) {
                obj.shownFatigableCandidate = null;
              }
            }
            return obj;
          }
        }
      }
      const shownFatigableCandidate2 = obj.shownFatigableCandidate;
      let content1;
      if (shownFatigableCandidate2 != null) {
        content1 = shownFatigableCandidate2.content;
      }
      closure_3 = content1 === tmp6.content;
      const candidates3 = obj.candidates;
      candidates3.delete(closure_1_0.content);
      if (null != closure_1_0) {
        if (null != closure_1_0.content) {
          const currentlyShown3 = obj.currentlyShown;
          currentlyShown3.delete(closure_1_0.content);
        }
        if (null != closure_1_0.groupName) {
          const currentlyShownGroup2 = obj.currentlyShownGroup;
          currentlyShownGroup2.delete(closure_1_0.groupName);
        }
        const shownFatigableCandidate3 = obj.shownFatigableCandidate;
        let content2;
        if (shownFatigableCandidate3 != null) {
          content2 = shownFatigableCandidate3.content;
        }
        if (content2 === closure_1_0.content) {
          obj.shownFatigableCandidate = null;
        }
      }
      const deferredExclusiveCandidates2 = obj.deferredExclusiveCandidates;
      const first = c4(deferredExclusiveCandidates2.values(), 1)[0];
      if (null != first) {
        const shownFatigableCandidate4 = obj.shownFatigableCandidate;
        let someResult = null != shownFatigableCandidate4 && shownFatigableCandidate4.groupName !== constants.NOTICE_BAR;
        if (!someResult) {
          const items = [];
          HermesBuiltin.arraySpread(items, obj.currentlyShown, 0);
          someResult = items.some(tmp8(tmp9[9]).isExclusiveBypassFatigue);
        }
        if (!someResult) {
          const deferredExclusiveCandidates3 = obj.deferredExclusiveCandidates;
          deferredExclusiveCandidates3.delete(first.content);
          withContent(obj, first);
        }
      }
      if (closure_1_1) {
        const tmp32 = withUpdateWinner(obj, null);
        closure_2 = tmp32;
        state = tmp32.state;
      } else {
        closure_4 = closure_3 || 0 === obj.candidates.size;
        state = obj;
        const tmp30 = closure_3 || 0 === obj.candidates.size;
      }
      return state;
    });
  });
  if (null != dependencyMap) {
    let tmp8 = dependencyMap;
    let tmp9 = c3;
    applyWinnerUpdateResult(dependencyMap, c3);
  } else {
    const tmp2 = c4;
    if (tmp2) {
      closure_12 = {};
      c13 = null;
      closure_11.succeed();
      batchInvocationManager.reset();
    }
  }
}
export function getLastShownDismissibleContent() {
  let first = closure_14.getState().recentlyShown[0];
  if (first == null) {
    first = null;
  }
  return first;
}
export function getCurrentFatigableWinner() {
  const shownFatigableCandidate = closure_14.getState().shownFatigableCandidate;
  let content;
  if (shownFatigableCandidate != null) {
    content = shownFatigableCandidate.content;
  }
  if (content == null) {
    content = null;
  }
  return content;
}
export function isContentShown(DOUBLE_TAP_TO_REACT_EXPANDED_UPSELL) {
  const currentlyShown = closure_14.getState().currentlyShown;
  return currentlyShown.has(DOUBLE_TAP_TO_REACT_EXPANDED_UPSELL);
}
export function useIsContentShown(USER_PROFILE_PREMIUM_AND_SHOP_ENTRY_POINTS) {
  let closure_0 = USER_PROFILE_PREMIUM_AND_SHOP_ENTRY_POINTS;
  return closure_14((currentlyShown) => {
    currentlyShown = currentlyShown.currentlyShown;
    return currentlyShown.has(closure_0);
  });
}
export function useIsAnyContentShown(arg0) {
  let closure_0 = arg0;
  return closure_14((arg0) => {
    closure_0 = arg0;
    return closure_0.some((item) => {
      currentlyShown = currentlyShown.currentlyShown;
      return currentlyShown.has(item);
    });
  });
}
export function isAnyContentShown(arr) {
  const currentlyShown = closure_14.getState().currentlyShown;
  return arr.find((item) => currentlyShown.has(item));
}
export function getCurrentlyShownCounts() {
  const items = [...closure_14.getState().currentlyShown];
  const items1 = [, ];
  const length = items.filter((item) => {
    obj = require("DismissibleContentFatigueConfig");
    return !obj.bypassesFatigue(item);
  }).length;
  items1[0] = closure_14.getState().currentlyShown.size;
  items1[1] = length;
  return items1;
}
export function reset() {
  obj = react_native;
  obj.batchUpdates(f90461);
  closure_12 = {};
  c13 = null;
  closure_11.succeed();
  batchInvocationManager.reset();
}
export function resetFatigueCooldown() {
  let state;
  obj = react_native;
  obj.batchUpdates(() => {
    state.setState((candidates) => {
      obj = { candidates: new Map(candidates.candidates), deferredExclusiveCandidates: new Map(candidates.deferredExclusiveCandidates), currentlyShown: new Set(candidates.currentlyShown), currentlyShownGroup: new Set(candidates.currentlyShownGroup), prevFatigableCandidate: null, lastWinnerTime: 0 };
      const merged = Object.assign(candidates);
      new Map(candidates.candidates);
      new Map(candidates.deferredExclusiveCandidates);
      new Set(candidates.currentlyShown);
      new Set(candidates.currentlyShownGroup);
      return obj;
    });
  });
}
export function isPostConnectionOpen() {
  return closure_14.getState().postConnectionOpen;
}
export { dismissibleContentShownStateStore };
