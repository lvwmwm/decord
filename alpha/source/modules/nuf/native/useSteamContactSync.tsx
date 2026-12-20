// Module ID: 15610
// Function ID: 15611
// Name: useSteamContactSync
// Dependencies: [5, 32, 19, 17, 502, 7543, 5241, 1071, 3, 504, 15609, 559, 15567, 15568, 7757, 1288, 6047, 1383, 7758, 8094, 2]
// Exports: default

// Module 15610 (useSteamContactSync)
import LoggerDefault from "Logger" /* 3 */;
import react_native from "react-native" /* 17 */;
import BackoffDefault from "Backoff" /* 559 */;
import BrowserManager from "BrowserManager" /* 6047 */;
import SteamContactSyncConnection from "SteamContactSyncConnection" /* 15567 */;
import SteamContactSyncSettings from "SteamContactSyncSettings" /* 15568 */;
import SteamContactSyncUtils from "SteamContactSyncUtils" /* 15609 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import ConnectedAccountsStore from "ConnectedAccountsStore" /* 7543 */;
import RelationshipStore from "RelationshipStore" /* 5241 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

let c13, c7, c8, closure_1, closure_2, closure_4, closure_6, constants, set, set2;

let c10;
let closure_12;
let unpackModuleId;
const f111495 = (type) => type.type === constants.STEAM && !type.revoked;
function getSteamConnection() {
  const accounts = ConnectedAccountsStore.getAccounts();
  return accounts.find(f111495);
}
const AppState = react_native.AppState;
({ PlatformTypes: c10, RelationshipTypes: unpackModuleId, WebBrowserType: closure_12 } = Constants);
const mobile_nuf_steam_contact_sync = "mobile_nuf_steam_contact_sync";
let c14 = 120000;
let tmp3 = new LoggerDefault("SteamContactSync");
let closure_15 = tmp3;
let result = size.fileFinishedImporting("modules/nuf/native/useSteamContactSync.tsx");

export default function useSteamContactSync(current) {
  let closure_10;
  let closure_12;
  let closure_14;
  let closure_8;
  let first;
  let first1;
  let first2;
  let first3;
  let first4;
  let first5;
  let first6;
  let first7;
  let str;
  let str2;
  let tmp25;
  let tmp28;
  let tmp44;
  function sendFriendRequests() {
    return obj(...arguments);
  }
  let obj = function _sendFriendRequests() {
    obj = _asyncToGenerator(async function(arg0, value) {
      let closure_0 = arg0;
      if (c14 === 2) {
        c14 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else {
        const flag = false;
        if (tmp4 === 3) {
          if (arg0 === 1) {
            throw value;
          } else if (arg0 === 2) {
            const obj2 = { value, done: true };
            return obj2;
          } else {
            return { value: "JSON", done: null };
          }
        } else {
          while (true) {
            let value2;
            let closure_5;
            let next;
            let c3;
            let tmp20;
            let iter3;
            c14 = 2;
            let tmp5 = c13;
            if (0 === c13) {
              if (arg0 === 1) {
                c14 = 3;
                throw value;
              } else if (arg0 === 2) {
                c14 = 3;
                let obj3 = { value, done: true };
                return obj3;
              } else {
                closure_10 = tmp;
                let relationshipType = tmp2;
                let tmp89 = closure_0;
                let c1;
                value2 = undefined;
                set = undefined;
                let _loop;
                let c5;
                let c6;
                let current = ref.current;
                if (callback(current.operation)) {
                  if (!current.busy) {
                    current.busy = true;
                    let sum = current.operation + 1;
                    current.operation = sum;
                    c1 = sum;
                    let tmp34 = closure_2_1("sending");
                    let _Set = Set;
                    let self = this;
                    let self2 = this;
                    set = new Set(first4);
                    _loop = function* _loop(c5, value) {
                      let obj5;
                      let obj8;
                      let v1;
                      userId = c5;
                      if (1 === _loop) {
                        c3 = 0;
                        if (closure_1_17(closure_130_1)) {
                          closure_130_3.add(userId);
                        } else {
                          c5 = 3;
                          const obj9 = { value: { v: "fileFinishedImporting" }, done: true };
                          return obj9;
                        }
                      } else if (c5 === 1) {
                        c5 = 3;
                        throw value;
                      } else if (c5 === 2) {
                        c3 = 0;
                        c5 = 3;
                        const obj10 = { value, done: true };
                        return obj10;
                      } else if (closure_1_17(closure_130_1)) {
                        closure_130_0.sentFriendRequest = true;
                        const sentIds = closure_130_0.sentIds;
                        sentIds.add(userId);
                        closure_130_3.delete(userId);
                        const _Set = Set;
                        const self = this;
                        const self2 = this;
                        set = new Set(closure_130_0.sentIds);
                        _undefined2(set);
                        _loop((arg0) => {
                          const items = [...arg0];
                          set = new Set(items.filter((item) => item !== closure_1_0));
                          return set;
                        });
                        c3 = 0;
                      } else {
                        c3 = 0;
                        c5 = 3;
                        obj = { value: { v: "fileFinishedImporting" }, done: true };
                        return obj;
                      }
                      yield "JSON";
                      if (closure_1_17(_undefined)) {
                        const sentIds2 = current.sentIds;
                        if (!sentIds2.has(userId)) {
                          if (relationshipType.getRelationshipType(userId) === constants.NONE) {
                            c3 = 1;
                            const obj4 = { userId, context: obj5, fromFriendSuggestion: true, steamAccountId: current.resultSteamAccountId };
                            obj5 = { location: _location };
                            _loop = 2;
                            c5 = 1;
                            const obj6 = { value: obj8.addRelationship(obj4, undefined, current(value2[19]).RelationshipErrorUXConfig.SHOW_ONLY_IF_ACTION_NEEDED), done: false };
                            obj8 = _undefined(value2[19]);
                            return obj6;
                          }
                        }
                        set.delete(userId);
                        _loop((arg0) => {
                          const items = [...arg0];
                          set = new Set(items.filter((item) => item !== closure_1_0));
                          return set;
                        });
                        return 0;
                      }
                      return { v: "fileFinishedImporting" };
                    };
                    closure_2 = tmp89;
                    closure_1 = tmp89[Symbol.iterator]();
                    if (closure_1 === undefined) {
                      if (closure_138_17(c1)) {
                        current.busy = false;
                        closure_6 = set;
                        closure_5 = set[Symbol.iterator]();
                        while (closure_5 !== undefined) {
                          constants = 3;
                          c6 = tmp62;
                          let sentIds = current.sentIds;
                          let hasItem = sentIds.has(c6);
                          if (!hasItem) {
                            hasItem = relationshipType.getRelationshipType(c6) !== constants.NONE;
                          }
                          if (hasItem) {
                            let deleteResult = set.delete(c6);
                          }
                          constants = 0;
                          continue;
                        }
                        let tmp80 = closure_138_8(set);
                        let str9 = "ok";
                        let tmp81 = closure_138_1;
                        if (set.size > 0) {
                          str9 = "send_failed";
                        }
                        let tmp81Result = tmp81(str9);
                      }
                    } else {
                      constants = 1;
                      c5 = tmp41;
                      let tmp95 = _loop(c5);
                      let iter4 = tmp95[tmp87.iterator]();
                      let str20 = "iterator is not an object";
                      let ensureObjectResult = HermesBuiltin.ensureObject("iterator is not an object");
                      next = iter4.next;
                      c3 = undefined;
                    }
                  }
                }
                c14 = 3;
                return { value: "JSON", done: null };
              }
            } else if (1 === tmp5) {
              constants = 0;
              closure_1.return();
              throw closure_1_12;
            } else {
              if (2 === tmp5) {
                constants = 2;
                if (arg0 === 1) {
                  c14 = 3;
                  throw value;
                } else {
                  c3 = value;
                  if (arg0 === 2) {
                    c3 = value;
                    constants = 1;
                    let str6 = "return";
                    let method = HermesBuiltin.getMethod("return");
                    if (method === undefined) {
                      constants = 0;
                      closure_1.return();
                      c14 = 3;
                      let obj4 = { value, done: true };
                      return obj4;
                    } else {
                      let iter2 = method(c3);
                      let str7 = "iterator.return() did not return an object";
                      let ensureObjectResult1 = HermesBuiltin.ensureObject("iterator.return() did not return an object");
                      if (iter2.done) {
                        constants = 0;
                        value = iter2.value;
                        closure_1.return();
                        c14 = 3;
                        obj = { value, done: true };
                        return obj;
                      } else {
                        c13 = 2;
                        c14 = 1;
                        return iter2;
                      }
                    }
                  } else {
                    constants = 1;
                    tmp20 = value;
                  }
                }
              } else if (3 === tmp5) {
                constants = 1;
                let str = "throw";
                let tmp10 = closure_1_12;
                let method1 = HermesBuiltin.getMethod("throw");
                if (method1 === undefined) {
                  let str3 = "return";
                  let method2 = HermesBuiltin.getMethod("return");
                  if (method2 !== undefined) {
                    let str4 = "iterator.return() did not return an object";
                    let ensureObjectResult2 = HermesBuiltin.ensureObject("iterator.return() did not return an object");
                  }
                  let str5 = "yield* delegate must have a .throw() method";
                  throw new TypeError("yield* delegate must have a .throw() method");
                } else {
                  let iter = method1(tmp10);
                  let str2 = "iterator.throw() did not return an object";
                  let ensureObjectResult3 = HermesBuiltin.ensureObject("iterator.throw() did not return an object");
                  if (iter.done) {
                    iter3 = iter;
                  } else {
                    c13 = 2;
                    c14 = 1;
                    return iter;
                  }
                }
              } else {
                constants = 0;
                closure_5.return();
                throw closure_1_12;
              }
              value2 = iter3.value;
              if (0 !== value2) {
                let tmp49 = value2;
                if (tmp49) {
                  constants = 0;
                  let v = value2.v;
                  closure_1.return();
                  c14 = 3;
                  let obj5 = { value: v, done: true };
                  return obj5;
                }
              }
              constants = 0;
            }
            iter3 = next(tmp20);
            let str8 = "iterator.next() did not return an object";
            let ensureObjectResult4 = HermesBuiltin.ensureObject("iterator.next() did not return an object");
            if (!iter3.done) {
              c13 = 2;
              c14 = 1;
              return iter3;
            }
          }
        }
      }
    });
    return obj(...arguments);
  };
  obj = first3;
  [first, importDefault] = first3.useState("intro");
  [first1, dependencyMap] = first3.useState(null);
  const useState = first3.useState;
  set = new Set();
  [first2, _slicedToArray] = useState(set);
  const useState2 = first3.useState;
  const set1 = new Set();
  [first3, AppState] = useState2(set1);
  const useState3 = first3.useState;
  set2 = new Set();
  [first4, closure_8] = useState3(set2);
  let tmp14 = dependencyMap;
  let obj2 = first(504);
  let items = [first5];
  const items1 = [first4, first3];
  const stateFromStores = obj2.useStateFromStores(items, () => {
    let relationshipType;
    obj = SteamContactSyncUtils;
    return obj.countSteamContactSyncAddableFriends(first4, first3, (arg0) => relationshipType.getRelationshipType(arg0));
  }, items1);
  [first5, closure_10] = first3.useState(0);
  [first6, closure_12] = first3.useState(0);
  [first7, closure_14] = first3.useState(false);
  const ref = first3.useRef(current);
  ref.current = current;
  let obj3 = { active: false, busy: false, linking: false, linkSucceeded: false, pendingSearchOperation: null, linkStatus: "unknown", browserOpeningOperation: null, browserConnectionPending: false, browserConnectionChecking: false, browserConnectionScheduled: false, browserConnectionDeadline: 0, browserConnectionIds: new Set(), browserConnectionState: null, browserConnectionBackoff: tmp25, appState: str, linkGeneration: 0, linkTimer: null, returnTimer: null, operation: 0, userId: first4.getId(), controller: null, unregisterLinks: new Set(), sentFriendRequest: false, sentIds: new Set(), resultSteamAccountId: "formatToPlainString", needsLinkSettingsSave: null, settingsState: false, routerOwnsSettings: false, exitSaveQueued: null, backoff: tmp28 };
  const useRef = first3.useRef;
  let tmp24 = importDefault;
  new Set();
  tmp25 = new BackoffDefault(1000, 8000);
  str = AppState.currentState;
  if (str == null) {
    str = "active";
  }
  new Set();
  new Set();
  tmp28 = new BackoffDefault(1000, 8000);
  let closure_16 = useRef(obj3);
  const callback = obj.useCallback((arg0) => {
    const current = closure_16.current;
    const active = current.active && current.operation === arg0 && current.userId === AuthenticationStore.getId();
    return active;
  }, []);
  const callback1 = obj.useCallback(() => {
    const current = closure_16.current;
    if (null != current.returnTimer) {
      const _clearTimeout = clearTimeout;
      clearTimeout(current.returnTimer);
    }
    current.returnTimer = null;
  }, []);
  const items2 = [callback1];
  const callback2 = obj.useCallback(() => {
    const current = closure_16.current;
    if (null != current.linkTimer) {
      const _clearTimeout = clearTimeout;
      clearTimeout(current.linkTimer);
    }
    current.linkTimer = null;
    callback1();
  }, items2);
  const items3 = [callback2];
  const callback3 = obj.useCallback(() => {
    const current = closure_16.current;
    callback2();
    current.linking = false;
    current.linkSucceeded = false;
    current.pendingSearchOperation = null;
    current.linkGeneration = current.linkGeneration + 1;
    current.browserConnectionPending = false;
    current.browserConnectionScheduled = false;
    const browserConnectionBackoff = current.browserConnectionBackoff;
    browserConnectionBackoff.cancel();
    const unregisterLinks = current.unregisterLinks;
    for (const item10016 of unregisterLinks) {
      let item10016Result = item10016();
      continue;
    }
    const unregisterLinks2 = current.unregisterLinks;
    unregisterLinks2.clear();
  }, items3);
  const callback4 = obj.useCallback(() => {
    const current = closure_16.current;
    const userId = current.userId;
    if (current.routerOwnsSettings) {
      current.needsLinkSettingsSave = false;
    } else {
      const tmp = null;
      let exitSaveQueued = null == userId;
      if (!exitSaveQueued) {
        exitSaveQueued = userId !== AuthenticationStore.getId();
      }
      if (!exitSaveQueued) {
        exitSaveQueued = current.exitSaveQueued;
      }
      if (!exitSaveQueued) {
        exitSaveQueued = !current.needsLinkSettingsSave;
      }
      if (!exitSaveQueued) {
        const tmp3 = require;
        const tmp4 = dependencyMap;
        obj = SteamContactSyncConnection;
        exitSaveQueued = obj.hasDisconnectedSteamContactSyncConnection(userId);
      }
      if (!exitSaveQueued) {
        current.exitSaveQueued = true;
        let obj2 = SteamContactSyncSettings;
        const result = obj2.queueSteamContactSyncSave(_asyncToGenerator(async (arg0, value) => {
          let _undefined;
          let id;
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
            let c3;
            try {
              c4 = 2;
              if (0 === c2) {
                if (arg0 === 1) {
                  c4 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c4 = 3;
                  const obj3 = { value, done: true };
                  return obj3;
                } else {
                  closure_1 = tmp;
                  c3 = 1;
                  if (current.needsLinkSettingsSave) {
                    const settingsState = tmp18.settingsState;
                    const tmp10 = _undefined(c2[13]);
                    _undefined = settingsState;
                    const saveSteamContactSyncSettings = tmp10.saveSteamContactSyncSettings;
                    if (settingsState == null) {
                      _undefined = undefined;
                    }
                    c2 = 2;
                    c4 = 1;
                    const obj4 = {
                      value: saveSteamContactSyncSettings(() => closure_1_1 === id.getId(), () => {
                                  _undefined.needsLinkSettingsSave = false;
                                }, _undefined),
                      done: false
                    };
                    return obj4;
                  } else {
                    c3 = 0;
                    c4 = 3;
                    return { value: "JSON", done: null };
                  }
                }
              } else {
                if (1 === tmp4) {
                  c3 = 0;
                  logger.info("Steam connection settings could not be saved");
                } else if (arg0 === 1) {
                  c4 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c3 = 0;
                  c4 = 3;
                  obj = { value, done: true };
                  return obj;
                } else {
                  c3 = 0;
                }
                c4 = 3;
                return { value: "JSON", done: null };
              }
            } catch (tmp12) {
              if (0 === c3) {
                c4 = 3;
                throw tmp12;
              } else {
                c2 = 1;
              }
            }
          }
        }));
      }
    }
  }, []);
  const items4 = [callback3, callback4];
  const items5 = [callback2, callback1, callback];
  const callback5 = obj.useCallback(() => {
    let str = arg0;
    if (arg0 === undefined) {
      str = "unspecified";
    }
    const current = closure_16.current;
    if (current.active) {
      obj = { reason: str, operation: current.operation };
      ref.info("Completing Steam step", obj);
      callback4();
      current.active = false;
      current.busy = false;
      current.operation = current.operation + 1;
      const controller = current.controller;
      if (controller != null) {
        controller.abort();
      }
      callback3();
      const backoff = current.backoff;
      backoff.cancel();
      const current2 = ref.current;
      if (current2 != null) {
        const tmp12 = current.userId !== AuthenticationStore.getId() || !current.sentFriendRequest;
        current2(tmp12);
      }
    }
  }, items4);
  const callback6 = obj.useCallback((arg0, arg1, arg2) => {
    let closure_0 = arg0;
    closure_1 = arg2;
    const tmp = callback2();
    const current = closure_16.current;
    current.linkTimer = setTimeout(() => {
      let tmp2 = callback(closure_0);
      if (tmp2) {
        tmp2 = current.linking || current.pendingSearchOperation === tmp;
      }
      if (tmp2) {
        current.linkTimer = null;
        callback1();
        current.browserOpeningOperation = null;
        if (null == closure_1) {
          current.operation = current.operation + 1;
          current.busy = false;
          current.linking = false;
          closure_1("intro");
        } else {
          tmp8();
        }
      }
    }, arg1);
  }, items5);
  const useCallback = obj.useCallback;
  first2(function*(arg0, value) {
    let obj4;
    closure_0 = arg0;
    closure_1 = value;
    if (c5 === 2) {
      c5 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        let obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        let current;
        c5 = 2;
        const tmp4 = c4;
        if (0 === c4) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_3 = tmp4;
            closure_2 = tmp;
            current = undefined;
            c4 = 1;
            c5 = 1;
            const obj5 = {
              value: obj4.queueSteamContactSyncSave(first2(function*(arg0, value) {
                        if (c0 === 2) {
                          c0 = 3;
                          throw new TypeError("Generator functions may not be called on executing generators");
                        } else if (tmp2 === 3) {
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
                            c0 = 2;
                            if (arg0 === 1) {
                              c0 = 3;
                              throw value;
                            } else if (arg0 === 2) {
                              c0 = 3;
                              obj = { value, done: true };
                              return obj;
                            } else {
                              c0 = 3;
                              return { value: "JSON", done: null };
                            }
                          } catch (tmp3) {
                            c0 = 3;
                            throw tmp3;
                          }
                        }
                      })),
              done: false
            };
            obj4 = closure_0(closure_2_2[13]);
            return obj5;
          }
        } else {
          if (1 === tmp4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj6 = { value, done: true };
              return obj6;
            } else if (callback(closure_0)) {
              current = ref.current;
              current.busy = false;
              const str = "active";
              if ("active" === current.appState) {
                c4 = 2;
                c5 = 1;
                const obj7 = { value: closure_1(), done: false };
                return obj7;
              } else {
                closure_1_14(true);
                closure_1("failed");
              }
            }
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            obj = { value, done: true };
            return obj;
          }
          c5 = 3;
          return { value: "JSON", done: null };
        }
      } catch (tmp22) {
        c5 = 3;
        throw tmp22;
      }
    }
  });
  const items6 = [callback];
  const callback7 = useCallback(function() {
    return closure_0(...arguments);
  }, items6);
  const items7 = [callback7, callback6];
  const callback8 = obj.useCallback((pendingSearchOperation, arg1) => {
    let closure_0 = pendingSearchOperation;
    closure_1 = arg1;
    const current = closure_16.current;
    current.pendingSearchOperation = pendingSearchOperation;
    callback6(pendingSearchOperation, closure_14, () => {
      current.pendingSearchOperation = null;
      current.linking = false;
      current.linkSucceeded = false;
      if ("active" !== current.appState) {
        current.busy = false;
        closure_14(true);
        closure_1("failed");
      } else {
        current.busy = true;
        callback7(pendingSearchOperation, closure_1);
      }
    });
  }, items7);
  function findFriends() {
    return closure_0(...arguments);
  }
  const useCallback2 = obj.useCallback;
  first = first2(function*(arg0, value) {
    let closure_5;
    let obj14;
    let status;
    let status2;
    let tmp106;
    if (c8 === 2) {
      c8 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        let obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      let tmp199;
      let c6;
      try {
        let _null;
        let steamContactSyncLinkEpoch;
        let id;
        let tmp;
        let body;
        let length;
        let friend_suggestions;
        let HTTP;
        let current;
        c8 = 2;
        const tmp4 = c7;
        if (0 === c7) {
          if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            c8 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            _null = undefined;
            steamContactSyncLinkEpoch = undefined;
            id = undefined;
            tmp = undefined;
            tmp199 = undefined;
            body = undefined;
            length = undefined;
            friend_suggestions = undefined;
            HTTP = undefined;
            current = ref.current;
            if (callback(current.operation)) {
              if (!current.busy) {
                callback3();
                current.busy = true;
                const sum = current.operation + 1;
                current.operation = sum;
                _null = sum;
                const obj13 = status(closure_2_2[12]);
                steamContactSyncLinkEpoch = obj13.getSteamContactSyncLinkEpoch();
                current.resultSteamAccountId = undefined;
                const _AbortController = AbortController;
                const self3 = this;
                const self4 = this;
                const abortController = new AbortController();
                current.controller = abortController;
                _null("searching");
                closure_1_14(false);
                c6 = 2;
                const tmp188 = closure_2_16();
                const accounts = closure_2_8.getAccounts();
                const found = accounts.filter((type) => type.type === constants.STEAM && !type.revoked);
                id = undefined;
                if (1 === found.length) {
                  id = found[0].id;
                }
                if (null != tmp188) {
                  if (!tmp188.friendSync) {
                    c6 = 3;
                    c7 = 5;
                    c8 = 1;
                    const obj4 = { value: obj14.setFriendSync(constants.STEAM, tmp188.id, true), done: false };
                    obj14 = findFriends(closure_2_2[14]);
                    return obj4;
                  }
                }
                HTTP = status(closure_2_2[15]).HTTP;
                const obj5 = { url: "/users/@me/connections/steam/friend-matches", oldFormErrors: true, rejectWithError: true, retries: 0, timeout: 20000, signal: current.controller.signal };
                c7 = 4;
                c8 = 1;
                const obj6 = { value: HTTP.post(obj5), done: false };
                return obj6;
              }
            }
          }
        } else if (1 === tmp4) {
          c6 = 0;
          HTTP = callback;
          const tmp171 = tmp199;
          if (callback(_null)) {
            current.busy = false;
          }
          throw tmp171;
        } else {
          if (2 === tmp4) {
            c6 = 1;
            HTTP = tmp199.status;
            status = HTTP;
            const info2 = logger.info;
            if (HTTP == null) {
              status = null;
            }
            const obj7 = { status, operation: _null };
            HTTP = info2("Match search POST failed", obj7);
            if (callback(_null)) {
              let str2 = "failed";
              const tmp161 = _null;
              if (429 === HTTP) {
                str2 = "rate_limited";
              }
              tmp161(str2);
            }
          } else if (3 === tmp4) {
            HTTP = tmp199;
            c6 = 2;
            const status3 = tmp199;
            status = status3.status;
            _null = status;
            const info = logger.info;
            if (status == null) {
              _null = null;
            }
            const obj8 = { status: _null, operation: _null };
            HTTP = info("Friend-sync PATCH failed", obj8);
            if (callback(_null)) {
              _null("settings_failed");
            }
            c6 = 0;
            HTTP = callback;
            if (callback(_null)) {
              current.busy = false;
            }
            c8 = 3;
            const obj9 = { value: undefined, done: true };
            return obj9;
          } else if (4 === tmp4) {
            if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 0;
              if (callback(_null)) {
                current.busy = false;
              }
              c8 = 3;
              const obj10 = { value, done: true };
              return obj10;
            } else {
              tmp199 = value;
              const obj11 = { status: tmp199.status, operation: _null };
              HTTP = logger.info("Match search POST completed", obj11);
              if (callback(_null)) {
                body = tmp199.body;
                if ("not_connected" === body.status) {
                  HTTP = status(closure_2_2[12]);
                  if (steamContactSyncLinkEpoch !== HTTP.getSteamContactSyncLinkEpoch()) {
                    HTTP = status(closure_2_2[13]);
                    c7 = 6;
                    c8 = 1;
                    const obj12 = {
                      value: HTTP.queueSteamContactSyncSave(first2(function*(arg0, value) {
                                        if (c0 === 2) {
                                          c0 = 3;
                                          throw new TypeError("Generator functions may not be called on executing generators");
                                        } else if (tmp2 === 3) {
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
                                            c0 = 2;
                                            if (arg0 === 1) {
                                              c0 = 3;
                                              throw value;
                                            } else if (arg0 === 2) {
                                              c0 = 3;
                                              obj = { value, done: true };
                                              return obj;
                                            } else {
                                              c0 = 3;
                                              return { value: "JSON", done: null };
                                            }
                                          } catch (tmp3) {
                                            c0 = 3;
                                            throw tmp3;
                                          }
                                        }
                                      })),
                      done: false
                    };
                    return obj12;
                  } else {
                    current.linkStatus = "not_connected";
                    if (null != current.userId) {
                      HTTP = status(closure_2_2[12]);
                      const result = HTTP.setSteamContactSyncConnectionLinked(current.userId, false);
                    }
                  }
                }
                if ("ok" === body.status) {
                  const accounts1 = closure_2_8.getAccounts();
                  length = accounts1.filter((type) => type.type === constants.STEAM && !type.revoked);
                  HTTP = undefined;
                  const tmp89 = current;
                  if (1 === length.length) {
                    if (length[0].id === id) {
                      HTTP = id;
                    }
                  }
                  tmp89.resultSteamAccountId = HTTP;
                  const backoff = current.backoff;
                  backoff.succeed();
                  friend_suggestions = body.friend_suggestions;
                  friend_suggestions = friend_suggestions.filter((suggested_user) => relationshipType.getRelationshipType(suggested_user.suggested_user.id) === constants2.NONE);
                  HTTP = { friend_suggestions, allMatchesFiltered: tmp106 };
                  const merged = Object.assign(body);
                  tmp106 = body.friend_suggestions.length > 0;
                  const tmp100 = status2;
                  if (tmp106) {
                    tmp106 = 0 === friend_suggestions.length;
                  }
                  tmp100(HTTP);
                  HTTP = tmp;
                  const _Set = Set;
                  const found1 = friend_suggestions.filter((suggested_user) => {
                    sentIds = sentIds.sentIds;
                    return !sentIds.has(suggested_user.suggested_user.id);
                  });
                  const self = this;
                  const self2 = this;
                  set = new Set(found1.map((suggested_user) => suggested_user.suggested_user.id));
                  tmp(set);
                  _null("ok");
                } else {
                  if ("private" !== body.status) {
                    let str;
                    if ("rate_limited" !== body.status) {
                      str = "failed";
                    }
                    tmp78(str);
                  }
                  HTTP = body;
                  str = body.status;
                }
                c6 = 1;
              } else {
                c6 = 0;
                if (callback(_null)) {
                  current.busy = false;
                }
                c8 = 3;
                return { value: "JSON", done: null };
              }
            }
          } else if (5 === tmp4) {
            if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 0;
              if (callback(_null)) {
                current.busy = false;
              }
              c8 = 3;
              const obj15 = { value, done: true };
              return obj15;
            } else {
              tmp = value;
              HTTP = logger;
              let status1;
              const info3 = logger.info;
              if (tmp != null) {
                status1 = tmp.status;
              }
              status2 = status1;
              if (status1 == null) {
                status2 = null;
              }
              const obj16 = { status: status2, operation: _null };
              info3("Friend-sync PATCH completed", obj16);
              c6 = 2;
              if (!callback(_null)) {
                c6 = 0;
                if (callback(_null)) {
                  current.busy = false;
                }
                c8 = 3;
                return { value: "JSON", done: null };
              }
            }
          } else {
            if (6 === tmp4) {
              if (arg0 === 1) {
                c8 = 3;
                throw value;
              } else if (arg0 === 2) {
                c6 = 0;
                if (callback(_null)) {
                  current.busy = false;
                }
                c8 = 3;
                const obj17 = { value, done: true };
                return obj17;
              } else {
                HTTP = callback;
                if (callback(_null)) {
                  HTTP = current;
                  current.busy = false;
                  if ("active" === current.appState) {
                    HTTP = status(closure_2_2[16]);
                    if (!HTTP.getIsInAppBrowserOpen()) {
                      if (null == current.browserOpeningOperation) {
                        HTTP = closure_132_1();
                        c7 = 7;
                        c8 = 1;
                        const obj18 = { value: HTTP, done: false };
                        return obj18;
                      }
                    }
                  }
                  HTTP = _null;
                  callback8(_null, closure_132_1);
                } else {
                  c6 = 0;
                  HTTP = callback;
                  if (callback(_null)) {
                    current.busy = false;
                  }
                  c8 = 3;
                  return { value: "JSON", done: null };
                }
              }
            } else if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 0;
              HTTP = callback;
              if (callback(_null)) {
                current.busy = false;
              }
              c8 = 3;
              obj = { value, done: true };
              return obj;
            }
            c6 = 0;
            HTTP = callback;
            if (callback(_null)) {
              current.busy = false;
            }
            c8 = 3;
            const obj19 = { value: undefined, done: true };
            return obj19;
          }
          c6 = 0;
          if (callback(_null)) {
            current.busy = false;
          }
        }
        c8 = 3;
        return { value: "JSON", done: null };
      } catch (tmp199) {
        if (0 === c6) {
          c8 = 3;
          throw tmp199;
        } else if (1 === c6) {
          c7 = 1;
        } else if (2 === c6) {
          c7 = 2;
        } else {
          c7 = 3;
        }
      }
    }
  });
  const items8 = [callback3, callback, callback8];
  const callback21 = useCallback2(findFriends, items8);
  const items9 = [callback2, callback1, callback21, callback];
  const callback9 = obj.useCallback(() => {
    let operation;
    let pendingSearchOperation;
    const current = closure_16.current;
    ({ pendingSearchOperation, operation } = current);
    if (callback(current.operation)) {
      const tmp = pendingSearchOperation === operation;
      if (current.linking) {
        if ("active" === current.appState) {
          obj = first(closure_2[16]);
          if (!obj.getIsInAppBrowserOpen()) {
            let tmp2 = null;
            if (null == current.browserOpeningOperation) {
              if (!current.linkSucceeded) {
                if (!tmp) {
                  if (null == current.returnTimer) {
                    operation = current.operation;
                    const _setTimeout = setTimeout;
                    current.returnTimer = setTimeout(() => {
                      current.returnTimer = null;
                      let tmp2 = callback(operation) && tmp.linking && "active" === tmp.appState;
                      if (tmp2) {
                        obj = BrowserManager;
                        tmp2 = !obj.getIsInAppBrowserOpen();
                      }
                      if (tmp2) {
                        tmp2 = null == tmp.browserOpeningOperation;
                      }
                      if (tmp2) {
                        callback2();
                        current.operation = current.operation + 1;
                        current.busy = false;
                        current.linking = false;
                        operation("intro");
                      }
                    }, 10000);
                  }
                }
              }
              current.pendingSearchOperation = null;
              current.busy = false;
              callback21();
            }
          }
        }
        callback1();
      }
    }
  }, items9);
  const items10 = [callback3, callback21, callback9, callback, callback8];
  const callback10 = obj.useCallback(first2(function*(arg0, value) {
    let closure_0;
    first = arg0;
    closure_1 = value;
    if (c8 === 2) {
      c8 = 3;
      const str = "Generator functions may not be called on executing generators";
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        let obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      let c6;
      try {
        let flag2;
        let flag;
        let c4;
        let ownsRecovery;
        let save;
        c8 = 2;
        const tmp4 = c7;
        if (0 === c7) {
          if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            c8 = 3;
            let obj3 = { value, done: true };
            return obj3;
          } else {
            closure_4 = tmp;
            closure_1 = undefined;
            flag2 = first;
            if (first === undefined) {
              flag2 = false;
            }
            flag = undefined;
            c4 = undefined;
            ownsRecovery = function ownsRecovery() {
              const active = flag.active && flag.userId === id.getId();
              return active;
            };
            save = function save() {
              return obj(...arguments);
            };
            obj = function _save() {
              obj = flag(function*(arg0, value) {
                let obj3;
                if (c0 === 2) {
                  c0 = 3;
                  throw new TypeError("Generator functions may not be called on executing generators");
                } else if (tmp2 === 3) {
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
                    c0 = 2;
                    if (0 === c1) {
                      if (arg0 === 1) {
                        c0 = 3;
                        throw value;
                      } else if (arg0 === 2) {
                        c0 = 3;
                        const obj4 = { value, done: true };
                        return obj4;
                      } else {
                        c1 = 1;
                        c0 = 1;
                        const obj5 = {
                          value: obj3.saveSteamContactSyncSettings(() => closure_2_17(closure_1_4), () => {
                                    closure_1_2.needsLinkSettingsSave = false;
                                  }, closure_2_1),
                          done: false
                        };
                        obj3 = flag2(flag[13]);
                        return obj5;
                      }
                    } else if (arg0 === 1) {
                      c0 = 3;
                      throw value;
                    } else if (arg0 === 2) {
                      c0 = 3;
                      const obj6 = { value, done: true };
                      return obj6;
                    } else {
                      c0 = 3;
                      obj = { value, done: true };
                      return obj;
                    }
                  } catch (tmp7) {
                    c0 = 3;
                    throw tmp7;
                  }
                }
              });
              return obj(...arguments);
            };
            c7 = 1;
            c8 = 1;
            return { value: "formatToPlainString", done: true };
          }
        } else if (1 === tmp4) {
          if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            c8 = 3;
            let obj5 = { value, done: true };
            return obj5;
          } else {
            flag = closure_132_16.current;
            let settingsState = closure_1;
            const tmp69 = flag;
            if (closure_1 == null) {
              settingsState = null;
            }
            tmp69.settingsState = settingsState;
            closure_132_20();
            const sum = flag.operation + 1;
            flag.operation = sum;
            c4 = sum;
            flag.busy = true;
            closure_132_1("saving_settings");
            flag.routerOwnsSettings = flag2;
            c6 = 2;
            flag = flag2;
            if (flag) {
              flag = save();
            } else {
              let obj4 = first(settingsState[13]);
              flag = obj4.queueSteamContactSyncSave(save);
            }
            c7 = 4;
            c8 = 1;
            let obj6 = { value: flag, done: false };
            return obj6;
          }
        } else if (2 === tmp4) {
          c6 = 0;
          flag.routerOwnsSettings = false;
          throw closure_5;
        } else if (3 === tmp4) {
          c6 = 1;
          flag = closure_132_17;
          if (closure_132_17(c4)) {
            flag.busy = false;
            closure_132_1("settings_failed");
          }
          flag = ownsRecovery();
          c6 = 0;
          flag.routerOwnsSettings = false;
          c8 = 3;
          const obj7 = { value: flag, done: true };
          return obj7;
        } else if (arg0 === 1) {
          c8 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 0;
          flag.routerOwnsSettings = false;
          c8 = 3;
          const obj8 = { value, done: true };
          return obj8;
        } else {
          if (null != value) {
            flag = closure_132_17;
            const tmp7 = c4;
            if (closure_132_17(c4)) {
              flag.linking = true;
              flag.linkSucceeded = true;
              closure_132_1("linking");
              closure_132_24(c4, closure_132_25);
              closure_132_26();
              flag = true;
            }
            c6 = 0;
            flag.routerOwnsSettings = false;
            c8 = 3;
            obj = { value: flag, done: true };
            return obj;
          }
          flag = ownsRecovery();
        }
      } catch (tmp59) {
        closure_5 = tmp59;
        if (0 === c6) {
          c8 = 3;
          throw tmp59;
        } else if (1 === tmp61) {
          c7 = 2;
        } else {
          c7 = 3;
        }
      }
    }
  }), items10);
  function scheduleBrowserConnectionCheck() {
    let tmp9;
    function isWaiting() {
      const browserConnectionPending = current.active && tmp.userId === AuthenticationStore.getId() && tmp.browserConnectionPending && tmp.browserConnectionIds === browserConnectionIds;
      return browserConnectionPending;
    }
    function hasNewConnection() {
      obj = SteamContactSyncConnection;
      return obj.hasConfirmedSteamContactSyncConnection(ConnectedAccountsStore.getAccounts(), browserConnectionIds);
    }
    const current = closure_16.current;
    const browserConnectionIds = current.browserConnectionIds;
    let browserConnectionPending = current.active;
    if (browserConnectionPending) {
      let tmp = first4;
      browserConnectionPending = current.userId === first4.getId();
    }
    if (browserConnectionPending) {
      browserConnectionPending = current.browserConnectionPending;
    }
    if (browserConnectionPending) {
      browserConnectionPending = current.browserConnectionIds === browserConnectionIds;
    }
    if (browserConnectionPending) {
      if (!current.browserConnectionChecking) {
        if (!current.browserConnectionScheduled) {
          let num = 0;
          if (current.browserConnectionDeadline > 0) {
            let _Date = Date;
            if (Date.now() >= current.browserConnectionDeadline) {
              current.browserConnectionPending = false;
              let tmp10 = ref;
              let str2 = "Steam connection was not confirmed before the browser return deadline";
              let infoResult = ref.info("Steam connection was not confirmed before the browser return deadline");
            }
            return tmp9;
          }
          let str = "active";
          let isInAppBrowserOpen = "active" !== current.appState;
          if (!isInAppBrowserOpen) {
            let tmp4 = first;
            let tmp5 = closure_2;
            obj = first(closure_2[16]);
            isInAppBrowserOpen = obj.getIsInAppBrowserOpen();
          }
          if (!isInAppBrowserOpen) {
            let tmp6 = null;
            isInAppBrowserOpen = null != current.browserOpeningOperation;
          }
          if (!isInAppBrowserOpen) {
            let flag = true;
            current.browserConnectionScheduled = true;
            const browserConnectionBackoff = current.browserConnectionBackoff;
            let tmp7 = first2;
            browserConnectionBackoff.fail(first2(function*(arg0, value) {
              let closure_0;
              let v0;
              if (c5 === 2) {
                c5 = 3;
                const str = "Generator functions may not be called on executing generators";
                throw new TypeError("Generator functions may not be called on executing generators");
              } else {
                const flag = false;
                const str2 = "active";
                const str3 = "Steam connection could not be confirmed after browser return";
                if (tmp3 === 3) {
                  if (arg0 === 1) {
                    throw value;
                  } else if (arg0 === 2) {
                    let obj3 = { value, done: true };
                    return obj3;
                  } else {
                    return { value: "JSON", done: null };
                  }
                } else {
                  let c3;
                  try {
                    c5 = 2;
                    const tmp4 = c4;
                    if (0 === c4) {
                      if (arg0 === 1) {
                        c5 = 3;
                        throw value;
                      } else if (arg0 === 2) {
                        c5 = 3;
                        let obj4 = { value, done: true };
                        return obj4;
                      } else {
                        closure_1 = tmp;
                        current.browserConnectionScheduled = false;
                        if (isWaiting()) {
                          if ("active" === current.appState) {
                            const obj9 = current(isWaiting[16]);
                            if (!obj9.getIsInAppBrowserOpen()) {
                              if (current.browserConnectionDeadline > 0) {
                                const _Date = Date;
                                if (Date.now() >= current.browserConnectionDeadline) {
                                  current.browserConnectionPending = false;
                                }
                              }
                              if (0 === current.browserConnectionDeadline) {
                                const _Date2 = Date;
                                current.browserConnectionDeadline = Date.now() + closure_2_14;
                              }
                              current.browserConnectionChecking = true;
                              c3 = 2;
                              let obj5 = browserConnectionIds(isWaiting[14]);
                              c4 = 3;
                              c5 = 1;
                              let obj6 = { value: obj5.fetch(), done: false };
                              return obj6;
                            }
                          }
                        }
                      }
                    } else if (1 === tmp4) {
                      c3 = 0;
                      closure_129_0.browserConnectionChecking = false;
                      scheduleBrowserConnectionCheck();
                      throw closure_2;
                    } else {
                      if (2 === tmp4) {
                        c3 = 1;
                        const infoResult = logger.info("Steam connection could not be confirmed after browser return");
                      } else if (3 === tmp4) {
                        if (arg0 === 1) {
                          c5 = 3;
                          throw value;
                        } else if (arg0 === 2) {
                          c3 = 0;
                          const tmp20 = closure_1;
                          closure_129_0.browserConnectionChecking = false;
                          const tmp23 = scheduleBrowserConnectionCheck();
                          c5 = 3;
                          let obj7 = { value, done: true };
                          return obj7;
                        } else {
                          if (closure_129_2()) {
                            if (closure_129_3()) {
                              let obj2 = current(isWaiting[13]);
                              c4 = 4;
                              c5 = 1;
                              let obj8 = {
                                value: obj2.queueSteamContactSyncSave(hasNewConnection(function*(arg0, value) {
                                                  let id;
                                                  let obj2;
                                                  if (c4 === 2) {
                                                    c4 = 3;
                                                    throw new TypeError("Generator functions may not be called on executing generators");
                                                  } else if (tmp3 === 3) {
                                                    if (arg0 === 1) {
                                                      throw value;
                                                    } else if (arg0 === 2) {
                                                      const obj3 = { value, done: true };
                                                      return obj3;
                                                    } else {
                                                      return { value: "JSON", done: null };
                                                    }
                                                  } else {
                                                    try {
                                                      c4 = 2;
                                                      if (0 === c3) {
                                                        if (arg0 === 1) {
                                                          c4 = 3;
                                                          throw value;
                                                        } else if (arg0 === 2) {
                                                          c4 = 3;
                                                          const obj4 = { value, done: true };
                                                          return obj4;
                                                        } else {
                                                          closure_2 = tmp4;
                                                          let userId;
                                                          closure_1 = undefined;
                                                          if (isWaiting()) {
                                                            if (v0()) {
                                                              userId = tmp.userId;
                                                              if (null != userId) {
                                                                tmp.linkStatus = "linked";
                                                                tmp.needsLinkSettingsSave = true;
                                                                const obj5 = tmp(isWaiting[12]);
                                                                const result = obj5.setSteamContactSyncConnectionLinked(userId, true);
                                                                logger.info("Steam connection confirmed after browser return");
                                                                const browserConnectionState = tmp11.browserConnectionState;
                                                                let c0 = browserConnectionState;
                                                                if (browserConnectionState == null) {
                                                                  c0 = undefined;
                                                                }
                                                                closure_1 = c0;
                                                                c3 = 1;
                                                                c4 = 1;
                                                                const obj6 = { value: closure_1_27(true, c0), done: false };
                                                                return obj6;
                                                              }
                                                            }
                                                          }
                                                        }
                                                      } else if (1 === c3) {
                                                        if (arg0 === 1) {
                                                          c4 = 3;
                                                          throw value;
                                                        } else if (arg0 === 2) {
                                                          c4 = 3;
                                                          const obj7 = { value, done: true };
                                                          return obj7;
                                                        } else if (!value) {
                                                          c3 = 2;
                                                          c4 = 1;
                                                          const obj8 = { value: obj2.saveSteamContactSyncSettings(() => closure_1_0 === id.getId(), undefined, closure_1), done: false };
                                                          obj2 = tmp(isWaiting[13]);
                                                          return obj8;
                                                        }
                                                      } else if (arg0 === 1) {
                                                        c4 = 3;
                                                        throw value;
                                                      } else if (arg0 === 2) {
                                                        c4 = 3;
                                                        obj = { value, done: true };
                                                        return obj;
                                                      }
                                                      c4 = 3;
                                                      return { value: "JSON", done: null };
                                                    } catch (tmp20) {
                                                      c4 = 3;
                                                      throw tmp20;
                                                    }
                                                  }
                                                })),
                                done: false
                              };
                              return obj8;
                            }
                          }
                          c3 = 0;
                          const tmp11 = closure_1;
                          closure_129_0.browserConnectionChecking = false;
                          const tmp14 = scheduleBrowserConnectionCheck();
                          c5 = 3;
                          return { value: "JSON", done: null };
                        }
                      } else if (arg0 === 1) {
                        c5 = 3;
                        throw value;
                      } else if (arg0 === 2) {
                        c3 = 0;
                        closure_129_0.browserConnectionChecking = false;
                        const tmp8 = scheduleBrowserConnectionCheck();
                        c5 = 3;
                        obj = { value, done: true };
                        return obj;
                      } else {
                        c3 = 1;
                      }
                      c3 = 0;
                      closure_129_0.browserConnectionChecking = false;
                      scheduleBrowserConnectionCheck();
                    }
                    c5 = 3;
                    return { value: "JSON", done: null };
                  } catch (tmp47) {
                    closure_2 = tmp47;
                    if (0 === c3) {
                      c5 = 3;
                      throw tmp47;
                    } else if (1 === tmp49) {
                      c4 = 1;
                    } else {
                      c4 = 2;
                    }
                  }
                }
              }
            }));
          }
        }
      }
    }
  }
  const items11 = [callback10];
  const callback11 = obj.useCallback(scheduleBrowserConnectionCheck, items11);
  const items12 = [callback2, callback10, callback9, callback, callback11, callback6];
  const callback12 = obj.useCallback(first2(function*(arg0, value) {
    let _undefined;
    let accounts;
    let obj15;
    let url;
    if (c7 === 2) {
      c7 = 3;
      const str2 = "Generator functions may not be called on executing generators";
      throw new TypeError("Generator functions may not be called on executing generators");
    } else {
      let flag = true;
      const flag2 = false;
      const str3 = "linked";
      if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        let c5;
        let searchParams;
        try {
          let browserOpeningOperation;
          let body;
          let state;
          let id;
          let current;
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
              let closure_3 = tmp;
              browserOpeningOperation = undefined;
              let linkGeneration;
              body = undefined;
              searchParams = undefined;
              c5 = undefined;
              state = undefined;
              id = undefined;
              current = ref.current;
              if (callback(current.operation)) {
                if (!current.busy) {
                  current.busy = true;
                  const sum = current.operation + 1;
                  current.operation = sum;
                  browserOpeningOperation = sum;
                  linkGeneration = current.linkGeneration;
                  browserOpeningOperation("linking");
                  c5 = 1;
                  accounts = accounts.getAccounts();
                  value = accounts.filter;
                  const fnResult = value((type) => type.type === constants.STEAM);
                  let result = "not_connected" === current.linkStatus;
                  if (!result) {
                    const obj6 = _undefined(value[12]);
                    result = obj6.hasDisconnectedSteamContactSyncConnection(current.userId);
                  }
                  if (!result) {
                    let everyResult = fnResult.length > 0;
                    if (everyResult) {
                      value = (revoked) => revoked.revoked;
                      everyResult = fnResult.every(value);
                    }
                    result = everyResult;
                  }
                  if (!result) {
                    if ("linked" !== current.linkStatus) {
                      value = fnResult.some;
                      if (!value((revoked) => !revoked.revoked)) {
                        const obj7 = _undefined(value[12]);
                      }
                    }
                    current.linkStatus = "linked";
                    current.needsLinkSettingsSave = true;
                    value = callback10;
                    const settingsState = current.settingsState;
                    _undefined = settingsState;
                    if (settingsState == null) {
                      _undefined = undefined;
                    }
                    value = value(false, _undefined);
                    c6 = 3;
                    c7 = 1;
                    let obj4 = { value, done: false };
                    return obj4;
                  }
                  current.linking = true;
                  current.linkSucceeded = false;
                  current.browserConnectionPending = false;
                  current.browserConnectionScheduled = false;
                  const browserConnectionBackoff = current.browserConnectionBackoff;
                  browserConnectionBackoff.cancel();
                  const obj9 = _undefined(value[12]);
                  current.browserConnectionIds = obj9.getLinkedSteamContactSyncConnectionIds(fnResult, result);
                  callback6(sum, closure_1_14);
                  value = url(value[14]);
                  const obj5 = { location: _location };
                  c6 = 2;
                  c7 = 1;
                  const obj8 = { value: value.authorize(constants.STEAM, obj5), done: false };
                  return obj8;
                }
              }
            }
          } else if (1 === tmp4) {
            c5 = 0;
            if (closure_131_17(browserOpeningOperation)) {
              closure_131_19();
              current.busy = false;
              current.linking = false;
              current.browserConnectionPending = false;
              value = current.browserConnectionBackoff;
              value.cancel();
              current.browserConnectionScheduled = false;
              closure_131_1("not_connected");
            }
          } else if (2 === tmp4) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 0;
              c7 = 3;
              const obj10 = { value, done: true };
              return obj10;
            } else {
              body = value.body;
              if (closure_131_17(browserOpeningOperation)) {
                value = url(value[17]);
                searchParams = value.toURLSafe(body.url);
                value = undefined;
                if (searchParams != null) {
                  searchParams = searchParams.searchParams;
                  value = searchParams.get("openid.return_to");
                }
                c5 = value;
                value = _undefined(value[18]);
                url = c5;
                const getCallbackParamsFromURL = value.getCallbackParamsFromURL;
                if (c5 == null) {
                  url = body.url;
                }
                state = getCallbackParamsFromURL(url).state;
                if (null == state) {
                  const _Error = Error;
                  const self = this;
                  const self2 = this;
                  const str = "Steam authorization state is missing";
                  const error = new Error("Steam authorization state is missing");
                  throw error;
                } else {
                  current.browserConnectionState = state;
                  const obj14 = _undefined(value[12]);
                  id = obj14.registerSteamContactSyncConnection(state, (() => {
                    let closure_0 = first2((arg0) => {
                      let active = arg0;
                      let c2 = 0;
                      let c1 = 0;
                      return (function*(arg0, value) {
                        if (c1 === 2) {
                          c1 = 3;
                          throw new TypeError("Generator functions may not be called on executing generators");
                        } else if (tmp2 === 3) {
                          if (arg0 === 1) {
                            throw value;
                          } else if (arg0 === 2) {
                            return { value, done: true };
                          } else {
                            return { value: "JSON", done: null };
                          }
                        } else {
                          try {
                            let flag;
                            c1 = 2;
                            if (0 === c2) {
                              if (arg0 === 1) {
                                c1 = 3;
                                throw value;
                              } else if (arg0 === 2) {
                                c1 = 3;
                                return { value, done: true };
                              } else {
                                active = active.active;
                                let tmp5 = !active;
                                if (active) {
                                  tmp5 = tmp21.userId !== id.getId();
                                }
                                if (!tmp5) {
                                  tmp5 = tmp21.linkGeneration !== c2;
                                }
                                let tmp7 = !tmp5;
                                if (tmp7) {
                                  if (active) {
                                    active.needsLinkSettingsSave = true;
                                    active.linkStatus = "linked";
                                    c2 = 1;
                                    c1 = 1;
                                    const obj4 = { value: closure_2_27(true, closure_1_6), done: false };
                                    return obj4;
                                  } else {
                                    flag = false;
                                    if (closure_2_17(c1)) {
                                      closure_2_19();
                                      active.busy = false;
                                      active.linking = false;
                                      closure_2_1("not_connected");
                                      flag = false;
                                    }
                                  }
                                }
                                c1 = 3;
                                return { value: tmp7, done: true };
                              }
                            } else if (arg0 === 1) {
                              c1 = 3;
                              throw value;
                            } else {
                              flag = value;
                              if (arg0 === 2) {
                                c1 = 3;
                                return { value, done: true };
                              }
                            }
                            tmp7 = flag;
                          } catch (tmp16) {
                            c1 = 3;
                            throw tmp16;
                          }
                        }
                      })();
                    });
                    return function() {
                      return closure_0(...arguments);
                    };
                  })());
                  const unregisterLinks = current.unregisterLinks;
                  unregisterLinks.add(id);
                  current.browserConnectionPending = true;
                  current.browserConnectionDeadline = 0;
                  current.browserOpeningOperation = browserOpeningOperation;
                  c5 = 2;
                  c6 = 5;
                  c7 = 1;
                  const obj11 = { value: obj15.browserManagerOpenUrl(body.url, constants2.IN_APP), done: false };
                  obj15 = _undefined(value[16]);
                  return obj11;
                }
              } else {
                c5 = 0;
                c7 = 3;
                return { value: "JSON", done: null };
              }
            }
          } else if (3 === tmp4) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 0;
              c7 = 3;
              const obj12 = { value, done: true };
              return obj12;
            } else {
              c5 = 0;
              c7 = 3;
              const obj13 = { value: undefined, done: true };
              return obj13;
            }
          } else if (4 === tmp4) {
            c5 = 1;
            const tmp26 = searchParams;
            if (current.browserOpeningOperation === browserOpeningOperation) {
              current.browserOpeningOperation = null;
            }
            closure_131_26();
            closure_131_28();
            throw tmp26;
          } else if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 1;
            const tmp16 = current;
            if (current.browserOpeningOperation === browserOpeningOperation) {
              current.browserOpeningOperation = null;
            }
            const tmp21 = closure_131_26;
            closure_131_26();
            closure_131_28();
            c5 = 0;
            c7 = 3;
            obj = { value, done: true };
            return obj;
          } else {
            c5 = 1;
            let tmp5 = value;
            let tmp7 = browserOpeningOperation;
            if (current.browserOpeningOperation === browserOpeningOperation) {
              current.browserOpeningOperation = null;
            }
            const tmp12 = closure_131_26();
            const tmp14 = closure_131_28();
            c5 = 0;
          }
          c7 = 3;
          return { value: "JSON", done: null };
        } catch (tmp92) {
          searchParams = tmp92;
          if (0 === c5) {
            c7 = 3;
            throw tmp92;
          } else if (1 === tmp94) {
            c6 = 1;
          } else {
            c6 = 4;
          }
        }
      }
    }
  }), items12);
  const items13 = [callback3, callback21, callback9, callback4, callback11];
  const effect = obj.useEffect(() => {
    const current = closure_16.current;
    current.active = true;
    obj = first(closure_2[16]);
    closure_1 = obj.subscribeToIsInAppBrowserOpen(() => {
      callback9();
      callback11();
    });
    closure_2 = closure_6.addEventListener("change", (event) => {
      let tmp2 = "background" === current.appState && "active" === event;
      current.appState = event;
      if (tmp2) {
        obj = BrowserManager;
        tmp2 = !obj.getIsInAppBrowserOpen();
      }
      if (tmp2) {
        current.browserOpeningOperation = null;
      }
      callback9();
      callback11();
    });
    return () => {
      let str = "completed";
      info = info.info;
      if (current.active) {
        str = "external_navigation";
      }
      obj = { reason: str, operation: current.operation };
      info("Steam step unmounted", obj);
      callback4();
      current.active = false;
      current.busy = false;
      current.operation = current.operation + 1;
      const controller = tmp2.controller;
      if (controller != null) {
        controller.abort();
      }
      callback3();
      const backoff = tmp2.backoff;
      backoff.cancel();
      closure_1();
      closure_2.remove();
    };
  }, items13);
  if ("send_failed" !== first) {
    str2 = first;
  } else {
    str2 = "ok";
  }
  let obj4 = {
    status: str2,
    result: first1,
    selected: first2,
    sent: first3,
    canRetry: tmp44,
    connect: callback12,
    retry() {
      let sum1;
      const current = closure_16.current;
      if (callback(current.operation)) {
        if (!current.busy) {
          const tmp = current;
          if ("rate_limited" !== current) {
            if ("failed" === tmp) {
              const tmp2 = first7;
              if (tmp2) {
                closure_14(false);
                current.busy = true;
                const sum = current.operation + 1;
                current.operation = sum;
                sum1("searching");
                callback7(sum, callback21);
              }
            }
            if ("settings_failed" === tmp) {
              if (first6 < 3) {
                closure_12((arg0) => arg0 + 1);
                callback12();
              }
            } else if ("private" === tmp) {
              if ("synced" !== tmp) {
                if ("private" !== tmp) {
                  closure_10((arg0) => arg0 + 1);
                }
                sum1 = current.operation + 1;
                current.operation = sum1;
                current.busy = true;
                sum1("searching");
                const backoff = current.backoff;
                backoff.fail(() => {
                  if (callback(sum1)) {
                    current.busy = false;
                    if ("not_connected" === first) {
                      callback12();
                    } else {
                      const accounts = ConnectedAccountsStore.getAccounts();
                      if (null != accounts.find(f111495)) {
                        callback21();
                      } else {
                        callback12();
                      }
                    }
                  }
                });
              } else {
                callback21();
              }
            }
          }
        }
      }
    },
    selectFriends(items, arg1) {
      let closure_0 = items;
      closure_1 = arg1;
      let tmp = ref.current.active && !ref.current.busy;
      if (tmp) {
        let tmp2 = closure_4;
        let tmp3 = closure_4((items) => {
          set = new Set(items);
          for (const item10013 of items) {
            let tmp = item10013;
            let tmp2 = closure_1;
            if (tmp2) {
              let sentIds = ref.current.sentIds;
              if (!sentIds.has(tmp)) {
                if (RelationshipStore.getRelationshipType(tmp) === unpackModuleId.NONE) {
                  let addResult = set.add(tmp);
                }
                continue;
              }
            }
            let deleteResult = set.delete(tmp);
          }
          return set;
        });
      }
    },
    addFriend(arg0) {
      const items = [arg0];
      return sendFriendRequests(items);
    },
    addFriends() {
      return sendFriendRequests(first2);
    },
    continueOnboarding: callback5
  };
  tmp44 = "failed" === first && first7;
  if (!tmp44) {
    let tmp45;
    let str3 = "settings_failed";
    if ("settings_failed" === first) {
      let num2 = 3;
      tmp45 = first6 < 3;
    } else {
      let str4 = "rate_limited";
      tmp45 = "rate_limited" !== first;
      if (tmp45) {
        let str5 = "private";
        let tmp46 = "private" === first;
        if (!tmp46) {
          let num = 3;
          tmp46 = first5 < 3;
        }
        tmp45 = tmp46;
      }
    }
    tmp44 = tmp45;
  }
  return obj4;
};
