// Module ID: 9074
// Function ID: 9075
// Name: ICYMIActionCreators
// Dependencies: [5, 9075, 502, 1390, 1071, 559, 9071, 572, 1245, 9072, 9076, 9077, 9079, 1288, 9080, 9081, 6067, 6072, 9082, 9083, 5138, 2]

// Module 9074 (ICYMIActionCreators)
import BackoffDefault from "Backoff" /* 559 */;
import Constants from "Constants" /* 1071 */;
import DiscoverRequestState from "DiscoverRequestState" /* 9071 */;
import WaterwheelsDiscoverExperiment from "WaterwheelsDiscoverExperiment" /* 9072 */;
import ICYMIExperiment from "ICYMIExperiment" /* 9082 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import InterestPickerSessionStore from "InterestPickerSessionStore" /* 9075 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import UserStore_mod from "UserStore" /* 1390 */;
import Dispatcher_mod from "Dispatcher" /* 572 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let c8, closure_10, closure_6, identity;

function notifyDiscoverRequestListeners() {
  for (const item10005 of set) {
    let item10005Result = item10005();
    continue;
  }
}
function setDiscoverUser(arg0) {
  if (id !== arg0) {
    c20 = null;
    closure_19 = {};
    c11 = 0;
    c12 = 0;
    closure_13 = 0;
    c14 = 0;
    c15 = 0;
    c16 = 0;
    closure_17.succeed();
    const obj = c9;
    if (c9 != null) {
      obj.abort();
    }
    closure_23 = {};
    const discoverRequestGuard = DiscoverRequestState.discoverRequestGuard;
    discoverRequestGuard.resetSession();
    id = arg0;
    authSessionIdHash = null;
  }
}
function setDiscoverAuthSessionIdHash(arg0) {
  if (null != arg0) {
    const tmp2 = null != authSessionIdHash && authSessionIdHash !== arg0;
    if (tmp2) {
      c20 = null;
      closure_19 = {};
      c11 = 0;
      c12 = 0;
      closure_13 = 0;
      c14 = 0;
      c15 = 0;
      c16 = 0;
      closure_17.succeed();
      const obj = c9;
      if (c9 != null) {
        obj.abort();
      }
      closure_23 = {};
      const discoverRequestGuard = DiscoverRequestState.discoverRequestGuard;
      discoverRequestGuard.resetSession();
    }
    authSessionIdHash = arg0;
  }
}
let timeout = function _dispatchDiscoverPickerCommit() {
  const obj = _asyncToGenerator(async (identity, clearSnapshot) => {
    let c6 = 0;
    let c7 = 0;
    let c5 = 0;
    return (async (arg0, value) => {
      let obj3;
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
          if (0 === c6) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              return { value, done: true };
            } else {
              closure_3 = tmp;
              closure_2 = tmp4;
              c5 = 1;
              c6 = 2;
              c7 = 1;
              const obj6 = { type: "DISCOVER_PICKER_COMMIT", identity, clearSnapshot };
              const obj7 = { value: obj3.dispatch(obj6), done: false };
              obj3 = Dispatcher;
              return obj7;
            }
          } else {
            if (1 === c6) {
              c5 = 0;
              identity = closure_4;
              const obj2 = closure_131_1(closure_131_2[8]);
              obj2.captureException(identity);
            } else if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 0;
              c7 = 3;
              return { value, done: true };
            } else {
              c5 = 0;
            }
            c7 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp17) {
          closure_4 = tmp17;
          if (0 === c5) {
            c7 = 3;
            throw tmp17;
          } else {
            c6 = 1;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
function fetchDiscoverDehydrated(arg0) {
  let isDiscoverPickerCommit;
  function captureRequestErrors() {
    return obj(...arguments);
  }
  ({ isInitialLoad: require, isReloading: importDefault, isDiscoverPickerCommit } = arg0);
  ({ forceRefresh: _asyncToGenerator, isDiscoverPullRefresh: InterestPickerSessionStore } = arg0);
  UserStore = undefined;
  let closure_7;
  closure_8 = undefined;
  c9 = undefined;
  authSessionIdHash = undefined;
  c11 = undefined;
  c12 = undefined;
  let c13;
  c14 = undefined;
  let closure_18;
  function isSameUser() {
    let isAuthenticatedResult = closure_8 === closure_23 && null != id && AuthenticationStore.isAuthenticated() && AuthenticationStore.getId() === id;
    if (isAuthenticatedResult) {
      const currentUser = UserStore.getCurrentUser();
      id = undefined;
      if (currentUser != null) {
        id = currentUser.id;
      }
      isAuthenticatedResult = id === id;
    }
    if (isAuthenticatedResult) {
      authSessionIdHash = AuthenticationStore.getAuthSessionIdHash();
      if (authSessionIdHash == null) {
        authSessionIdHash = null;
      }
      isAuthenticatedResult = authSessionIdHash === authSessionIdHash.authSessionIdHash;
    }
    return isAuthenticatedResult;
  }
  function canRun() {
    let canRunResult = isSameUser();
    if (canRunResult) {
      const discoverRequestGuard = DiscoverRequestState.discoverRequestGuard;
      canRun = discoverRequestGuard.canRun;
      obj = WaterwheelsDiscoverExperiment;
      canRunResult = canRun(authSessionIdHash, obj.getWaterwheelsDiscoverEnabled("fetchDehydrated"));
    }
    return canRunResult;
  }
  function canApply() {
    let canRunResult = isSameUser();
    if (canRunResult) {
      const discoverRequestGuard = DiscoverRequestState.discoverRequestGuard;
      canRun = discoverRequestGuard.canRun;
      obj = WaterwheelsDiscoverExperiment;
      canRunResult = canRun(authSessionIdHash, obj.getWaterwheelsDiscoverEnabled("fetchDehydrated"));
    }
    if (canRunResult) {
      canRunResult = closure_7 === closure_19;
    }
    if (canRunResult) {
      const discoverRequestGuard2 = DiscoverRequestState.discoverRequestGuard;
      canRunResult = discoverRequestGuard2.matches(authSessionIdHash);
    }
    return canRunResult;
  }
  let obj = function _runRequest() {
    let value;
    obj = _asyncToGenerator(async function(arg0, value) {
      let DISCOVER_SUPPORTED_ITEM_TYPES;
      let abortController;
      let closure_12;
      let closure_3;
      let obj15;
      let obj17;
      let tmp101;
      if (c11 === 2) {
        c11 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj3 = { value, done: true };
          return obj3;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        let tmp235;
        try {
          let closure_0;
          let closure_1;
          let discoverAnnouncementEnabled2;
          let uRLSearchParams;
          let c4;
          let closure_5;
          let c6;
          let startTime;
          let closure_9;
          let signal;
          let discoverAnnouncementEnabled;
          let announcement;
          let announcement_eligible;
          c11 = 2;
          if (0 === c10) {
            if (arg0 === 1) {
              c11 = 3;
              throw value;
            } else if (arg0 === 2) {
              c11 = 3;
              const obj7 = { value, done: true };
              return obj7;
            } else {
              closure_6 = tmp4;
              closure_0 = undefined;
              closure_1 = undefined;
              discoverAnnouncementEnabled2 = undefined;
              uRLSearchParams = undefined;
              c4 = undefined;
              closure_5 = undefined;
              c6 = undefined;
              startTime = undefined;
              tmp235 = undefined;
              closure_9 = undefined;
              signal = undefined;
              discoverAnnouncementEnabled = undefined;
              announcement = undefined;
              announcement_eligible = undefined;
              c10 = 1;
              c11 = 1;
              const obj8 = { value, done: false };
              return obj8;
            }
          } else {
            let error1;
            let rate_limited_local;
            if (1 === c10) {
              if (arg0 === 1) {
                c11 = 3;
                throw value;
              } else if (arg0 === 2) {
                c11 = 3;
                const obj10 = { value, done: true };
                return obj10;
              } else {
                if (closure_135_16()) {
                  const tmp153 = closure_135_2;
                  if (tmp153) {
                    const tmp156 = closure_135_4;
                    if (!tmp156) {
                      closure_0 = closure_135_6;
                      if (closure_135_6 == null) {
                        closure_0 = c20;
                      }
                      closure_1 = closure_1_13;
                      if (closure_135_17()) {
                        const obj13 = { type: "DISCOVER_REQUEST_STARTED", identity: discoverRequest };
                        c10 = 2;
                        c11 = 1;
                        const obj16 = { value: obj17.dispatch(obj13), done: false };
                        obj17 = closure_1(DISCOVER_SUPPORTED_ITEM_TYPES[7]);
                        return obj16;
                      }
                    }
                  }
                }
                c11 = 3;
                return { value: "IconComponent", done: "IconComponent" };
              }
            } else if (2 === c10) {
              if (arg0 === 1) {
                c11 = 3;
                throw value;
              } else if (arg0 === 2) {
                c11 = 3;
                const obj18 = { value, done: true };
                return obj18;
              } else {
                c11 = true;
              }
            } else if (3 === c10) {
              c9 = 0;
              const tmp141 = tmp235;
              if (c9 === abortController) {
                c9 = null;
              }
              const tmp145 = isReloading && closure_135_15();
              if (tmp145) {
                const obj12 = closure_1(DISCOVER_SUPPORTED_ITEM_TYPES[7]);
                obj12.dispatch({ type: "ICYMI_SET_REFRESHING", refreshing: false });
              }
              throw tmp141;
            } else if (4 === c10) {
              c9 = 1;
              closure_1.return();
              throw tmp235;
            } else if (5 === c10) {
              c9 = 1;
              closure_4.return();
              throw tmp235;
            } else if (6 === c10) {
              c9 = 1;
              let closure_15 = tmp235;
              error1 = closure_15;
              const obj11 = closure_0(DISCOVER_SUPPORTED_ITEM_TYPES[14]);
              rate_limited_local = obj11.classifyDiscoverHttpFailure(closure_15, c11);
              const aborted = signal.aborted && "deadline" !== rate_limited_local;
              if (aborted) {
                rate_limited_local = null;
              }
              throw closure_15;
            } else if (7 === c10) {
              if (arg0 === 1) {
                c11 = 3;
                throw value;
              } else if (arg0 === 2) {
                c9 = 0;
                if (c9 === abortController) {
                  c9 = null;
                }
                const tmp113 = isReloading && closure_135_15();
                if (tmp113) {
                  const obj9 = closure_1(DISCOVER_SUPPORTED_ITEM_TYPES[7]);
                  obj9.dispatch({ type: "ICYMI_SET_REFRESHING", refreshing: false });
                }
                c11 = 3;
                const obj19 = { value, done: true };
                return obj19;
              } else {
                tmp235 = value;
                c9 = 1;
                if (closure_135_17()) {
                  const tmp60 = ("broker_error" === tmp235.body.error_code || "broker_timeout" === tmp235.body.error_code || "persist_error" === tmp235.body.error_code) && 0 === tmp235.body.items.length;
                  closure_9 = tmp60;
                  c9 = 1;
                  if (closure_9) {
                    rate_limited_local = "empty";
                    const _Error = Error;
                    const self = this;
                    const self2 = this;
                    const error = new Error("Discover feed failed");
                    error1 = error;
                    throw error;
                  } else {
                    const obj5 = closure_0(DISCOVER_SUPPORTED_ITEM_TYPES[10]);
                    discoverAnnouncementEnabled = obj5.getDiscoverAnnouncementEnabled("fetchDehydrated");
                    let result = null;
                    if (discoverAnnouncementEnabled2) {
                      result = null;
                      if (discoverAnnouncementEnabled) {
                        const obj6 = closure_0(DISCOVER_SUPPORTED_ITEM_TYPES[15]);
                        result = obj6.parseDiscoverAnnouncement(tmp235.body.announcement);
                      }
                    }
                    announcement = result;
                    let tmp82 = true === tmp235.body.announcement_eligible && discoverAnnouncementEnabled2 === discoverAnnouncementEnabled;
                    if (tmp82) {
                      let tmp89;
                      const tmp87 = discoverAnnouncementEnabled;
                      if (tmp87) {
                        tmp89 = null != announcement;
                      } else {
                        tmp89 = null == tmp235.body.announcement;
                      }
                      tmp82 = tmp89;
                    }
                    announcement_eligible = tmp82;
                    const obj20 = { type: "LOAD_ICYMI_DEHYDRATED", items: tmp235.body.items, loadId: tmp235.body.load_id, startTime, isReloading, isInitialLoad: tmp101, discoverRequest, announcement, announcement_eligible };
                    tmp101 = null != closure_0;
                    const dispatch = closure_1(DISCOVER_SUPPORTED_ITEM_TYPES[7]).dispatch;
                    const tmp95 = closure_1(DISCOVER_SUPPORTED_ITEM_TYPES[7]);
                    if (!tmp101) {
                      tmp101 = closure_135_0;
                    }
                    c10 = 9;
                    c11 = 1;
                    const obj21 = { value: dispatch(obj20), done: false };
                    return obj21;
                  }
                } else {
                  c9 = 0;
                  if (c9 === abortController) {
                    c9 = null;
                  }
                  const tmp52 = isReloading && closure_135_15();
                  if (tmp52) {
                    const obj4 = closure_1(DISCOVER_SUPPORTED_ITEM_TYPES[7]);
                    obj4.dispatch({ type: "ICYMI_SET_REFRESHING", refreshing: false });
                  }
                  c11 = 3;
                  return { value: "IconComponent", done: "IconComponent" };
                }
              }
            } else if (8 === c10) {
              c9 = 1;
              error1 = tmp235;
              rate_limited_local = "parse";
              throw tmp235;
            } else if (arg0 === 1) {
              c11 = 3;
              throw value;
            } else if (arg0 === 2) {
              c9 = 0;
              if (c9 === abortController) {
                c9 = null;
              }
              const tmp40 = isReloading && closure_135_15();
              if (tmp40) {
                const obj2 = closure_1(DISCOVER_SUPPORTED_ITEM_TYPES[7]);
                obj2.dispatch({ type: "ICYMI_SET_REFRESHING", refreshing: false });
              }
              c11 = 3;
              const obj22 = { value, done: true };
              return obj22;
            } else {
              if (closure_135_17()) {
                canApply.succeed();
                c16 = 0;
                const _Date = Date;
                discoverAnnouncementEnabled = Date.now();
                announcement_eligible = closure_1;
              }
              let tmp12 = closure_135_17();
              if (tmp12) {
                let tmp15 = null == tmp235.body.error_code || "empty_feed" === tmp235.body.error_code;
                if (!tmp15) {
                  const tmp20 = "persist_error" === tmp235.body.error_code && tmp235.body.items.length > 0;
                  tmp15 = tmp20;
                }
                tmp12 = tmp15;
              }
              if (tmp12) {
                tmp12 = c20 === closure_0;
              }
              if (tmp12) {
                c20 = null;
              }
              c9 = 0;
              if (c9 === abortController) {
                c9 = null;
              }
              const tmp31 = isReloading && closure_135_15();
              if (tmp31) {
                obj = closure_1(DISCOVER_SUPPORTED_ITEM_TYPES[7]);
                obj.dispatch({ type: "ICYMI_SET_REFRESHING", refreshing: false });
              }
            }
            if (closure_135_16()) {
              const tmp173 = isReloading;
              if (tmp173) {
                const obj14 = closure_1(DISCOVER_SUPPORTED_ITEM_TYPES[7]);
                obj14.dispatch({ type: "ICYMI_SET_REFRESHING", refreshing: true });
              }
              c9 = 1;
              const _Date2 = Date;
              if (Date.now() < isSameUser) {
                discoverAnnouncementEnabled = isSameUser;
                rate_limited_local = "rate_limited_local";
                const _Error2 = Error;
                const self5 = this;
                const self6 = this;
                error1 = new Error("Discover is rate limited");
                throw error1;
              } else {
                const obj24 = closure_0(DISCOVER_SUPPORTED_ITEM_TYPES[10]);
                discoverAnnouncementEnabled2 = obj24.getDiscoverAnnouncementEnabled("fetchDehydrated");
                const _URLSearchParams = URLSearchParams;
                const self7 = this;
                const self8 = this;
                uRLSearchParams = new URLSearchParams();
                DISCOVER_SUPPORTED_ITEM_TYPES = closure_0(DISCOVER_SUPPORTED_ITEM_TYPES[11]).DISCOVER_SUPPORTED_ITEM_TYPES;
                closure_1 = DISCOVER_SUPPORTED_ITEM_TYPES[Symbol.iterator]();
                while (closure_1 !== undefined) {
                  c4 = tmp181;
                  let appendResult = uRLSearchParams.append("supported_item_types", c4);
                  c9 = 1;
                  continue;
                }
                uRLSearchParams.append("supported_overlays", closure_0(DISCOVER_SUPPORTED_ITEM_TYPES[10]).ANNOUNCEMENT_CONTENT_TYPE);
                let picks;
                if (closure_0 != null) {
                  picks = closure_0.picks;
                }
                let picks2 = picks;
                if (picks == null) {
                  picks2 = closure_4.getPicks();
                }
                closure_5 = picks2;
                closure_4 = closure_5[Symbol.iterator]();
                while (closure_4 !== undefined) {
                  c6 = tmp201;
                  let appendResult2 = uRLSearchParams.append("game_ids", c6);
                  c9 = 1;
                  continue;
                }
                let tmp207 = closure_135_3;
                if (!tmp207) {
                  const tmp208 = closure_135_4 && closure_1 !== announcement_eligible;
                  tmp207 = tmp208;
                }
                if (tmp207) {
                  uRLSearchParams.append("refresh", "true");
                }
                const _Date3 = Date;
                startTime = Date.now();
                const _AbortController = AbortController;
                const self3 = this;
                const self4 = this;
                abortController = new AbortController();
                signal = abortController.signal;
                c9 = 4;
                c10 = 7;
                c11 = 1;
                const obj23 = {
                  value: obj15.withDiscoverRequestDeadline(abortController, () => {
                              const HTTP = closure_0(DISCOVER_SUPPORTED_ITEM_TYPES[13]).HTTP;
                              const request = {
                                url: constants.GRAVITY_ITEMS_DEHYDRATED,
                                query: closure_1_3.toString(),
                                rejectWithError: false,
                                failImmediatelyWhenRateLimited: true,
                                onRequestCreated() {
                                  c11 = true;
                                },
                                signal,
                                timeout
                              };
                              const get = HTTP.get;
                              timeout = { deadline: closure_0(DISCOVER_SUPPORTED_ITEM_TYPES[12]).DISCOVER_REQUEST_DEADLINE_MS };
                              return get(request);
                            }),
                  done: false
                };
                obj15 = closure_0(DISCOVER_SUPPORTED_ITEM_TYPES[12]);
                return obj23;
              }
            }
          }
        } catch (tmp235) {
          if (0 === c9) {
            c11 = 3;
            throw tmp235;
          } else if (1 === c9) {
            c10 = 3;
          } else if (2 === c9) {
            c10 = 4;
          } else if (3 === c9) {
            c10 = 5;
          } else if (4 === c9) {
            c10 = 6;
          } else {
            c10 = 8;
          }
        }
      }
    });
    return obj(...arguments);
  };
  obj = function _captureRequestErrors() {
    obj = _asyncToGenerator(async (arg0, value) => {
      let bound;
      let items;
      let obj5;
      let retry_after;
      function runRequest() {
        return closure_1_19(...arguments);
      }
      if (c6 === 2) {
        c6 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj3 = { value, done: true };
          return obj3;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        let c4;
        try {
          let closure_0;
          let closure_1;
          let closure_2;
          let DEFAULT_RATE_LIMIT_RETRY_AFTER_SECS;
          c6 = 2;
          if (0 === c5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              closure_0 = undefined;
              closure_1 = undefined;
              closure_2 = undefined;
              DEFAULT_RATE_LIMIT_RETRY_AFTER_SECS = undefined;
              c4 = 2;
              c5 = 3;
              c6 = 1;
              const obj6 = { value: runRequest(), done: false };
              return obj6;
            }
          } else if (1 === c5) {
            c4 = 0;
            closure_10 = closure_10 - 1;
            closure_1_24();
            throw closure_3;
          } else {
            let status;
            if (2 === c5) {
              c4 = 1;
              status = closure_3;
              const tmp25 = closure_130_11;
              if (tmp25) {
                if (closure_130_17()) {
                  if (null != closure_130_14) {
                    if (status === closure_130_9) {
                      const obj7 = { name: retry_after(closure_2[17]).MetricEvents.DISCOVER_FETCH_FAILED, tags: items };
                      const increment = closure_1(closure_2[16]).increment;
                      const tmp35 = closure_1(closure_2[16]);
                      const _HermesInternal = HermesInternal;
                      items = ["reason:" + closure_130_14];
                      increment(obj7);
                      c4 = 1;
                    }
                  }
                }
              }
              c4 = 0;
              closure_10 = closure_10 - 1;
              closure_1_24();
              c6 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            } else if (3 === c5) {
              if (arg0 === 1) {
                c6 = 3;
                throw value;
              } else if (arg0 === 2) {
                c4 = 0;
                closure_10 = closure_10 - 1;
                closure_1_24();
                c6 = 3;
                const obj8 = { value, done: true };
                return obj8;
              } else {
                c4 = 1;
              }
            } else if (4 === c5) {
              c4 = 1;
            } else if (5 === c5) {
              c4 = 1;
              let closure_5 = closure_3;
              const obj2 = closure_1(closure_2[8]);
              obj2.captureException(closure_5);
            } else if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 0;
              closure_10 = closure_10 - 1;
              closure_1_24();
              c6 = 3;
              obj = { value, done: true };
              return obj;
            } else {
              c4 = 1;
            }
            if (null == bound) {
              closure_0 = canApply.fail();
              const _Date = Date;
              let num7 = 0;
              const sum = Date.now() + closure_0;
              if (closure_0 === canApply.max) {
                const _Math = Math;
                num7 = Math.random() * closure_0;
              }
              let closure_16 = sum + num7;
            }
            if (null != status) {
              if (typeof status === "object") {
                if ("status" in status) {
                  if (429 === status.status) {
                    closure_1 = status;
                    const retryAfter = closure_1.retryAfter;
                    retry_after = retryAfter;
                    if (retryAfter == null) {
                      const body = closure_1.body;
                      retry_after = undefined;
                      if (body != null) {
                        retry_after = body.retry_after;
                      }
                    }
                    closure_2 = retry_after;
                    if (typeof closure_2 === "number") {
                      const _Number = Number;
                      if (Number.isFinite(closure_2)) {
                        if (closure_2 >= 0) {
                          const _Math2 = Math;
                          DEFAULT_RATE_LIMIT_RETRY_AFTER_SECS = Math.max(1, closure_2);
                        }
                        const _Math3 = Math;
                        const _Date2 = Date;
                        bound = Math.max(bound, Date.now() + 1000 * DEFAULT_RATE_LIMIT_RETRY_AFTER_SECS);
                      }
                    }
                    DEFAULT_RATE_LIMIT_RETRY_AFTER_SECS = retry_after(closure_2[13]).DEFAULT_RATE_LIMIT_RETRY_AFTER_SECS;
                  }
                }
              }
            }
            c4 = 4;
            const obj9 = { type: "DISCOVER_REQUEST_FAILED", identity, retryAfterAt: bound };
            c5 = 6;
            c6 = 1;
            const obj10 = { value: obj5.dispatch(obj9), done: false };
            obj5 = closure_1(closure_2[7]);
            return obj10;
          }
        } catch (tmp84) {
          closure_3 = tmp84;
          if (0 === c4) {
            c6 = 3;
            throw tmp84;
          } else if (1 === c4) {
            c5 = 1;
          } else if (2 === c4) {
            c5 = 2;
          } else if (3 === c4) {
            c5 = 4;
          } else {
            c5 = 5;
          }
        }
      }
    });
    return obj(...arguments);
  };
  let currentUser = UserStore.getCurrentUser();
  id = undefined;
  if (currentUser != null) {
    id = currentUser.id;
  }
  let tmp3 = null;
  if (isDiscoverPickerCommit) {
    tmp3 = obj;
  }
  UserStore = tmp3;
  closure_7 = obj;
  closure_8 = closure_23;
  let discoverRequestGuard = require("DiscoverRequestState").discoverRequestGuard;
  const observeGate = discoverRequestGuard.observeGate;
  obj = require("WaterwheelsDiscoverExperiment");
  observeGate(obj.getWaterwheelsDiscoverEnabled("fetchDehydrated"));
  let discoverRequestGuard2 = require("DiscoverRequestState").discoverRequestGuard;
  const capture = discoverRequestGuard2.capture;
  if (id == null) {
    id = null;
  }
  authSessionIdHash = id.getAuthSessionIdHash();
  if (authSessionIdHash == null) {
    authSessionIdHash = null;
  }
  authSessionIdHash = capture(id, authSessionIdHash);
  c11 = false;
  c12 = null;
  c13 = null;
  c14 = null;
  closure_18 = closure_8;
  authSessionIdHash = authSessionIdHash + 1;
  const tmp6 = captureRequestErrors();
  closure_8 = tmp6;
  notifyDiscoverRequestListeners();
  return tmp6;
}
let UserStore = UserStore_mod;
const Endpoints = Constants.Endpoints;
let closure_8 = Promise.resolve();
let c9 = null;
let c10 = 0;
let c11 = 0;
let c12 = 0;
let closure_13 = 0;
let c14 = 0;
let c15 = 0;
let c16 = 0;
let tmp2 = new BackoffDefault(1000, 60000);
let closure_17 = tmp2;
const set = new Set();
let closure_19 = {};
let c20 = null;
let tmp4 = null;
if (AuthenticationStore.isAuthenticated()) {
  let id = AuthenticationStore.getId();
  if (id == null) {
    id = null;
  }
  tmp4 = id;
}
id = tmp4;
let tmp6 = null;
if (null != tmp4) {
  let authSessionIdHash = AuthenticationStore.getAuthSessionIdHash();
  if (authSessionIdHash == null) {
    authSessionIdHash = null;
  }
  tmp6 = authSessionIdHash;
}
function resetDiscoverAccount() {
  c20 = null;
  closure_19 = {};
  c11 = 0;
  c12 = 0;
  closure_13 = 0;
  c14 = 0;
  c15 = 0;
  c16 = 0;
  closure_17.succeed();
  const obj = c9;
  if (c9 != null) {
    obj.abort();
  }
  closure_23 = {};
  const discoverRequestGuard = DiscoverRequestState.discoverRequestGuard;
  discoverRequestGuard.resetSession();
  id = null;
  authSessionIdHash = null;
}
authSessionIdHash = tmp6;
let closure_23 = {};
let Dispatcher = Dispatcher_mod;
const subscription = Dispatcher.subscribe("LOGOUT", resetDiscoverAccount);
Dispatcher = Dispatcher_mod;
const subscription1 = Dispatcher.subscribe("LOGIN_SUCCESS", resetDiscoverAccount);
Dispatcher = Dispatcher_mod;
const subscription2 = Dispatcher.subscribe("LOGIN_RESET", (isMultiAccount) => {
  if (!isMultiAccount.isMultiAccount) {
    c20 = null;
    closure_19 = {};
    c11 = 0;
    c12 = 0;
    closure_13 = 0;
    c14 = 0;
    c15 = 0;
    c16 = 0;
    closure_17.succeed();
    const obj = c9;
    if (c9 != null) {
      obj.abort();
    }
    closure_23 = {};
    const discoverRequestGuard = DiscoverRequestState.discoverRequestGuard;
    discoverRequestGuard.resetSession();
    id = null;
    authSessionIdHash = null;
  }
});
Dispatcher = Dispatcher_mod;
const subscription3 = Dispatcher.subscribe("AGE_GATE_LOGOUT_UNDERAGE_NEW_USER", resetDiscoverAccount);
Dispatcher = Dispatcher_mod;
const subscription4 = Dispatcher.subscribe("CLOSE_SUSPENDED_USER", resetDiscoverAccount);
Dispatcher = Dispatcher_mod;
const subscription5 = Dispatcher.subscribe("CONNECTION_CLOSED", (code) => {
  if (4004 === code.code) {
    c20 = null;
    closure_19 = {};
    c11 = 0;
    c12 = 0;
    closure_13 = 0;
    c14 = 0;
    c15 = 0;
    c16 = 0;
    closure_17.succeed();
    const obj = c9;
    if (c9 != null) {
      obj.abort();
    }
    closure_23 = {};
    const discoverRequestGuard = DiscoverRequestState.discoverRequestGuard;
    discoverRequestGuard.resetSession();
    id = null;
    authSessionIdHash = null;
  }
});
Dispatcher = Dispatcher_mod;
const subscription6 = Dispatcher.subscribe("CONNECTION_OPEN", (authSessionIdHash) => {
  authSessionIdHash = authSessionIdHash.authSessionIdHash;
  id = authSessionIdHash.user.id;
  if (id !== id) {
    c20 = null;
    closure_19 = {};
    c11 = 0;
    c12 = 0;
    closure_13 = 0;
    c14 = 0;
    c15 = 0;
    c16 = 0;
    closure_17.succeed();
    const obj = c9;
    if (c9 != null) {
      obj.abort();
    }
    closure_23 = {};
    const discoverRequestGuard = DiscoverRequestState.discoverRequestGuard;
    discoverRequestGuard.resetSession();
    authSessionIdHash = null;
  }
  if (null != authSessionIdHash) {
    const tmp9 = null != authSessionIdHash && authSessionIdHash !== authSessionIdHash;
    if (tmp9) {
      c20 = null;
      closure_19 = {};
      c11 = 0;
      c12 = 0;
      closure_13 = 0;
      c14 = 0;
      c15 = 0;
      c16 = 0;
      closure_17.succeed();
      const obj2 = c9;
      if (c9 != null) {
        obj2.abort();
      }
      closure_23 = {};
      const discoverRequestGuard2 = DiscoverRequestState.discoverRequestGuard;
      discoverRequestGuard2.resetSession();
    }
  }
});
Dispatcher = Dispatcher_mod;
const subscription7 = Dispatcher.subscribe("AUTH_SESSION_CHANGE", (authSessionIdHash) => {
  authSessionIdHash = authSessionIdHash.authSessionIdHash;
  if (null != authSessionIdHash) {
    const tmp2 = null != authSessionIdHash && authSessionIdHash !== authSessionIdHash;
    if (tmp2) {
      c20 = null;
      closure_19 = {};
      c11 = 0;
      c12 = 0;
      closure_13 = 0;
      c14 = 0;
      c15 = 0;
      c16 = 0;
      closure_17.succeed();
      const obj = c9;
      if (c9 != null) {
        obj.abort();
      }
      closure_23 = {};
      const discoverRequestGuard = DiscoverRequestState.discoverRequestGuard;
      discoverRequestGuard.resetSession();
    }
  }
});
timeout = {
  fetchPopularGuildsFromCategories(stateFromStoresArray1, sum) {
    let closure_0 = stateFromStoresArray1;
    let closure_1 = sum;
    return (async (arg0, value) => {
      let obj5;
      if (c5 === 2) {
        c5 = 3;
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
          let offset;
          let guilds;
          c5 = 2;
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              offset = tmp;
              const category_ids = tmp4;
              guilds = undefined;
              c3 = 1;
              const HTTP = category_ids(closure_2[13]).HTTP;
              const request = { url: constants.GRAVITY_TOPIC_GUILDS, body: obj5, rejectWithError: false };
              obj5 = { category_ids, offset };
              c4 = 2;
              c5 = 1;
              const obj6 = { value: HTTP.post(request), done: false };
              return obj6;
            }
          } else if (1 === c4) {
            c3 = 0;
            offset = closure_2;
            const obj4 = offset(closure_2[8]);
            obj4.captureException(offset);
            c5 = 3;
            return { value: false, done: true };
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            c5 = 3;
            const obj7 = { value, done: true };
            return obj7;
          } else {
            guilds = value.body.guilds;
            const obj8 = { type: "LOAD_ICYMI_POPULAR_GUILDS", categoryIds: closure_129_0, guilds, offset: closure_129_1 };
            const obj = offset(closure_2[7]);
            obj.dispatch(obj8);
            c3 = 0;
            c5 = 3;
            return { value: true, done: true };
          }
        } catch (tmp21) {
          closure_2 = tmp21;
          if (0 === c3) {
            c5 = 3;
            throw tmp21;
          } else {
            c4 = 1;
          }
        }
      }
    })();
  },
  subscribeDiscoverRequests(requestWhenReady) {
    let closure_0 = requestWhenReady;
    set.add(requestWhenReady);
    return () => {
      set.delete(requestWhenReady);
    };
  },
  hasDiscoverRequestInFlight() {
    return c10 > 0;
  },
  canAutoRetryDiscover() {
    return Date.now() >= c16;
  },
  recordDiscoverJoin() {
    closure_13 = closure_13 + 1;
  },
  hasDiscoverJoinSinceLoad() {
    return closure_13 !== c14;
  },
  shouldSkipDiscoverPullRefresh() {
    let tmp = c12 > 0 && closure_13 === c14;
    if (tmp) {
      const _Date = Date;
      tmp = Date.now() - c12 < 60000;
    }
    return tmp;
  },
  fetchDehydrated(arg0) {
    let obj = arg0;
    if (arg0 === undefined) {
      obj = {};
    }
    return (async (arg0, value) => {
      let c0;
      let isReloading;
      let obj12;
      let obj18;
      function dispatchDiscoverPickerCommit() {
        return closure_1_27(...arguments);
      }
      if (c8 === 2) {
        c8 = 3;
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
          let picks;
          let isInitialLoad;
          let startTime;
          let HTTP;
          let _null;
          c8 = 2;
          if (0 === constants) {
            if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              c8 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              picks = tmp;
              isInitialLoad = undefined;
              isReloading = undefined;
              startTime = undefined;
              HTTP = undefined;
              ({ isInitialLoad: c0, isReloading } = obj);
              const forceRefresh = obj.forceRefresh;
              currentUser = currentUser.getCurrentUser();
              id = undefined;
              const tmp62 = setDiscoverUser;
              if (currentUser != null) {
                id = currentUser.id;
              }
              isInitialLoad = id;
              if (id == null) {
                isInitialLoad = null;
              }
              tmp62(isInitialLoad);
              setDiscoverAuthSessionIdHash(authSessionIdHash.getAuthSessionIdHash());
              let isDiscoverPickerCommit = tmp61.isDiscoverPickerCommit;
              const obj5 = authSessionIdHash;
              if (isDiscoverPickerCommit) {
                isDiscoverPickerCommit = null != closure_1_21;
              }
              if (isDiscoverPickerCommit) {
                const obj6 = closure_1_9;
                if (closure_1_9 != null) {
                  obj6.abort();
                }
                closure_19 = {};
                const obj7 = { picks: picks.getPicks() };
                const discoverRequestGuard = isInitialLoad(startTime[6]).discoverRequestGuard;
                const observeGate = discoverRequestGuard.observeGate;
                const obj8 = isInitialLoad(startTime[9]);
                observeGate(obj8.getWaterwheelsDiscoverEnabled("fetchDehydrated"));
                const discoverRequestGuard2 = isInitialLoad(startTime[6]).discoverRequestGuard;
                discoverRequestGuard2.commitPicker();
                const discoverRequestGuard3 = isInitialLoad(startTime[6]).discoverRequestGuard;
                const capture = discoverRequestGuard3.capture;
                authSessionIdHash = obj5.getAuthSessionIdHash();
                _null = authSessionIdHash;
                const tmp28 = closure_1_21;
                if (authSessionIdHash == null) {
                  _null = null;
                }
                const clearDiscoverSnapshot = tmp61.clearDiscoverSnapshot;
                startTime = clearDiscoverSnapshot;
                const captureResult = capture(tmp28, _null);
                if (clearDiscoverSnapshot == null) {
                  startTime = false;
                }
                dispatchDiscoverPickerCommit(captureResult, startTime);
              }
              const obj9 = isInitialLoad(startTime[18]);
              if (obj9.icymiEnabled("fetchDehydrated")) {
                const tmp34Result = isInitialLoad(startTime[9]);
                if (tmp34Result.getWaterwheelsDiscoverEnabled("fetchDehydrated")) {
                  if (obj.isDiscoverBackground) {
                    c8 = 3;
                    return { value: "IconComponent", done: "IconComponent" };
                  }
                  c8 = 3;
                  const obj10 = { value: fetchDiscoverDehydrated(obj), done: true };
                  return obj10;
                } else if (!obj.isDiscoverPickerCommit) {
                  if (isReloading) {
                    const obj11 = _null(startTime[7]);
                    obj11.dispatch({ type: "ICYMI_SET_REFRESHING", refreshing: true });
                  }
                  currentUser = 1;
                  const _Date = Date;
                  startTime = Date.now();
                  HTTP = tmp34(startTime[13]).HTTP;
                  const request = { url: constants.GRAVITY_ITEMS_DEHYDRATED, query: obj12, rejectWithError: false };
                  obj12 = { refresh: forceRefresh };
                  constants = 2;
                  c8 = 1;
                  const obj13 = { value: HTTP.get(request), done: false };
                  return obj13;
                }
              }
            }
          } else if (1 === constants) {
            currentUser = 0;
            picks = authSessionIdHash;
            const obj4 = _null(startTime[8]);
            obj4.captureException(picks);
          } else if (2 === constants) {
            if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              currentUser = 0;
              c8 = 3;
              const obj14 = { value, done: true };
              return obj14;
            } else {
              HTTP = value;
              const obj15 = { type: "LOAD_ICYMI_DEHYDRATED", items: HTTP.body.items, loadId: HTTP.body.load_id, startTime, isReloading, isInitialLoad };
              constants = 3;
              c8 = 1;
              const obj16 = { value: obj18.dispatch(obj15), done: false };
              obj18 = _null(startTime[7]);
              return obj16;
            }
          } else if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            currentUser = 0;
            c8 = 3;
            obj = { value, done: true };
            return obj;
          } else {
            currentUser = 0;
          }
          c8 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        } catch (tmp44) {
          authSessionIdHash = tmp44;
          if (0 === currentUser) {
            c8 = 3;
            throw tmp44;
          } else {
            constants = 1;
          }
        }
      }
    })();
  },
  gravityJoinGuild(items, icymi_info_modal) {
    let closure_1 = icymi_info_modal;
    return (async (arg0, value) => {
      let closure_0;
      let obj5;
      if (c5 === 2) {
        c5 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj3 = { value, done: true };
          return obj3;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        let c3;
        try {
          let _location;
          c5 = 2;
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              _location = tmp;
              items = tmp4;
              const obj8 = items(closure_2[18]);
              const tmp23 = items;
              if (obj8.icymiEnabled("gravityJoinGuild")) {
                if (0 !== items.length) {
                  c3 = 1;
                  const HTTP = tmp23(closure_2[13]).HTTP;
                  const request = { url: constants.GRAVITY_JOIN_GUILD, body: obj5, rejectWithError: false };
                  obj5 = { guild_ids: tmp13, location: _location };
                  c4 = 2;
                  c5 = 1;
                  const obj6 = { value: HTTP.post(request), done: false };
                  return obj6;
                }
              }
              c5 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            }
          } else if (1 === c4) {
            c3 = 0;
            items = closure_2;
            const obj2 = _location(closure_2[8]);
            obj2.captureException(items);
            c5 = 3;
            return { value: false, done: true };
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            c5 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            c3 = 0;
            c5 = 3;
            return { value: true, done: true };
          }
        } catch (tmp17) {
          closure_2 = tmp17;
          if (0 === c3) {
            c5 = 3;
            throw tmp17;
          } else {
            c4 = 1;
          }
        }
      }
    })();
  },
  fetchForNotification(channel_id, message_id) {
    let closure_0 = channel_id;
    let closure_1 = message_id;
    return (async (arg0, value) => {
      let items;
      let obj5;
      if (c5 === 2) {
        c5 = 3;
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
          c5 = 2;
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              message_id = tmp;
              channel_id = undefined;
              const obj11 = channel_id(closure_2[18]);
              const tmp31 = channel_id;
              if (obj11.icymiEnabled("fetchInitial")) {
                c3 = 1;
                const HTTP = tmp31(closure_2[13]).HTTP;
                const request = { url: constants.GRAVITY_ITEMS_HYDRATE, body: obj5, rejectWithError: false };
                obj5 = { message_items: items, activity_items: [] };
                const obj6 = { channel_id, message_id };
                items = [obj6];
                c4 = 2;
                c5 = 1;
                const obj7 = { value: HTTP.post(request), done: false };
                return obj7;
              }
            }
          } else if (1 === c4) {
            c3 = 0;
            message_id = closure_2;
            const obj4 = message_id(closure_2[8]);
            obj4.captureException(message_id);
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            c5 = 3;
            const obj8 = { value, done: true };
            return obj8;
          } else {
            channel_id = value;
            if (0 === channel_id.body.message_items.length) {
              c3 = 0;
              c5 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            } else {
              const obj9 = { type: "LOAD_ICYMI_FROM_NOTIFICATION", messageItem: channel_id.body.message_items[0] };
              const obj = message_id(closure_2[7]);
              obj.dispatch(obj9);
              c3 = 0;
            }
          }
          c5 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        } catch (tmp23) {
          closure_2 = tmp23;
          if (0 === c3) {
            c5 = 3;
            throw tmp23;
          } else {
            c4 = 1;
          }
        }
      }
    })();
  },
  fetchForStatusNotification(customStatusItem) {
    const obj = ICYMIExperiment;
    if (obj.icymiEnabled("fetchInitialStatus")) {
      const obj3 = { type: "LOAD_ICYMI_FROM_NOTIFICATION", customStatusItem };
      const obj2 = Dispatcher;
      obj2.dispatch(obj3);
    }
  },
  fetchHydrated(arg0, arg1, arg2) {
    let closure_0 = arg0;
    let closure_1 = arg1;
    let closure_2 = arg2;
    return (async (arg0, value) => {
      let obj9;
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
        let tmp30;
        let c3;
        try {
          let endingIndex;
          let startingIndex;
          let messageItems;
          let activityItems;
          let hydrationId;
          c5 = 2;
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj7 = { value, done: true };
              return obj7;
            } else {
              endingIndex = tmp;
              startingIndex = tmp4;
              messageItems = undefined;
              activityItems = undefined;
              tmp30 = undefined;
              hydrationId = undefined;
              const obj15 = startingIndex(tmp30[18]);
              if (obj15.icymiEnabled("fetchHydrated")) {
                messageItems = tmp30.messageItems;
                activityItems = tmp30.activityItems;
                if (0 === messageItems.length) {
                  if (0 === activityItems.length) {
                    const obj8 = { type: "LOAD_ICYMI_HYDRATED", requestMessageItems: [], requestActivityItems: [], messageItems: [], activityItems: [], startingIndex, endingIndex };
                    const obj6 = endingIndex(tmp30[7]);
                    obj6.dispatch(obj8);
                  }
                }
                c3 = 1;
                const HTTP = startingIndex(tmp30[13]).HTTP;
                const request = { url: constants.GRAVITY_ITEMS_HYDRATE, body: obj9, rejectWithError: false };
                obj9 = { message_items: messageItems, activity_items: activityItems };
                c4 = 2;
                c5 = 1;
                const obj10 = { value: HTTP.post(request), done: false };
                return obj10;
              }
            }
          } else if (1 === c4) {
            c3 = 0;
            let closure_4 = tmp30;
            const obj2 = endingIndex(tmp30[8]);
            obj2.captureException(closure_4);
            const obj3 = startingIndex(tmp30[19]);
            hydrationId = obj3.generateHydrationId(closure_129_0, closure_129_1);
            const obj11 = { type: "LOAD_ICYMI_HYDRATED_FAILED", hydrationId };
            const obj4 = endingIndex(tmp30[7]);
            obj4.dispatch(obj11);
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            c5 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            tmp30 = value;
            const obj12 = { type: "LOAD_ICYMI_HYDRATED", requestMessageItems: messageItems, requestActivityItems: activityItems, messageItems: tmp30.body.message_items, activityItems: tmp30.body.activity_items, startingIndex: closure_129_0, endingIndex: closure_129_1 };
            const obj13 = endingIndex(tmp30[7]);
            obj13.dispatch(obj12);
            c3 = 0;
          }
          c5 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        } catch (tmp30) {
          if (0 === c3) {
            c5 = 3;
            throw tmp30;
          } else {
            c4 = 1;
          }
        }
      }
    })();
  },
  getGuildChannelScores() {
    let constants;
    return (async (arg0, value) => {
      if (c5 === 2) {
        c5 = 3;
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
          let closure_1;
          let body;
          c5 = 2;
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_1 = tmp;
              body = undefined;
              const obj9 = ICYMIExperiment;
              const tmp27 = require;
              if (obj9.icymiEnabled("guildChannelScores")) {
                c3 = 1;
                const HTTP = tmp27(dependencyMap[13]).HTTP;
                const obj5 = { url: constants.GRAVITY_CUSTOM_SCORES, rejectWithError: false };
                c4 = 2;
                c5 = 1;
                const obj6 = { value: HTTP.get(obj5), done: false };
                return obj6;
              }
            }
          } else if (1 === c4) {
            c3 = 0;
            closure_1 = closure_2;
            const obj4 = closure_129_1(closure_129_2[8]);
            obj4.captureException(closure_1);
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            c5 = 3;
            const obj7 = { value, done: true };
            return obj7;
          } else {
            body = value;
            const obj8 = { type: "LOAD_ICYMI_CUSTOM_SCORES", scores: body.body };
            const obj = closure_129_1(closure_129_2[7]);
            obj.dispatch(obj8);
            c3 = 0;
          }
          c5 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        } catch (tmp21) {
          closure_2 = tmp21;
          if (0 === c3) {
            c5 = 3;
            throw tmp21;
          } else {
            c4 = 1;
          }
        }
      }
    })();
  },
  getRecommendedGuilds() {
    let constants;
    return (async (arg0, value) => {
      if (c5 === 2) {
        c5 = 3;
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
          let closure_1;
          let body;
          c5 = 2;
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_1 = tmp;
              body = undefined;
              const obj9 = ICYMIExperiment;
              const tmp27 = require;
              if (obj9.icymiEnabled("recommendedGuilds")) {
                c3 = 1;
                const HTTP = tmp27(dependencyMap[13]).HTTP;
                const obj5 = { url: constants.GRAVITY_RECOMMENDED_GUILDS, rejectWithError: false };
                c4 = 2;
                c5 = 1;
                const obj6 = { value: HTTP.get(obj5), done: false };
                return obj6;
              }
            }
          } else if (1 === c4) {
            c3 = 0;
            closure_1 = closure_2;
            const obj4 = closure_129_1(closure_129_2[8]);
            obj4.captureException(closure_1);
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            c5 = 3;
            const obj7 = { value, done: true };
            return obj7;
          } else {
            body = value;
            const obj8 = { type: "LOAD_ICYMI_RECOMMENDED_GUILDS", guilds: body.body.guilds };
            const obj = closure_129_1(closure_129_2[7]);
            obj.dispatch(obj8);
            c3 = 0;
          }
          c5 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        } catch (tmp21) {
          closure_2 = tmp21;
          if (0 === c3) {
            c5 = 3;
            throw tmp21;
          } else {
            c4 = 1;
          }
        }
      }
    })();
  },
  getMediaForCurrentStatus() {
    let constants;
    return (async (arg0, value) => {
      if (c5 === 2) {
        c5 = 3;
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
          let setting;
          let body;
          let HTTP;
          c5 = 2;
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              setting = undefined;
              body = undefined;
              const obj7 = ICYMIExperiment;
              if (obj7.icymiEnabled("mediaForCurrentStatus")) {
                const CustomStatusSetting = tmp32(dependencyMap[20]).CustomStatusSetting;
                setting = CustomStatusSetting.getSetting();
                if (null != setting) {
                  if (null != setting.createdAtMs) {
                    c3 = 1;
                    HTTP = tmp32(dependencyMap[13]).HTTP;
                    const obj4 = { url: constants.GRAVITY_ATTACHMENTS, rejectWithError: false };
                    c4 = 2;
                    c5 = 1;
                    const obj5 = { value: HTTP.get(obj4), done: false };
                    return obj5;
                  }
                }
              }
            }
          } else if (1 === tmp4) {
            c3 = 0;
            HTTP = closure_129_1(closure_129_2[8]);
            HTTP.captureException(closure_2);
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            c5 = 3;
            const obj6 = { value, done: true };
            return obj6;
          } else {
            body = value;
            HTTP = closure_129_1(closure_129_2[7]);
            const obj = { type: "LOAD_ICYMI_CURRENT_STATUS_MEDIA", attachments: body.body.attachments, createdAtMs: Number(setting.createdAtMs) };
            const _Number = Number;
            const dispatch = HTTP.dispatch;
            dispatch(obj);
            c3 = 0;
          }
          c5 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        } catch (tmp24) {
          closure_2 = tmp24;
          if (0 === c3) {
            c5 = 3;
            throw tmp24;
          } else {
            c4 = 1;
          }
        }
      }
    })();
  },
  reloadICYMITab() {
    const obj = Dispatcher;
    obj.dispatch({ type: "RELOAD_ICYMI" });
  },
  loadHydratedAttempt(hydrationId) {
    const obj = Dispatcher;
    const obj2 = { type: "LOAD_ICYMI_HYDRATED_ATTEMPT", hydrationId };
    obj.dispatch(obj2);
  },
  openICYMITab() {
    const obj = Dispatcher;
    obj.dispatch({ type: "ICYMI_TAB_OPENED" });
  },
  closeICYMITab() {
    const obj = Dispatcher;
    obj.dispatch({ type: "ICYMI_TAB_CLOSED" });
  },
  startItemsDwell(items) {
    const obj = Dispatcher;
    const obj2 = { type: "ICYMI_ITEMS_DWELL_START", items };
    obj.dispatch(obj2);
  },
  triggerItemsLongImpression(items) {
    const obj = Dispatcher;
    const obj2 = { type: "ICYMI_ITEMS_LONG_IMPRESSION", items };
    obj.dispatch(obj2);
  },
  ackGravityItems(items, override) {
    const obj = Dispatcher;
    const obj2 = { type: "ICYMI_ACK_ITEMS", items, override };
    return obj.dispatch(obj2);
  },
  gravityScrollEvent(timestamp) {
    const obj = Dispatcher;
    const obj2 = { type: "ICYMI_SCROLL_EVENT", timestamp };
    return obj.dispatch(obj2);
  },
  setFilters(filters) {
    const obj = Dispatcher;
    const obj2 = { type: "SET_ICYMI_FILTERS", filters };
    return obj.dispatch(obj2);
  },
  giveFeedback() {
    const obj = Dispatcher;
    return obj.dispatch({ type: "ICYMI_FEEDBACK_GIVEN" });
  },
  addedRecommendedGuild() {
    const obj = Dispatcher;
    return obj.dispatch({ type: "ICYMI_JOINED_RECOMMENDED_GUILD" });
  },
  setVideosMuted(muted) {
    const obj = Dispatcher;
    const obj2 = { type: "ICYMI_SET_VIDEOS_MUTED", muted };
    obj.dispatch(obj2);
  },
  setTabFocused(isFocused) {
    const obj = Dispatcher;
    const obj2 = { type: "ICYMI_SET_FOCUSED_TAB", focused: isFocused };
    obj.dispatch(obj2);
  },
  setCardHeight(itemId, height) {
    const obj = Dispatcher;
    const obj2 = { type: "ICYMI_SET_CARD_HEIGHT", itemId, height };
    obj.dispatch(obj2);
  },
  takeSurvey() {
    let timestamp = arg0;
    if (arg0 === undefined) {
      const _Date = Date;
      timestamp = Date.now();
    }
    const obj = Dispatcher;
    obj.dispatch({ type: "ICYMI_TAKE_SURVEY", takenAt: timestamp });
  },
  itemInteracted(id, hotwheels_gaming_activity, open_profile) {
    const obj = Dispatcher;
    const obj2 = { type: "ICYMI_ITEM_INTERACTED", itemId: id, itemType: hotwheels_gaming_activity, actionType: open_profile };
    obj.dispatch(obj2);
  },
  feedItemActioned(arg0) {
    const dispatch = Dispatcher.dispatch;
    const obj = { type: "ICYMI_FEED_ITEM_ACTIONED" };
    Dispatcher;
    const merged = Object.assign(arg0);
    dispatch(obj);
  },
  feedFilterActioned(arg0) {
    const dispatch = Dispatcher.dispatch;
    const obj = { type: "ICYMI_FEED_FILTER_ACTIONED" };
    Dispatcher;
    const merged = Object.assign(arg0);
    dispatch(obj);
  },
  feedPageActioned(arg0) {
    const dispatch = Dispatcher.dispatch;
    const obj = { type: "ICYMI_FEED_PAGE_ACTIONED" };
    Dispatcher;
    const merged = Object.assign(arg0);
    dispatch(obj);
  }
};
let result = size.fileFinishedImporting("modules/icymi/ICYMIActionCreators.tsx");

export default timeout;
