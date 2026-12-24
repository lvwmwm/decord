// Module ID: 7975
// Function ID: 7976
// Name: ConjureChatStore
// Dependencies: [32, 109, 5550, 7976, 7978, 7977, 504, 7979, 7980, 1114, 4497, 572, 2]
// Exports: getOlderHistoryCursor

// Module 7975 (ConjureChatStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import _modDef4497 from "module_4497" /* 4497 */;
import conjureChatTurns from "conjureChatTurns" /* 7976 */;
import conjureStepTimeline from "conjureStepTimeline" /* 7977 */;
import conjureChatHistory from "conjureChatHistory" /* 7978 */;
import conjureAgentReaction from "conjureAgentReaction" /* 7979 */;
import conjureAgentHiddenMessages from "conjureAgentHiddenMessages" /* 7980 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import _objectWithoutProperties from "_objectWithoutProperties" /* 109 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5550 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let set3, set4;

const f95600 = (disposition) => "queued" === disposition.disposition;
const f95601 = (disposition) => {
  if ("queued" !== disposition.disposition) {
    return disposition;
  } else {
    disposition = disposition.disposition;
    return _objectWithoutProperties(disposition, closure_1_4);
  }
};
const f95602 = (kind) => "preview_ready" === kind.kind;
function withoutDisposition(disposition) {
  if (null == disposition.disposition) {
    return disposition;
  } else {
    disposition = disposition.disposition;
    return _objectWithoutProperties(disposition, closure_3);
  }
}
function releaseQueued(projectId, arg1) {
  let at;
  let keepTags;
  let obj = arg1;
  if (arg1 === undefined) {
    obj = {};
  }
  ({ at, keepTags } = obj);
  if (keepTags === undefined) {
    keepTags = false;
  }
  const value = map9.get(projectId);
  const obj2 = map9;
  if (null == value) {
    return false;
  } else {
    obj2.delete(projectId);
    map10.delete(projectId);
    let value2 = map.get(projectId);
    const tmp19 = map;
    if (value2 == null) {
      value2 = [];
    }
    if (at == null) {
      const findLastIndexResult = value2.findLastIndex((role) => {
        let tmp = "assistant" !== role.role;
        if (!tmp) {
          const obj = conjureChatTurns;
          tmp = !obj.isOutsideTurn(role);
        }
        return tmp;
      });
      let num = -1;
      if (-1 !== findLastIndexResult) {
        let everyResult = null != tmp21 && "assistant" === tmp21.role && null == tmp21.turn_id;
        if (everyResult) {
          const steps = tmp21.steps;
          everyResult = steps.every(f95602);
        }
        if (everyResult) {
          const obj3 = conjureChatTurns;
          everyResult = !obj3.isOutsideTurn(tmp21);
        }
        if (everyResult) {
          const obj4 = conjureChatTurns;
          everyResult = !obj4.turnSettled(tmp21);
        }
        num = -1;
        if (everyResult) {
          num = findLastIndexResult;
        }
      }
      at = num;
    }
    if (-1 === at) {
      at = value2.length;
    }
    let mapped = value;
    if (!keepTags) {
      mapped = value.map(withoutDisposition);
    }
    const items = [];
    set = tmp19.set;
    const arraySpreadResult = HermesBuiltin.arraySpread(items, mapped, HermesBuiltin.arraySpread(items, value2.slice(0, at), 0));
    HermesBuiltin.arraySpread(items, value2.slice(at), arraySpreadResult);
    const result = set(projectId, items);
    return true;
  }
}
function patchTurn(projectId, turnId, fn) {
  const value = map.get(projectId);
  if (null != value) {
    const obj8 = conjureChatTurns;
    const turnIndex = obj8.resolveTurnIndex(value, turnId);
    const hasItem = null != turnId && map9.has(projectId) && map10.get(projectId) !== turnId;
    if (-1 !== turnIndex) {
      let tmp15 = tmp14;
      if (null != turnId) {
        tmp15 = tmp14;
        if (null == value[turnIndex].turn_id) {
          tmp15 = tmp14;
          const tmp25Result = conjureChatTurns;
          if (!tmp25Result.isSegmentOfTurn(value[turnIndex], turnId)) {
            const obj2 = { turn_id: turnId };
            const merged = Object.assign(tmp14);
            tmp15 = obj2;
          }
        }
      }
      if (tmp15 !== value[turnIndex]) {
        if (hasItem) {
          const obj3 = { at: turnIndex };
          releaseQueued(projectId, obj3);
          let value3 = obj.get(projectId);
          if (value3 == null) {
            value3 = value;
          }
          const diff = turnIndex + value3.length - value.length;
          set2 = map.set;
          const tmp25Result4 = conjureChatTurns;
          set2(projectId, tmp25Result4.replaceAt(value3, diff, fn(tmp15)));
        }
      }
      const tmp19 = fn(tmp15);
      if (tmp19 !== value[turnIndex]) {
        set3 = map.set;
        const tmp25Result5 = conjureChatTurns;
        set3(projectId, tmp25Result5.replaceAt(value, turnIndex, tmp19));
      }
    } else {
      let obj5;
      if (hasItem) {
        releaseQueued(projectId, { at: -1 });
      }
      let value4 = obj.get(projectId);
      if (value4 == null) {
        value4 = value;
      }
      const items = [];
      set = map.set;
      const arraySpreadResult = HermesBuiltin.arraySpread(items, value4, 0);
      const newMessage = conjureChatHistory.newMessage;
      conjureChatHistory;
      if (null != turnId) {
        obj5 = { turnId };
        const obj4 = { turnId };
      } else {
        obj5 = {};
      }
      items[arraySpreadResult] = fn(newMessage("assistant", "", obj5));
      const result = set(projectId, items);
    }
  }
}
function recordThinkingTransition(projectId) {
  let hasItem = map9.has(projectId);
  if (hasItem) {
    const obj = conjureChatTurns;
    hasItem = !(obj.hasOpenTurn(map.get(projectId)) || set1.has(projectId) || map7.has(projectId));
    const hasOpenTurnResult = obj.hasOpenTurn(map.get(projectId)) || set1.has(projectId) || map7.has(projectId);
  }
  if (hasItem) {
    releaseQueued(projectId);
  }
  let flag = map2.get(projectId);
  const obj2 = map2;
  if (flag == null) {
    flag = false;
  }
  const obj3 = conjureChatTurns;
  const hasOpenTurnResult1 = obj3.hasOpenTurn(map.get(projectId));
  const obj4 = map;
  if (flag !== hasOpenTurnResult1) {
    const result = obj2.set(projectId, hasOpenTurnResult1);
    const index = closure_14.indexOf(projectId);
    if (-1 !== index) {
      closure_14.splice(index, 1);
    }
    closure_14.unshift(projectId);
    if (hasOpenTurnResult1) {
      map1.delete(projectId);
    } else {
      const value = obj4.get(projectId);
      let tmp14 = null;
      if (null != value) {
        let diff = value.length - 1;
        tmp14 = null;
        if (0 <= diff) {
          while (true) {
            if ("assistant" === value[diff].role) {
              let obj5 = conjureChatTurns;
              if (!obj5.isOutsideTurn(value[diff])) {
                break;
              }
            }
            diff = diff - 1;
            tmp14 = null;
          }
          tmp14 = value[diff];
        }
      }
      let tmp19 = null != tmp14;
      if (tmp19) {
        const str2 = tmp14.content;
        let someResult = "" !== str2.trim() || null != tmp14.proposal || null != tmp14.clarification || null != tmp14.intake;
        if (!someResult) {
          const steps = tmp14.steps;
          someResult = steps.some((kind) => {
            const TERMINAL_STEP_KINDS = conjureStepTimeline.TERMINAL_STEP_KINDS;
            const hasItem = TERMINAL_STEP_KINDS.has(kind.kind) && "terminal_error" !== kind.kind;
            return hasItem;
          });
        }
        tmp19 = someResult;
      }
      if (tmp19) {
        const _Date = Date;
        const result1 = obj6.set(projectId, Date.now());
      } else {
        map1.delete(projectId);
      }
      const value2 = map.get(projectId);
      if (null != value2) {
        let diff1 = value2.length - 1;
        if (0 <= diff1) {
          while ("assistant" !== value2[diff1].role) {
            diff1 = diff1 - 1;
          }
          if (null == value2[diff1].finished_at) {
            const obj8 = conjureChatTurns;
            if (obj8.turnSettled(value2[diff1])) {
              const items = [];
              set = map.set;
              const arraySpreadResult = HermesBuiltin.arraySpread(items, value2.slice(0, diff1), 0);
              const obj7 = { finished_at: Date.now() };
              const merged = Object.assign(tmp25);
              const _Date2 = Date;
              items[arraySpreadResult] = obj7;
              HermesBuiltin.arraySpread(items, value2.slice(diff1 + 1), arraySpreadResult + 1);
              const result2 = set(projectId, items);
            }
          }
        }
      }
    }
  }
}
function purgeProject(projectId) {
  let deleteResult = map.delete(projectId);
  const deleteResult1 = map11.delete(projectId);
  const deleteResult2 = set2.delete(projectId);
  const deleteResult3 = map1.delete(projectId);
  const deleteResult4 = map2.delete(projectId);
  const deleteResult5 = map3.delete(projectId);
  const deleteResult6 = map4.delete(projectId);
  const deleteResult7 = map5.delete(projectId);
  const deleteResult8 = set.delete(projectId);
  const deleteResult9 = map6.delete(projectId);
  const deleteResult10 = set1.delete(projectId);
  const deleteResult11 = map7.delete(projectId);
  map8.delete(projectId);
  const deleteResult13 = map9.delete(projectId);
  map10.delete(projectId);
  const index = closure_14.indexOf(projectId);
  const arr = closure_14;
  if (-1 !== index) {
    arr.splice(index, 1);
  }
  if (!deleteResult) {
    deleteResult = deleteResult13;
  }
  if (!deleteResult) {
    deleteResult = deleteResult1;
  }
  if (!deleteResult) {
    deleteResult = deleteResult2;
  }
  if (!deleteResult) {
    deleteResult = deleteResult3;
  }
  if (!deleteResult) {
    deleteResult = deleteResult4;
  }
  if (!deleteResult) {
    deleteResult = deleteResult5;
  }
  if (!deleteResult) {
    deleteResult = deleteResult6;
  }
  if (!deleteResult) {
    deleteResult = deleteResult7;
  }
  if (!deleteResult) {
    deleteResult = deleteResult8;
  }
  if (!deleteResult) {
    deleteResult = deleteResult9;
  }
  if (!deleteResult) {
    deleteResult = deleteResult10;
  }
  if (!deleteResult) {
    deleteResult = deleteResult11;
  }
  if (!deleteResult) {
    deleteResult = tmp17;
  }
  return deleteResult;
}
function applyAgentReactions(items) {
  map = new Map();
  const iter = items[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    if ("assistant" === nextResult.role) {
      let steps = tmp2.steps;
      let tmp3 = steps;
      for (const item10022 of steps) {
        let tmp4 = item10022;
        if ("reaction" === item10022.kind) {
          if (null != tmp4.message_id) {
            let obj2 = map(7979);
            let result = obj2.agentReactionFromStep(tmp4);
            if (null != result) {
              let result1 = map.set(tmp4.message_id, tmp10);
            }
          }
        }
        continue;
      }
    }
    continue;
  }
  let mapped = items;
  if (0 !== map.size) {
    mapped = items.map((role) => {
      let value;
      if ("user" === role.role) {
        value = map.get(role.id);
      }
      let tmp3 = role;
      if (null != value) {
        tmp3 = role;
        const obj = conjureAgentReaction;
        if (!obj.sameAgentReaction(role.agentReaction, value)) {
          const obj2 = { agentReaction: value };
          const merged = Object.assign(role);
          tmp3 = obj2;
        }
      }
      return tmp3;
    });
  }
  return mapped;
}
function nextTurnPlaceholder(value5, findIndexResult) {
  let sum = findIndexResult + 1;
  if (sum < value5.length) {
    do {
      if ("user" !== value5[sum].role) {
        let tmp6 = require;
        let obj3 = conjureChatTurns;
        if (!obj3.isOutsideTurn(value5[sum])) {
          let tmp3 = value5[sum];
          let everyResult = null != tmp3;
          if (everyResult) {
            let str = "assistant";
            everyResult = "assistant" === tmp3.role;
          }
          if (everyResult) {
            everyResult = null == tmp3.turn_id;
          }
          if (everyResult) {
            let steps = tmp3.steps;
            everyResult = steps.every(f95602);
          }
          if (everyResult) {
            let tmp6Result = tmp6(7976);
            everyResult = !tmp6Result.isOutsideTurn(tmp3);
          }
          if (everyResult) {
            let tmp6Result2 = tmp6(7976);
            everyResult = !tmp6Result2.turnSettled(tmp3);
          }
          let num = -1;
          if (everyResult) {
            num = sum;
          }
          return num;
        }
      }
      sum = sum + 1;
    } while (sum < value5.length);
  }
  return -1;
}
function handleTurnSummary(arg0) {
  let nonce;
  let projectId;
  ({ projectId, nonce } = arg0);
  if (null != nonce) {
    const value = map5.get(projectId);
    let num;
    const obj = map5;
    if (value != null) {
      num = value.nonce;
    }
    if (num == null) {
      num = 0;
    }
    if (nonce > num) {
      const obj2 = { text: tmp, nonce };
      const result = obj.set(projectId, obj2);
    }
  }
  return false;
}
let closure_3 = ["disposition"];
let closure_4 = ["disposition"];
let closure_5 = ["disposition"];
let closure_6 = ["finished", "finished_at", "settledAsIdle"];
let closure_7 = ["disposition"];
let map = new Map();
const map1 = new Map();
const map2 = new Map();
const gesture = [];
const map3 = new Map();
const map4 = new Map();
const map5 = new Map();
let set = new Set();
const map6 = new Map();
let set1 = new Set();
const map7 = new Map();
const map8 = new Map();
const map9 = new Map();
const map10 = new Map();
let closure_25 = [];
const Store = get_initializedDefault.Store;
class ConjureChatStore extends Store {
  initialize() {
    this.waitFor(ConjureProjectStore);
  }
  getMessages(arg0) {
    let value = map.get(arg0);
    if (value == null) {
      value = closure_25;
    }
    return value;
  }
  getQueuedMessages(arg0) {
    let value = map9.get(arg0);
    if (value == null) {
      value = closure_25;
    }
    return value;
  }
  hasPendingSettingsRequest(arg0) {
    const messages = this.getMessages(arg0);
    return null != tmp && "assistant" === tmp.role && null != tmp.settingsRequest && !tmp.setupRequestCanceled;
  }
  isThinking(id) {
    const obj = conjureChatTurns;
    return obj.hasOpenTurn(map.get(id));
  }
  hasLoadedHistory(projectId) {
    return map11.has(projectId);
  }
  isHistoryUnavailable(projectId) {
    return set2.has(projectId);
  }
  getFinishedAt(id) {
    let tmp = null;
    const obj = conjureChatTurns;
    if (!obj.hasOpenTurn(map.get(id))) {
      let value = map1.get(id);
      if (value == null) {
        value = null;
      }
      tmp = value;
    }
    return tmp;
  }
  getProjectUsage(projectId) {
    let value = map3.get(projectId);
    if (value == null) {
      value = null;
    }
    return value;
  }
  getThinkingActivity(projectId) {
    let value = map4.get(projectId);
    if (value == null) {
      value = null;
    }
    return value;
  }
  getTurnSummary(projectId) {
    let value = map5.get(projectId);
    if (value == null) {
      value = null;
    }
    return value;
  }
  isCompacting(projectId) {
    return set.has(projectId);
  }
  getModelRetry(projectId) {
    let value = map6.get(projectId);
    if (value == null) {
      value = null;
    }
    return value;
  }
  isSaving(arg0) {
    const hasItem = set1.has(arg0) || map7.has(arg0);
    return hasItem;
  }
  getActivityOrderedProjectIds() {
    return closure_14.slice();
  }
}
const prototype = ConjureChatStore.prototype;
const map11 = new Map();
let set2 = new Set();
let obj = {
  LOGOUT: function handleLogout() {
    const obj = map;
    if (0 === map.size) {
      if (0 === map1.size) {
        if (0 === map2.size) {
          if (0 === map3.size) {
            if (0 === map4.size) {
              if (0 === map5.size) {
                if (0 === set.size) {
                  if (0 === map6.size) {
                    if (0 === set1.size) {
                      if (0 === map11.size) {
                        if (0 === set2.size) {
                          if (0 === map9.size) {
                            if (0 === closure_14.length) {
                              return false;
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
    obj.clear();
    map1.clear();
    map2.clear();
    map3.clear();
    map4.clear();
    map5.clear();
    set.clear();
    map6.clear();
    set1.clear();
    map7.clear();
    map8.clear();
    map11.clear();
    set2.clear();
    map9.clear();
    map10.clear();
    closure_14.length = 0;
  },
  CONJURE_CHAT_HISTORY_SET: function handleChatHistorySet(arg0) {
    let cursor;
    let degraded;
    let entries;
    let items;
    let projectId;
    ({ projectId, entries, cursor, degraded } = arg0);
    set1 = undefined;
    let c1;
    let num;
    let tmp = map11;
    let value = map11.get(projectId);
    if (map11.has(projectId)) {
      let value2 = map.get(projectId);
      if (value2 == null) {
        value2 = [];
      }
      items = value2;
    } else {
      items = [];
    }
    let tmp5 = cursor;
    if (cursor == null) {
      tmp5 = null;
    }
    const result = set(projectId, tmp5);
    if (true === degraded) {
      set2.add(projectId);
    } else {
      set2.delete(projectId);
    }
    map4.delete(projectId);
    tmp.set.delete(projectId);
    map6.delete(projectId);
    set1.delete(projectId);
    map7.delete(projectId);
    map9.delete(projectId);
    map10.delete(projectId);
    const self = this;
    set1 = new Set();
    const found = entries.filter((id) => {
      let tmp = null == id.id;
      if (!tmp) {
        const hasItem = set1.has(id.id);
        let flag = !hasItem;
        const obj = set1;
        if (flag) {
          obj.add(id.id);
          flag = true;
        }
        tmp = flag;
      }
      return tmp;
    });
    let obj = conjureChatHistory;
    const messagesFromHistoryResult = obj.messagesFromHistory(found);
    c1 = messagesFromHistoryResult;
    num = -1;
    if (null != cursor) {
      num = -1;
      if (true !== degraded) {
        num = messagesFromHistoryResult.findIndex((id) => null != id.id);
      }
    }
    let num2 = -1;
    if (-1 !== num) {
      num2 = items.findIndex((id) => id.id === _undefined[num].id);
    }
    if (-1 !== num2) {
      if (value == null) {
        value = null;
      }
      tmp.set(projectId, value);
    }
    let tmp23 = messagesFromHistoryResult;
    set3 = map.set;
    const tmp22 = applyAgentReactions;
    if (-1 !== num2) {
      const items1 = [];
      const arraySpreadResult = HermesBuiltin.arraySpread(items1, items.slice(0, num2), 0);
      HermesBuiltin.arraySpread(items1, messagesFromHistoryResult.slice(num), arraySpreadResult);
      tmp23 = items1;
    }
    set3(projectId, tmp22(tmp23));
    recordThinkingTransition(projectId);
  },
  CONJURE_CHAT_HISTORY_PREPEND: function handleChatHistoryPrepend(cursor) {
    let entries;
    let projectId;
    ({ projectId, entries } = cursor);
    set1 = undefined;
    const result = map11.set(projectId, cursor.cursor);
    if (0 !== entries.length) {
      let items1 = map.get(projectId);
      const tmp13 = map;
      if (items1 == null) {
        items1 = [];
      }
      const _Set = Set;
      const self = this;
      const self2 = this;
      const obj = conjureChatHistory;
      const messagesFromHistoryResult = obj.messagesFromHistory(entries);
      set1 = new Set(items1.flatMap((id) => {
        let items;
        if (null == id.id) {
          items = [];
        } else {
          items = [id.id];
        }
        return items;
      }));
      let items = [];
      set = tmp13.set;
      HermesBuiltin.arraySpread(items, items1, HermesBuiltin.arraySpread(items, messagesFromHistoryResult.filter((id) => {
        const tmp = null == id.id || !set1.has(id.id);
        return tmp;
      }), 0));
      const result1 = set(projectId, applyAgentReactions(items));
    }
  },
  CONJURE_CHAT_MESSAGE_APPEND: function handleChatMessageAppend(optimisticId) {
    let attachments;
    let content;
    let id;
    let inReplyTo;
    let projectId;
    let timestamp;
    let userId;
    ({ projectId, content, id } = optimisticId);
    optimisticId = optimisticId.optimisticId;
    let num5;
    let c3;
    ({ userId, timestamp, inReplyTo, attachments } = optimisticId);
    let items2 = map.get(projectId);
    if (items2 == null) {
      items2 = [];
    }
    if (!items2.some((id) => id.id === id)) {
      const value2 = map9.get(projectId);
      let someResult;
      if (value2 != null) {
        someResult = value2.some((id) => id.id === id);
      }
      if (true !== someResult) {
        const obj2 = { ts: timestamp, id, userId, inReplyTo, attachments };
        const obj8 = conjureChatHistory;
        const newMessageResult = obj8.newMessage("user", content, obj2);
        let num = -1;
        if (null != optimisticId) {
          num = items2.findIndex((id) => id.id === optimisticId);
        }
        if (-1 !== num) {
          newMessageResult.render_id = items2[num].render_id;
          const items = [];
          set = map.set;
          const arraySpreadResult = HermesBuiltin.arraySpread(items, items2.slice(0, num), 0);
          items[arraySpreadResult] = newMessageResult;
          HermesBuiltin.arraySpread(items, items2.slice(num + 1), arraySpreadResult + 1);
          const result = set(projectId, items);
          recordThinkingTransition(projectId);
        } else {
          const items1 = [];
          items1[HermesBuiltin.arraySpread(items1, items2, 0)] = newMessageResult;
          const tmp30Result = conjureAgentHiddenMessages;
          let result1 = tmp30Result.isConjureAgentHiddenMessage(content);
          if (!result1) {
            const tmp30Result3 = conjureChatTurns;
            result1 = tmp30Result3.hasOpenTurn(obj.get(projectId)) || set1.has(projectId) || map7.has(projectId);
            const hasOpenTurnResult = tmp30Result3.hasOpenTurn(obj.get(projectId)) || set1.has(projectId) || map7.has(projectId);
          }
          let tmp8 = items1;
          if (!result1) {
            let mapped = items1;
            if (items1.some(f95600)) {
              mapped = items1.map(f95601);
            }
            const push = mapped.push;
            const tmp30Result4 = conjureChatHistory;
            push(tmp30Result4.newMessage("assistant", ""));
            tmp8 = mapped;
          }
          const result2 = obj.set(projectId, tmp8);
          recordThinkingTransition(projectId);
        }
      }
    }
    num5 = -1;
    if (null != optimisticId) {
      num5 = items2.findIndex((id) => id.id === optimisticId);
    }
    if (-1 === num5) {
      return false;
    } else {
      c3 = -1;
      let sum = num5 + 1;
      if (sum < items2.length) {
        const obj5 = conjureChatTurns;
        while (obj5.isOutsideTurn(items2[sum])) {
          sum = sum + 1;
        }
        let everyResult = null != tmp23 && "assistant" === tmp23.role && null == tmp23.turn_id;
        if (everyResult) {
          const steps = tmp23.steps;
          everyResult = steps.every(f95602);
        }
        if (everyResult) {
          const tmp20Result = conjureChatTurns;
          everyResult = !tmp20Result.isOutsideTurn(tmp23);
        }
        if (everyResult) {
          const tmp20Result2 = conjureChatTurns;
          everyResult = !tmp20Result2.turnSettled(tmp23);
        }
        if (everyResult) {
          c3 = sum;
        }
      }
      const result3 = map.set(projectId, items2.filter((item, index) => index !== num5 && index !== c3));
      recordThinkingTransition(projectId);
    }
  },
  CONJURE_CHAT_MESSAGE_DISPOSITION: function handleChatMessageDisposition(arg0) {
    let activeTurnId;
    let closure_129_0;
    let disposition;
    let finished_at;
    let projectId;
    ({ projectId, id: closure_129_0, activeTurnId, disposition } = arg0);
    let c2;
    const value = map9.get(projectId);
    let found;
    if (value != null) {
      found = value.find((id) => id.id === closure_1_0);
    }
    if (null != value) {
      if (null != found) {
        if ("queued" === disposition) {
          return false;
        } else {
          const found1 = value.filter((item) => item !== found);
          if (0 === found1.length) {
            map9.delete(projectId);
            map10.delete(projectId);
          } else {
            const result = obj.set(projectId, found1);
          }
          set = map.set;
          let value4 = map.get(projectId);
          if (value4 == null) {
            value4 = [];
          }
          const items = [];
          items[HermesBuiltin.arraySpread(items, value4, 0)] = found;
          const result1 = set(projectId, items);
        }
      }
    }
    const value5 = map.get(projectId);
    if (null == value5) {
      return false;
    } else {
      const findIndexResult = value5.findIndex((id) => id.id === closure_1_0);
      c2 = findIndexResult;
      if (-1 === findIndexResult) {
        return false;
      } else {
        if ("queued" === disposition) {
          const obj15 = conjureChatTurns;
          const findTurnSegmentResult = obj15.findTurnSegment(value5, activeTurnId);
          let turnSettledResult = -1 !== findTurnSegmentResult;
          if (turnSettledResult) {
            const tmp80Result = conjureChatTurns;
            turnSettledResult = tmp80Result.turnSettled(value5[findTurnSegmentResult]);
          }
          if (turnSettledResult) {
            turnSettledResult = -1 !== nextTurnPlaceholder(value5, findIndexResult);
          }
          if (turnSettledResult) {
            return false;
          } else {
            const tmp14 = nextTurnPlaceholder(value5, findIndexResult);
            const tmp80Result3 = conjureChatTurns;
            const findOpenTurnResult = tmp80Result3.findOpenTurn(value5);
            let tmp16 = null != findOpenTurnResult && findOpenTurnResult !== value5[tmp14];
            if (!tmp16) {
              let tmp17 = -1 === tmp14;
              if (tmp17) {
                const tmp80Result4 = conjureChatTurns;
                tmp17 = tmp80Result4.hasOpenTurn(obj2.get(projectId)) || set1.has(projectId) || map7.has(projectId);
                const hasOpenTurnResult = tmp80Result4.hasOpenTurn(obj2.get(projectId)) || set1.has(projectId) || map7.has(projectId);
              }
              tmp16 = tmp17;
            }
            if (tmp16) {
              const items1 = [];
              set4 = map.set;
              const arraySpreadResult = HermesBuiltin.arraySpread(items1, value5.slice(0, findIndexResult), 0);
              HermesBuiltin.arraySpread(items1, value5.slice(findIndexResult + 1), arraySpreadResult);
              set4(projectId, items1);
              const set5 = map9.set;
              let value6 = obj.get(projectId);
              if (value6 == null) {
                value6 = [];
              }
              const items2 = [];
              const obj3 = { disposition };
              const arraySpreadResult14 = HermesBuiltin.arraySpread(items2, value6, 0);
              const merged = Object.assign(tmp64);
              items2[arraySpreadResult14] = obj3;
              set5(projectId, items2);
              const result2 = map10.set(projectId, activeTurnId);
            }
          }
        }
        let found2 = value5;
        if ("steered" === disposition) {
          found2 = value5.filter((in_reply_to, index) => index <= c2 || in_reply_to.in_reply_to !== closure_1_0 || "queued" !== in_reply_to.acknowledges);
        }
        let arr6 = found2;
        if (found2[findIndexResult].disposition !== disposition) {
          const items3 = [];
          const arraySpreadResult15 = HermesBuiltin.arraySpread(items3, found2.slice(0, findIndexResult), 0);
          const obj4 = { disposition };
          const merged1 = Object.assign(found2[findIndexResult]);
          items3[arraySpreadResult15] = obj4;
          HermesBuiltin.arraySpread(items3, found2.slice(findIndexResult + 1), arraySpreadResult15 + 1);
          arr6 = items3;
        }
        let num7 = -1;
        if ("steered" === disposition) {
          const obj7 = conjureChatTurns;
          num7 = obj7.findTurnSegment(arr6, activeTurnId);
        }
        let tmp30 = num7;
        let arr8 = arr6;
        if ("steered" === disposition) {
          tmp30 = num7;
          arr8 = arr6;
          if (-1 === num7) {
            tmp30 = num7;
            arr8 = arr6;
            if (null != activeTurnId) {
              const obj16 = conjureChatTurns;
              const turnIndex = obj16.resolveTurnIndex(arr6, activeTurnId);
              tmp30 = num7;
              arr8 = arr6;
              if (-1 !== turnIndex) {
                tmp30 = num7;
                arr8 = arr6;
                if (turnIndex < findIndexResult) {
                  const obj5 = { turn_id: activeTurnId };
                  const merged2 = Object.assign(arr6[turnIndex]);
                  if (0 === obj5.steps.length) {
                    const items4 = [];
                    set3 = map.set;
                    const arraySpreadResult17 = HermesBuiltin.arraySpread(items4, arr6.slice(0, turnIndex), 0);
                    const arraySpreadResult18 = HermesBuiltin.arraySpread(items4, arr6.slice(turnIndex + 1, findIndexResult + 1), arraySpreadResult17);
                    items4[arraySpreadResult18] = obj5;
                    HermesBuiltin.arraySpread(items4, arr6.slice(findIndexResult + 1), arraySpreadResult18 + 1);
                    set3(projectId, items4);
                    recordThinkingTransition(projectId);
                  } else {
                    const items5 = [];
                    const arraySpreadResult20 = HermesBuiltin.arraySpread(items5, arr6.slice(0, turnIndex), 0);
                    items5[arraySpreadResult20] = obj5;
                    HermesBuiltin.arraySpread(items5, arr6.slice(turnIndex + 1), arraySpreadResult20 + 1);
                    tmp30 = turnIndex;
                    arr8 = items5;
                  }
                }
              }
            }
          }
        }
        if (-1 !== tmp30) {
          if (tmp30 <= findIndexResult) {
            let sum;
            let everyResult = null != tmp90 && "assistant" === tmp90.role && null == tmp90.turn_id;
            if (everyResult) {
              const steps = tmp90.steps;
              everyResult = steps.every(f95602);
            }
            if (everyResult) {
              const obj9 = conjureChatTurns;
              everyResult = !obj9.isOutsideTurn(tmp90);
            }
            if (everyResult) {
              const obj10 = conjureChatTurns;
              everyResult = !obj10.turnSettled(tmp90);
            }
            if (everyResult) {
              sum = findIndexResult + 2;
            } else {
              sum = findIndexResult + 1;
            }
            const items6 = [, ];
            set2 = map.set;
            const arraySpreadResult22 = HermesBuiltin.arraySpread(items6, arr8.slice(0, tmp30), 0);
            const obj6 = { continued: true, finished_at };
            const merged3 = Object.assign(arr8[tmp30]);
            finished_at = arr8[tmp30].finished_at;
            if (finished_at == null) {
              const _Date = Date;
              finished_at = Date.now();
            }
            items6[arraySpreadResult22] = obj6;
            const arraySpreadResult23 = HermesBuiltin.arraySpread(items6, arr8.slice(tmp30 + 1, findIndexResult + 1), arraySpreadResult22 + 1);
            const obj8 = { turnId: activeTurnId };
            const obj12 = conjureChatHistory;
            items6[arraySpreadResult23] = obj12.newMessage("assistant", "", obj8);
            HermesBuiltin.arraySpread(items6, arr8.slice(sum), arraySpreadResult23 + 1);
            set2(projectId, items6);
            recordThinkingTransition(projectId);
          }
        }
        if (arr8 !== value5) {
          const result3 = obj2.set(projectId, arr8);
        }
        return arr8 !== value5;
      }
    }
  },
  CONJURE_CHAT_SETUP_REQUEST_CANCELED: function handleSetupRequestCanceled(arg0) {
    let projectId;
    ({ projectId, id: require } = arg0);
    let tmp = map;
    const value = map.get(projectId);
    if (null == value) {
      return false;
    } else {
      const findLastIndexResult = value.findLastIndex((secretRequest) => {
        const obj = conjureChatTurns;
        let tmp = obj.setupRequestId(secretRequest) === require;
        if (tmp) {
          let tmp3 = null != secretRequest.secretRequest || null != secretRequest.settingsRequest;
          if (!tmp3) {
            const projectEvent = secretRequest.projectEvent;
            let type;
            if (projectEvent != null) {
              type = projectEvent.type;
            }
            tmp3 = "remixed" === type;
          }
          tmp = tmp3;
        }
        return tmp;
      });
      if (-1 !== findLastIndexResult) {
        if (!value[findLastIndexResult].setupRequestCanceled) {
          let tmp3 = require;
          let obj = { setupRequestCanceled: true };
          set = tmp.set;
          const replaceAt = conjureChatTurns.replaceAt;
          conjureChatTurns;
          const merged = Object.assign(value[findLastIndexResult]);
          const result = set(projectId, replaceAt(value, findLastIndexResult, obj));
        }
      }
      return false;
    }
  },
  CONJURE_CHAT_MESSAGE_REACTION: function handleChatMessageReaction(arg0) {
    let closure_129_0;
    let projectId;
    let reaction;
    ({ projectId, id: closure_129_0, reaction } = arg0);
    const tmp = map;
    const value = map.get(projectId);
    if (null == value) {
      return false;
    } else {
      const findIndexResult = value.findIndex((role) => "user" === role.role && role.id === closure_1_0);
      if (-1 !== findIndexResult) {
        const obj2 = conjureAgentReaction;
        if (!obj2.sameAgentReaction(value[findIndexResult].agentReaction, reaction)) {
          const obj = { agentReaction: reaction };
          set = tmp.set;
          const replaceAt = tmp2(7976).replaceAt;
          conjureChatTurns;
          const merged = Object.assign(value[findIndexResult]);
          const result = set(projectId, replaceAt(value, findIndexResult, obj));
        }
      }
      return false;
    }
  },
  CONJURE_CHAT_MESSAGE_CANCELLED: function handleChatMessageCancelled(withdrawn) {
    let closure_129_0;
    let projectId;
    ({ projectId, id: closure_129_0 } = withdrawn);
    let id;
    withdrawn = withdrawn.withdrawn;
    const value = map9.get(projectId);
    let found;
    if (value != null) {
      found = value.filter((id) => id.id !== closure_1_0);
    }
    const tmp2 = null != value && null != found && found.length !== value.length;
    if (tmp2) {
      if (0 === found.length) {
        map9.delete(projectId);
        map10.delete(projectId);
      } else {
        const result = obj.set(projectId, found);
      }
    }
    const value2 = map.get(projectId);
    const obj2 = map;
    if (null == value2) {
      return tmp2 && undefined;
    } else {
      let tmp7;
      if (true === withdrawn) {
        tmp7 = value2[value2.findIndex(value2, (id) => id.id === closure_1_0) + 1];
      }
      id = null;
      if (null != tmp7) {
        id = null;
        if ("assistant" === tmp7.role) {
          id = null;
          if ("" === tmp7.content) {
            id = null;
            if (null == tmp7.turn_id) {
              id = null;
              if (0 === tmp7.steps.length) {
                id = tmp7.id;
              }
            }
          }
        }
      }
      const found1 = value2.filter((id) => id.id !== closure_1_0 && id.in_reply_to !== tmp && id.id !== id);
      if (found1.length === value2.length) {
        return tmp2 && undefined;
      } else {
        const result1 = obj2.set(projectId, found1);
        if (null != id) {
          recordThinkingTransition(projectId);
        }
      }
    }
  },
  CONJURE_CHAT_SIDE_REPLY: function handleChatSideReply(inReplyTo) {
    let attachments;
    let content;
    let id;
    let projectId;
    let timestamp;
    ({ projectId, id } = inReplyTo);
    inReplyTo = inReplyTo.inReplyTo;
    let obj = map;
    ({ content, timestamp, attachments } = inReplyTo);
    const value = map.get(projectId);
    if (null == value) {
      return false;
    } else if (value.some((id) => id.id === id)) {
      return false;
    } else {
      const value2 = map9.get(projectId);
      let someResult;
      if (value2 != null) {
        someResult = value2.some((id) => id.id === inReplyTo);
      }
      if (true === someResult) {
        return false;
      } else {
        const obj2 = { ts: timestamp, id, attachments };
        const obj6 = id(7978);
        const newMessageResult = obj6.newMessage("assistant", content, obj2);
        newMessageResult.kind = "side_reply";
        newMessageResult.in_reply_to = inReplyTo;
        const findIndexResult = value.findIndex((id) => id.id === inReplyTo);
        if (-1 !== findIndexResult) {
          let sum;
          const disposition = value[findIndexResult].disposition;
          if (null != disposition) {
            newMessageResult.acknowledges = disposition;
          }
          let tmp8 = tmp7;
          if (tmp8) {
            let everyResult = null != tmp9 && "assistant" === tmp9.role && null == tmp9.turn_id;
            if (everyResult) {
              const steps = tmp9.steps;
              everyResult = steps.every(f95602);
            }
            if (everyResult) {
              const tmp23Result = id(7976);
              everyResult = !tmp23Result.isOutsideTurn(tmp9);
            }
            if (everyResult) {
              const tmp23Result3 = id(7976);
              everyResult = !tmp23Result3.turnSettled(tmp9);
            }
            tmp8 = everyResult;
          }
          const items = [];
          const arraySpreadResult = HermesBuiltin.arraySpread(items, value.slice(0, findIndexResult + 1), 0);
          items[arraySpreadResult] = newMessageResult;
          const slice = value.slice;
          if (tmp8) {
            sum = findIndexResult + 2;
          } else {
            sum = findIndexResult + 1;
          }
          const sum1 = arraySpreadResult + 1;
          HermesBuiltin.arraySpread(items, slice(sum), sum1);
          const findLastIndexResult = items.findLastIndex((role) => {
            let tmp = "assistant" === role.role;
            if (tmp) {
              const obj = id(dependencyMap[3]);
              tmp = !obj.isOutsideTurn(role);
            }
            return tmp;
          });
          if ("answered" === disposition) {
            if (-1 !== findLastIndexResult) {
              if (findLastIndexResult < findIndexResult) {
                const tmp23Result4 = id(7976);
                if (!tmp23Result4.turnSettled(items[findLastIndexResult])) {
                  items.splice(findIndexResult + 1, 0, _slicedToArray(items.splice(findLastIndexResult, 1), 1)[0]);
                }
              }
            }
          }
          const result = obj.set(projectId, items);
          if (tmp8) {
            recordThinkingTransition(projectId);
          }
        } else {
          const items1 = [];
          items1[HermesBuiltin.arraySpread(items1, value, 0)] = newMessageResult;
          const result1 = obj.set(projectId, items1);
        }
      }
    }
  },
  CONJURE_CHAT_PUBLISH_NOTICE: function handleChatPublishNotice(arg0) {
    let content;
    let finished_at;
    let id;
    let projectId;
    let publishNotice;
    let timestamp;
    ({ projectId, id } = arg0);
    let obj = map;
    ({ content, timestamp, publishNotice } = arg0);
    const value = map.get(projectId);
    if (null == value) {
      return false;
    } else if (value.some((id) => id.id === id)) {
      return false;
    } else {
      const obj3 = { ts: timestamp, id };
      const obj2 = id(7978);
      const newMessageResult = obj2.newMessage("assistant", content, obj3);
      newMessageResult.kind = "publish_notice";
      newMessageResult.publishNotice = publishNotice;
      newMessageResult.finished = true;
      const findLastIndexResult = value.findLastIndex((role) => {
        let tmp = "assistant" === role.role;
        if (tmp) {
          const obj = id(dependencyMap[3]);
          tmp = !obj.isOutsideTurn(role);
        }
        return tmp;
      });
      let tmp6 = null;
      if (-1 !== findLastIndexResult) {
        tmp6 = null;
        const tmp2Result = id(7976);
        if (!tmp2Result.turnSettled(value[findLastIndexResult])) {
          tmp6 = value[findLastIndexResult];
        }
      }
      if (null != tmp6) {
        if (0 !== tmp6.steps.length) {
          let obj6;
          const items = [, , ];
          set2 = obj.set;
          const arraySpreadResult = HermesBuiltin.arraySpread(items, value.slice(0, findLastIndexResult), 0);
          const obj4 = { continued: true, finished_at };
          const merged = Object.assign(tmp6);
          finished_at = tmp6.finished_at;
          if (finished_at == null) {
            const _Date = Date;
            finished_at = Date.now();
          }
          items[arraySpreadResult] = obj4;
          const arraySpreadResult4 = HermesBuiltin.arraySpread(items, value.slice(findLastIndexResult + 1), arraySpreadResult + 1);
          items[arraySpreadResult4] = newMessageResult;
          const newMessage = tmp2(7978).newMessage;
          id(7978);
          if (null != tmp6.turn_id) {
            obj6 = { turnId: tmp6.turn_id };
            const obj5 = { turnId: tmp6.turn_id };
          } else {
            obj6 = {};
          }
          const sum = arraySpreadResult4 + 1;
          items[sum] = newMessage("assistant", "", obj6);
          set2(projectId, items);
        } else {
          const items1 = [, ];
          set = obj.set;
          const arraySpreadResult5 = HermesBuiltin.arraySpread(items1, value.slice(0, findLastIndexResult), 0);
          const arraySpreadResult6 = HermesBuiltin.arraySpread(items1, value.slice(findLastIndexResult + 1), arraySpreadResult5);
          items1[arraySpreadResult6] = newMessageResult;
          items1[arraySpreadResult6 + 1] = tmp6;
          const result = set(projectId, items1);
        }
      } else {
        const items2 = [];
        items2[HermesBuiltin.arraySpread(items2, value, 0)] = newMessageResult;
        const result1 = obj.set(projectId, items2);
      }
    }
  },
  CONJURE_CHAT_PROJECT_EVENT: function handleChatProjectEvent(arg0) {
    let event;
    let projectId;
    ({ projectId, event } = arg0);
    const value = map.get(projectId);
    const obj = map;
    if (null == value) {
      return false;
    } else if (value.some((id) => id.id === event.id)) {
      return false;
    } else {
      const obj2 = { ts: null, id: null };
      ({ ts: obj4.ts, id: obj4.id } = event);
      const obj3 = conjureChatHistory;
      const newMessageResult = obj3.newMessage("assistant", "", obj2);
      newMessageResult.kind = "project_event";
      newMessageResult.projectEvent = event;
      newMessageResult.finished = true;
      const items = [];
      items[HermesBuiltin.arraySpread(items, value, 0)] = newMessageResult;
      const result = obj.set(projectId, items);
    }
  },
  CONJURE_CHAT_STEP_APPEND: function handleChatStepAppend(turnId) {
    let projectId;
    let step;
    ({ projectId, step } = turnId);
    turnId = turnId.turnId;
    let obj = map;
    const value = map.get(projectId);
    let tmp2 = "preview_ready" !== step.kind;
    if (!tmp2) {
      tmp2 = null != turnId;
    }
    if (!tmp2) {
      let tmp5 = null != value;
      if (tmp5) {
        let obj2 = step(7976);
        tmp5 = -1 !== obj2.resolveTurnIndex(value, undefined);
      }
      tmp2 = tmp5;
    }
    if (tmp2) {
      patchTurn(projectId, turnId, (steps) => {
        const obj = conjureStepTimeline;
        const recordStepResult = obj.recordStep(steps.steps, step);
        let tmp2 = steps;
        if (recordStepResult !== steps.steps) {
          const obj2 = { steps: recordStepResult };
          const merged = Object.assign(steps);
          tmp2 = obj2;
        }
        return tmp2;
      });
      const tmp10 = obj.get(projectId) !== value;
      if (tmp10) {
        recordThinkingTransition(projectId);
      }
      tmp2 = tmp10;
    }
    return tmp2;
  },
  CONJURE_CHAT_TURN_FINISHED: function handleChatTurnFinished(discardSetupRequest) {
    let projectId;
    let turnId;
    ({ projectId, summary: require, turnId } = discardSetupRequest);
    discardSetupRequest = discardSetupRequest.discardSetupRequest;
    let obj = map;
    const awaitsRelease = discardSetupRequest.awaitsRelease;
    const value = map.get(projectId);
    let tmp = null != value;
    if (tmp) {
      if (!discardSetupRequest) {
        discardSetupRequest = value.some((disposition) => null != disposition.disposition);
      }
      tmp = discardSetupRequest;
    }
    if (tmp) {
      const result = obj.set(projectId, value.map((disposition) => {
        const tmp = discardSetupRequest;
        if (tmp) {
          if (null != turnId) {
            const obj = conjureChatTurns;
            if (obj.isSegmentOfTurn(disposition, tmp2)) {
              const obj2 = { secretRequest: undefined, settingsRequest: undefined, awaitingUser: undefined };
              const merged = Object.assign(disposition);
              return obj2;
            }
          }
        }
        if (null == disposition.disposition) {
          return disposition;
        } else {
          disposition = disposition.disposition;
          const tmp8 = _objectWithoutProperties(disposition, closure_5);
          let tmp9 = tmp8;
          if ("queued" !== disposition) {
            const obj3 = { handledMidTurn: true };
            const merged1 = Object.assign(tmp8);
            tmp9 = obj3;
          }
          return tmp9;
        }
      }));
    }
    patchTurn(projectId, turnId, (content) => {
      let str;
      const obj = { finished: true, finished_at: Date.now(), settledAsIdle: undefined, provisionalTodo: undefined, content: str };
      const merged = Object.assign(content);
      if ("" !== content.content) {
        str = content.content;
      } else {
        str = require;
        if (require == null) {
          str = "";
        }
      }
      return obj;
    });
    let obj2 = require("conjureChatTurns");
    if (obj2.hasOpenTurn(obj.get(projectId))) {
      let tmp12 = null != turnId;
      if (tmp12) {
        const value4 = map6.get(projectId);
        let turnId1;
        if (value4 != null) {
          turnId1 = value4.turnId;
        }
        tmp12 = turnId1 === turnId;
      }
      if (tmp12) {
        map6.delete(projectId);
      }
    } else {
      map4.delete(projectId);
      let tmp8 = set;
      set.delete(projectId);
      map6.delete(projectId);
    }
    set1.delete(projectId);
    const tmp19 = true === awaitsRelease && null != turnId;
    if (tmp19) {
      const value5 = obj.get(projectId);
      if (null != value5) {
        const value6 = map7.get(projectId);
        let turnId2;
        const obj6 = map7;
        if (value6 != null) {
          turnId2 = value6.turnId;
        }
        if (turnId2 !== turnId) {
          if (map8.get(projectId) !== turnId) {
            const tmp4Result = require("conjureChatTurns");
            const findTurnSegmentResult = tmp4Result.findTurnSegment(value5, turnId);
            let tmp24 = -1 === findTurnSegmentResult;
            if (!tmp24) {
              const tmp4Result2 = require("conjureChatTurns");
              tmp24 = !tmp4Result2.turnSettled(value5[findTurnSegmentResult]);
            }
            if (!tmp24) {
              let obj3 = { turnId, replayed: false };
              const result1 = obj6.set(projectId, obj3);
            }
          }
        }
      }
    }
    recordThinkingTransition(projectId);
  },
  CONJURE_CHAT_TURN_FINISHING: function handleChatTurnFinishing(arg0) {
    let projectId;
    let replayed;
    let turnId;
    ({ projectId, turnId, replayed } = arg0);
    if (replayed === undefined) {
      replayed = false;
    }
    const value = map.get(projectId);
    let flag = false;
    if (null != value) {
      const value2 = map7.get(projectId);
      let turnId1;
      const obj = map7;
      if (value2 != null) {
        turnId1 = value2.turnId;
      }
      flag = false;
      if (turnId1 !== turnId) {
        flag = false;
        if (map8.get(projectId) !== turnId) {
          const obj2 = conjureChatTurns;
          const findTurnSegmentResult = obj2.findTurnSegment(value, turnId);
          let tmp7 = -1 === findTurnSegmentResult;
          const tmp4 = require;
          if (!tmp7) {
            const tmp4Result = tmp4(7976);
            tmp7 = !tmp4Result.turnSettled(value[findTurnSegmentResult]);
          }
          let flag2 = !tmp7;
          if (flag2) {
            const obj3 = { turnId, replayed };
            const result = obj.set(projectId, obj3);
            flag2 = true;
          }
          flag = flag2;
        }
      }
    }
    return flag && undefined;
  },
  CONJURE_CHAT_TURN_RELEASED: function handleChatTurnReleased(arg0) {
    let projectId;
    let turnId;
    ({ projectId, turnId } = arg0);
    const result = map8.set(projectId, turnId);
    const value = map7.get(projectId);
    let turnId1;
    const obj = map7;
    if (value != null) {
      turnId1 = value.turnId;
    }
    if (turnId1 !== turnId) {
      return false;
    } else {
      obj.delete(projectId);
      releaseQueued(projectId, { keepTags: true });
      const value2 = map.get(projectId);
      const tmp27 = map;
      if (null != value2) {
        const replayed = value.replayed;
        let diff = value2.length - 1;
        let flag = false;
        if (0 <= diff) {
          let tmp10;
          while ("user" !== value2[diff].role) {
            let obj2 = conjureChatTurns;
            flag = false;
            if (obj2.isOutsideTurn(tmp5)) {
              diff = diff - 1;
              flag = false;
            }
          }
          if (null != value2[diff].disposition) {
            tmp10 = "queued" === tmp5.disposition;
          } else {
            tmp10 = !replayed && true !== tmp5.handledMidTurn;
            if (tmp10) {
              const obj3 = conjureAgentHiddenMessages;
              tmp10 = !obj3.isConjureAgentHiddenMessage(tmp5.content);
            }
          }
          flag = tmp10;
        }
        let mapped = value2;
        if (value2.some(f95600)) {
          mapped = value2.map(f95601);
        }
        if (flag) {
          const push = mapped.push;
          const obj4 = conjureChatHistory;
          push(obj4.newMessage("assistant", ""));
        }
        const tmp16 = mapped !== value2 || flag;
        if (tmp16) {
          let tmp17 = mapped;
          set = tmp27.set;
          if (mapped === value2) {
            const items = [];
            HermesBuiltin.arraySpread(items, mapped, 0);
            tmp17 = items;
          }
          const result1 = set(projectId, tmp17);
          recordThinkingTransition(projectId);
        }
      }
    }
  },
  CONJURE_CHAT_INTERRUPTED: function handleChatInterrupted(projectId) {
    projectId = projectId.projectId;
    const value = map.get(projectId);
    const obj = map;
    if (null == value) {
      return false;
    } else {
      const obj2 = conjureChatHistory;
      const newMessageResult = obj2.newMessage("assistant", "");
      newMessageResult.finished = true;
      const _Date = Date;
      newMessageResult.finished_at = Date.now();
      newMessageResult.interrupted = true;
      const items = [];
      items[HermesBuiltin.arraySpread(items, value, 0)] = newMessageResult;
      const result = obj.set(projectId, items);
    }
  },
  CONJURE_CHAT_RUNNING_TURN_SET: function handleChatRunningTurnSet(arg0) {
    let projectId;
    let turnId;
    ({ projectId, turnId } = arg0);
    let value2;
    let obj = map7;
    const value = map7.get(projectId);
    if (null != turnId && null != value && value.turnId !== turnId) {
      obj.delete(projectId);
    }
    let obj2 = map;
    value2 = map.get(projectId);
    if (null == value2) {
      return null != turnId && null != value && value.turnId !== turnId && undefined;
    } else {
      const mapped = value2.map((settledAsIdle, index) => {
        let finished;
        let finished_at;
        if (null != turnId) {
          if (true === settledAsIdle.settledAsIdle) {
            const obj = conjureChatTurns;
            if (obj.isSegmentOfTurn(settledAsIdle, turnId)) {
              ({ finished, finished_at, settledAsIdle } = settledAsIdle);
              return _objectWithoutProperties(settledAsIdle, closure_6);
            }
          }
        }
        let tmp4 = settledAsIdle;
        if ("assistant" === settledAsIdle.role) {
          tmp4 = settledAsIdle;
          const obj6 = conjureChatTurns;
          if (!obj6.isOutsideTurn(settledAsIdle)) {
            tmp4 = settledAsIdle;
            const obj2 = conjureChatTurns;
            if (!obj2.turnSettled(settledAsIdle)) {
              if (null == turnId) {
                let flag2 = false;
                if (null == value2[index].turn_id) {
                  flag2 = false;
                  if (value2[index].steps.length <= 0) {
                    let diff = index - 1;
                    flag2 = false;
                    if (0 <= diff) {
                      flag2 = true;
                      while ("user" !== value2[diff].role) {
                        let obj4 = conjureChatTurns;
                        flag2 = false;
                        if (!obj4.isOutsideTurn(tmp10[diff])) {
                          break;
                        } else {
                          diff = diff - 1;
                          flag2 = false;
                          if (0 > diff) {
                            break;
                          }
                        }
                      }
                    }
                  }
                }
                tmp4 = settledAsIdle;
                if (!flag2) {
                  const obj5 = { finished: true, finished_at: Date.now(), provisionalTodo: undefined, settledAsIdle: true };
                  const merged = Object.assign(settledAsIdle);
                  const _Date = Date;
                  tmp4 = obj5;
                }
              } else {
                tmp4 = settledAsIdle;
                conjureChatTurns;
              }
            }
          }
        }
        return tmp4;
      });
      if (mapped.every((item, index) => item === value2[index])) {
        return null != turnId && null != value && value.turnId !== turnId && undefined;
      } else {
        const result = obj2.set(projectId, mapped);
        recordThinkingTransition(projectId);
      }
    }
  },
  CONJURE_CHAT_STOP_REQUESTED: function handleChatStopRequested(projectId) {
    projectId = projectId.projectId;
    let obj = map;
    const value = map.get(projectId);
    let tmp = null != value;
    if (tmp) {
      const someResult = value.some(conjureChatTurns.stoppable);
      if (someResult) {
        const result = obj.set(projectId, value.map((item) => {
          let tmp = item;
          const obj = conjureChatTurns;
          if (obj.stoppable(item)) {
            const obj2 = { stopRequested: true };
            const merged = Object.assign(item);
            tmp = obj2;
          }
          return tmp;
        }));
      }
      tmp = someResult;
    }
    return tmp;
  },
  CONJURE_CHAT_PROVISIONAL_TODO: function handleChatProvisionalTodo(projectId) {
    let text;
    let turnId;
    projectId = projectId.projectId;
    ({ turnId, text } = projectId);
    const value = map.get(projectId);
    let flag = false;
    const tmp = map;
    if (null != value) {
      const obj = conjureChatTurns;
      const findTurnSegmentResult = obj.findTurnSegment(value, turnId);
      let flag2 = -1 !== findTurnSegmentResult;
      if (flag2) {
        const obj2 = { provisionalTodo: text };
        set = tmp.set;
        const replaceAt = tmp3(7976).replaceAt;
        conjureChatTurns;
        const merged = Object.assign(value[findTurnSegmentResult]);
        const result = set(projectId, replaceAt(value, findTurnSegmentResult, obj2));
        flag2 = true;
      }
      flag = flag2;
    }
    return flag ? undefined : false;
  },
  CONJURE_CHAT_SOURCE_CHECKPOINT: function handleChatSourceCheckpoint(arg0) {
    let _undefined;
    let projectId;
    ({ projectId, turnId: require, sourceSha: importDefault } = arg0);
    let obj = map;
    const value = map.get(projectId);
    let c2 = value;
    if (null == value) {
      return false;
    } else {
      const mapped = value.map((role) => {
        let tmp = role;
        if ("assistant" === role.role) {
          tmp = role;
          if (role.sourceSha !== importDefault) {
            let tmp6 = role;
            const obj = conjureChatTurns;
            if (obj.isSegmentOfTurn(role, require)) {
              const obj2 = { sourceSha: tmp2 };
              const merged = Object.assign(role);
              tmp6 = obj2;
            }
            tmp = tmp6;
          }
        }
        return tmp;
      });
      if (mapped.every((item, index) => item === c2[index])) {
        return false;
      } else {
        const result = obj.set(projectId, mapped);
      }
    }
  },
  CONJURE_CHAT_THINKING_SET: function handleChatThinkingSet(arg0) {
    let activity;
    let projectId;
    ({ projectId, activity } = arg0);
    if (null == activity) {
      const tmp4 = map4.delete(projectId) && undefined;
      return tmp4;
    } else {
      const value = map4.get(projectId);
      const obj = map4;
      if (null != value) {
        if (activity.session === value.session) {
          if (activity.seq <= value.seq) {
            return false;
          }
        }
      }
      const result = obj.set(projectId, activity);
    }
  },
  CONJURE_CHAT_COMPACTING_SET: function handleChatCompactingSet(arg0) {
    let compacting;
    let projectId;
    ({ projectId, compacting } = arg0);
    if (compacting === set.has(projectId)) {
      return false;
    } else if (compacting) {
      set.add(projectId);
    } else {
      set.delete(projectId);
    }
  },
  CONJURE_CHAT_RETRY_SET: function handleChatRetrySet(arg0) {
    let projectId;
    let retry;
    let seq;
    let turnId;
    ({ projectId, retry, turnId, seq } = arg0);
    const value = map6.get(projectId);
    let seq1;
    if (null != value && value.turnId === turnId) {
      seq1 = value.seq;
    }
    let tmp5 = !(null != seq && null != seq1 && seq <= seq1);
    if (tmp5) {
      let tmp14;
      if (null == retry) {
        const tmp19 = !(null == value || !(null != value && value.turnId === turnId));
        if (tmp19) {
          map6.delete(projectId);
        }
        tmp14 = tmp19;
      } else {
        let tmp13 = null != turnId;
        if (tmp13) {
          const value2 = map.get(projectId);
          let flag = false;
          if (null != value2) {
            const obj2 = conjureChatTurns;
            const findTurnSegmentResult = obj2.findTurnSegment(value2, turnId);
            if (-1 !== findTurnSegmentResult) {
              const tmp8Result = conjureChatTurns;
              flag = !tmp8Result.turnSettled(value2[findTurnSegmentResult]);
            } else {
              const tmp8Result2 = conjureChatTurns;
              const findOpenTurnResult = tmp8Result2.findOpenTurn(value2);
              let tmp12 = null != findOpenTurnResult && null == findOpenTurnResult.turn_id;
              if (tmp12) {
                const id = findOpenTurnResult.id;
                tmp12 = !id.startsWith(tmp8(7978).TURN_ENTRY_PREFIX);
              }
              flag = tmp12;
            }
          }
          tmp13 = !flag;
        }
        tmp14 = !tmp13;
        if (tmp14) {
          let tmp15 = !tmp2;
          if (null != value && value.turnId === turnId) {
            tmp15 = null != seq && null != seq1;
          }
          if (!tmp15) {
            tmp15 = value.attempt !== retry.attempt;
          }
          if (tmp15) {
            const result = obj.set(projectId, retry);
          }
          tmp14 = tmp15;
        }
      }
      tmp5 = tmp14;
    }
    return tmp5;
  },
  CONJURE_CHAT_SAVING_SET: function handleChatSavingSet(arg0) {
    let projectId;
    let saving;
    ({ projectId, saving } = arg0);
    if (saving === set1.has(projectId)) {
      return false;
    } else if (saving) {
      set1.add(projectId);
    } else {
      set1.delete(projectId);
    }
  },
  CONJURE_CHAT_USAGE_SET: function handleChatUsageSet(projectId) {
    const result = map3.set(projectId.projectId, projectId.project);
  },
  CONJURE_CHAT_TURN_PATCH: function handleChatTurnPatch(turnId) {
    let closure_129_0;
    let projectId;
    ({ projectId, patch: closure_129_0 } = turnId);
    patchTurn(projectId, turnId.turnId, (arg0) => {
      const obj = {};
      const merged = Object.assign(arg0);
      const merged1 = Object.assign(secretRequest);
      const tmp4 = null == secretRequest.secretRequest && null == secretRequest.settingsRequest;
      if (!tmp4) {
        ({ secretRequest: obj.secretRequest, settingsRequest: obj.settingsRequest } = secretRequest);
        obj.setupRequestCanceled = undefined;
      }
      if ("todos" in secretRequest) {
        obj.provisionalTodo = undefined;
      }
      return obj;
    });
    recordThinkingTransition(projectId);
  },
  CONJURE_CHAT_CONN_STATE: function handleChatConnState(arg0) {
    let connState;
    let projectId;
    ({ projectId, connState } = arg0);
    if ("connecting" === connState) {
      const tmp19 = map6.delete(projectId) && undefined;
      return tmp19;
    } else {
      if ("closed" !== connState) {
        if ("failed" !== connState) {
          return false;
        }
      }
      let tmp = releaseQueued;
      const tmp2 = releaseQueued(projectId);
      const deleteResult = set.delete(projectId);
      let tmp11 = map4;
      const deleteResult1 = map6.delete(projectId);
      const deleteResult2 = set1.delete(projectId);
      const deleteResult3 = map7.delete(projectId);
      let deleteResult4 = map4.delete(projectId);
      let obj = map;
      const value = map.get(projectId);
      if (null != value) {
        if (value.some((role) => {
          let tmp = "assistant" === role.role;
          if (tmp) {
            const obj = conjureChatTurns;
            tmp = !obj.turnSettled(role);
          }
          return tmp;
        })) {
          const result = obj.set(projectId, value.map((disposition) => {
            let intl;
            let items;
            if (null != disposition.disposition) {
              disposition = disposition.disposition;
              return _objectWithoutProperties(disposition, closure_1_7);
            } else {
              let tmp8 = disposition;
              if ("assistant" === disposition.role) {
                tmp8 = disposition;
                const obj3 = conjureChatTurns;
                const tmp11 = require;
                if (!obj3.turnSettled(disposition)) {
                  const obj = { provisionalTodo: undefined, steps: items };
                  const merged = Object.assign(disposition);
                  items = [];
                  const obj2 = { type: "step", kind: "terminal_error", message: intl.string(_modDef4497.lmiuFX) };
                  const arraySpreadResult = HermesBuiltin.arraySpread(items, disposition.steps, 0);
                  intl = tmp11(tmp12[9]).intl;
                  items[arraySpreadResult] = obj2;
                  tmp8 = obj;
                }
              }
              return tmp8;
            }
          }));
          recordThinkingTransition(projectId);
        }
      }
      if (!deleteResult4) {
        deleteResult4 = deleteResult;
      }
      if (!deleteResult4) {
        deleteResult4 = deleteResult1;
      }
      if (!deleteResult4) {
        deleteResult4 = deleteResult2;
      }
      if (!deleteResult4) {
        deleteResult4 = deleteResult3;
      }
      if (!deleteResult4) {
        deleteResult4 = tmp2;
      }
      return deleteResult4 && undefined;
    }
  },
  CONJURE_TURN_NOTIFICATION: handleTurnSummary,
  CONJURE_TURN_SETTLED: handleTurnSummary,
  CONJURE_PROJECT_CREATE_SUCCESS: function handleProjectCreateSuccess(project) {
    project = project.project;
    const obj = map11;
    if (map11.has(project.id)) {
      return false;
    } else {
      const result = obj.set(project.id, null);
    }
  },
  CONJURE_PROJECT_DELETE_SUCCESS: function handleProjectDeleteSuccess(projectId) {
    if (!purgeProject(projectId.projectId)) {
      return false;
    }
  },
  CONJURE_PROJECTS_FETCH_SUCCESS: function handleProjectsFetchSuccess() {
    const items = [...map.keys(), ...map11.keys(), ...map1.keys(), ...map2.keys(), ...map3.keys(), ...map5.keys()];
    let flag = false;
    set = new Set(items);
    const iter = set[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp3 = nextResult;
      let tmp5 = null == ConjureProjectStore.getProject(nextResult);
      if (tmp5) {
        tmp5 = purgeProject(tmp3);
      }
      if (tmp5) {
        flag = true;
      }
      continue;
    }
    return flag ? undefined : false;
  }
};
const conjureChatStore = new ConjureChatStore(DispatcherDefault, obj);
let result = size.fileFinishedImporting("modules/conjure/chat/ConjureChatStore.tsx");

export default conjureChatStore;
export function getOlderHistoryCursor(arg0) {
  let value = map11.get(arg0);
  if (value == null) {
    value = null;
  }
  return value;
}
