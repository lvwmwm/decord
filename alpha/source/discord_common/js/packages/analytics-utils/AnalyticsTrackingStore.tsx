// Module ID: 1268
// Function ID: 1269
// Name: AnalyticsTrackingStore
// Dependencies: [5, 1082, 4, 1269, 1257, 1272, 1273, 1289, 504, 2]
// Exports: analyticsTrackingStoreMaker

// Module 1268 (AnalyticsTrackingStore)
import logger_Logger from "logger/Logger" /* 4 */;
import FingerprintUtils from "FingerprintUtils" /* 1257 */;
import discord_common_IdGenerator from "discord_common/IdGenerator" /* 1269 */;
import scienceBatches from "scienceBatches" /* 1272 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import Constants from "Constants" /* 1082 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let MAX_SAFE_INTEGER, c8, closure_15, closure_16, event_queue_batch_count, event_queue_batch_max_size, event_queue_rejection_count, fingerprint, first_seen_event_sequence_number, id, map, rpc_failure_count, rpc_success_count, set, telemetry_period_start_timestamp, trace, userId, v4Result;

let closure_4;
let hasOwnProperty;
function defaultGetSessionId() {
  return Promise.resolve({ sessionId: "useEffect" });
}
({ TelemetryEndpoints: closure_4, TelemetryEvents: hasOwnProperty } = Constants);
let c6 = "x-science-test";
let logger = new logger_Logger.Logger("AnalyticsTrackingStore");
let closure_8 = [0, 100, 1000];
let c9 = 3600000;
let c10 = 60000;
let c11 = 3600000;
let c12 = 1500;
const map1 = 0;
let closure_14 = 0;
let c15 = 0;
let c16 = 0;
let closure_17 = 0;
let closure_18 = null;
let c19 = 0;
let c21 = 0;
let c22 = 0;
let obj = null;
let c24 = false;
let c25 = null;
let c26 = null;
let fn = window.requestIdleCallback;
if (fn == null) {
  fn = (arg0) => {
    let closure_0 = arg0;
    return setImmediate(() => closure_0());
  };
}
const idGenerator = new discord_common_IdGenerator.IdGenerator();
obj = {
  handleConnectionOpen() {

  },
  handleConnectionClosed() {

  },
  handleFingerprint() {

  },
  handleTrack() {

  },
  handleSetAnalyticsToken() {

  }
};
let closure_32 = [];
let c33 = null;
let c34 = false;
let result = size.fileFinishedImporting("../discord_common/js/packages/analytics-utils/AnalyticsTrackingStore.tsx");

export const AnalyticsActionHandlers = obj;
export const analyticsTrackingStoreMaker = (getLaunchSignature) => {
  let actionHandler;
  let dispatcher;
  let drainTimeoutOverride;
  let getSessionId;
  let scheduleWhenIdle;
  let science_request_id;
  let science_response;
  let timeout;
  ({ dispatcher, actionHandler, getFingerprint: require, getSessionId } = getLaunchSignature);
  if (getSessionId === undefined) {
    getSessionId = defaultGetSessionId;
  }
  ({ TRACKING_URL: dependencyMap, drainTimeoutOverride, waitFor: _asyncToGenerator, scheduleWhenIdle } = getLaunchSignature);
  if (scheduleWhenIdle === undefined) {
    scheduleWhenIdle = fn;
  }
  const B = getLaunchSignature.getLaunchSignature;
  if (B === undefined) {
    class B {
      constructor() {
        return null;
      }
    }
  }
  ({ submitEvents: c6, sendUnloadRequest: logger } = getLaunchSignature);
  function canDrain() {
    let tmp = 0 !== closure_32.length;
    if (tmp) {
      let tmp5;
      if (null != userId) {
        tmp5 = null != analyticsToken;
      } else {
        tmp5 = null != require();
      }
      tmp = tmp5;
    }
    return tmp;
  }
  function scheduleDrain(shouldFlushOnNextTick) {
    let flag = shouldFlushOnNextTick.shouldFlushOnNextTick;
    if (flag === undefined) {
      flag = false;
    }
    let tmp = null == c33;
    if (tmp) {
      let tmp3 = 0 !== closure_32.length;
      if (tmp3) {
        let tmp6;
        if (null != userId) {
          tmp6 = null != analyticsToken;
        } else {
          tmp6 = null != require();
        }
        tmp3 = tmp6;
      }
      tmp = tmp3;
    }
    if (tmp) {
      let timerId;
      if (flag) {
        const _setTimeout = setTimeout;
        timerId = setTimeout(drainEventsQueue, 0);
      } else {
        obj = { timeout };
        timerId = scheduleWhenIdle(drainEventsQueue, obj);
      }
      c33 = timerId;
    }
  }
  function drainEventsQueue() {
    let unshift;
    c33 = null;
    let tmp = 0 !== unshift.length;
    if (tmp) {
      let tmp4;
      if (null != userId) {
        tmp4 = null != analyticsToken;
      } else {
        tmp4 = null != require();
      }
      tmp = tmp4;
    }
    if (tmp) {
      const substr = unshift.slice();
      unshift = [];
      c19 = c19 + 1;
      let num2 = substr.length;
      const _Math = Math;
      MAX_SAFE_INTEGER = Math.min(MAX_SAFE_INTEGER, num2);
      const _Math2 = Math;
      c21 = Math.max(c21, num2);
      const tmp12 = c22;
      if (num2 === undefined) {
        num2 = 1;
      }
      c22 = tmp12 + num2;
      const promise = submitEventsImmediately(substr);
      promise.then(() => {
        closure_15 = closure_15 + 1;
      }, (retryEvents) => {
        unshift = unshift.unshift;
        retryEvents = retryEvents.retryEvents;
        if (retryEvents == null) {
          retryEvents = substr;
        }
        const items = [...retryEvents];
        unshift.apply(items);
        closure_16 = closure_16 + 1;
      });
      return promise;
    } else {
      return Promise.resolve();
    }
  }
  function submitEventsImmediately(items, CLIENT_TELEMETRY) {
    return obj(...arguments);
  }
  let headers = function _submitEventsImmediately() {
    obj = _asyncToGenerator(async (arg0, value) => {
      let c7;
      let closure_1;
      let closure_4;
      let substr;
      let tmp3;
      let closure_0 = arg0;
      let closure_2 = arg2;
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
        let closure_5;
        try {
          let flag;
          let closure_3;
          let sendBatch;
          c8 = 2;
          let tmp4 = logger;
          if (0 === logger) {
            if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              c8 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              let client_send_timestamp = tmp;
              flag = undefined;
              let obj4 = closure_2;
              if (closure_2 === undefined) {
                obj4 = {};
              }
              flag = obj4.requireSingleRequest ?? false;
              closure_3 = undefined;
              client_send_timestamp = undefined;
              closure_5 = undefined;
              c6 = undefined;
              closure_8 = undefined;
              sendBatch = function sendBatch(c7) {
                const body = c7.body;
                headers = undefined;
                if (null != c6) {
                  return tmp2(tmp, closure_3, body);
                } else {
                  let tmp3 = closure_1;
                  if (closure_1 == null) {
                    tmp3 = closure_2_2;
                  }
                  headers = { "Content-Type": "application/json" };
                  const tmp4 = c24;
                  if (!tmp4) {
                    const obj2 = closure_0(closure_2[6]);
                    headers[c6] = obj2.v4();
                    c24 = true;
                    v4Result = obj2.v4();
                  }
                  const HTTP = closure_0(closure_2[7]).HTTP;
                  const request = { url: tmp3, headers, body, retries: 3, rejectWithError: false };
                  const postResult = HTTP.post(request);
                  return postResult.then((headers) => {
                    if (obj[closure_2_6]) {
                      let tmp3;
                      if (headers != null) {
                        headers = headers.headers;
                        if (headers != null) {
                          tmp3 = headers[tmp];
                        }
                      }
                      if (tmp3 == null) {
                        tmp3 = null;
                      }
                      c25 = tmp3;
                    }
                    return headers;
                  });
                }
              };
              logger = 1;
              c8 = 1;
              return { value: "formatToPlainString", done: null };
            }
          } else {
            let scienceBatchesResult;
            if (1 === tmp4) {
              if (arg0 === 1) {
                c8 = 3;
                throw value;
              } else if (arg0 === 2) {
                c8 = 3;
                const obj5 = { value, done: true };
                return obj5;
              } else {
                closure_3 = analyticsToken;
                const _Date = Date;
                client_send_timestamp = Date.now();
                closure_5 = closure_0.map((properties) => {
                  let obj2;
                  obj = { properties: obj2 };
                  const merged = Object.assign(properties);
                  obj2 = { client_send_timestamp };
                  const merged1 = Object.assign(properties.properties);
                  return obj;
                });
                c6 = false;
                const obj9 = closure_0(closure_2[5]);
                scienceBatchesResult = obj9.scienceBatches(closure_5, closure_3, (resolve) => {
                  c6 = true;
                  resolve = resolve.resolve;
                  if (resolve != null) {
                    resolve();
                  }
                  logger.warn("Dropping analytics event that exceeds the request byte budget");
                });
                logger = scienceBatchesResult;
                const tmp51 = flag;
                if (!tmp51) {
                  closure_8 = 0;
                  scienceBatchesResult = closure_8;
                } else {
                  scienceBatchesResult = logger;
                  const warnResult = logger.warn("Dropping analytics group that cannot fit in one request");
                }
                c8 = 3;
                return { value: "JSON", done: null };
              }
            } else {
              if (2 === tmp4) {
                scienceBatchesResult = closure_5;
                c6 = 0;
                const status = closure_5;
                if (413 === status.status) {
                  logger.warn("Dropping analytics batch rejected as too large");
                  const events = logger[closure_8].events;
                  const item = events.forEach((resolve) => {
                    resolve = resolve.resolve;
                    let resolveResult;
                    if (resolve != null) {
                      resolveResult = resolve();
                    }
                    return resolveResult;
                  });
                } else {
                  const _Object = Object;
                  scienceBatchesResult = status;
                  const obj6 = { retryEvents: substr.flatMap((events) => events.events) };
                  substr = logger.slice(closure_8);
                  throw assign(status, obj6);
                }
              } else if (arg0 === 1) {
                c8 = 3;
                throw value;
              } else if (arg0 === 2) {
                c6 = 0;
                c8 = 3;
                obj = { value, done: true };
                return obj;
              } else {
                const events1 = logger[closure_8].events;
                const item1 = events1.forEach((resolve) => {
                  resolve = resolve.resolve;
                  let resolveResult;
                  if (resolve != null) {
                    resolveResult = resolve();
                  }
                  return resolveResult;
                });
                c6 = 0;
              }
              closure_8 = closure_8 + 1;
              scienceBatchesResult = closure_8;
            }
            c6 = 1;
            scienceBatchesResult = sendBatch(logger[closure_8]);
            logger = 3;
            c8 = 1;
            const obj7 = { value: scienceBatchesResult, done: false };
            return obj7;
          }
        } catch (tmp36) {
          closure_5 = tmp36;
          if (0 === c6) {
            c8 = 3;
            throw tmp36;
          } else {
            logger = 2;
          }
        }
      }
    });
    return obj(...arguments);
  };
  function flushQueuedEvents() {
    if (null != c6) {
      return false;
    } else if (null == logger) {
      return false;
    } else {
      if (0 !== closure_32.length) {
        if (canDrain()) {
          const substr = closure_32.slice();
          const _Date = Date;
          let closure_1 = Date.now();
          const mapped = substr.map((properties) => {
            let obj2;
            obj = { properties: obj2 };
            const merged = Object.assign(properties);
            obj2 = { client_send_timestamp };
            const merged1 = Object.assign(properties.properties);
            return obj;
          });
          const _Map = Map;
          const self = this;
          const self2 = this;
          map = new Map(mapped.map((item, index) => {
            const items = [item, substr[index]];
            return items;
          }));
          const _Set = Set;
          const self3 = this;
          const self4 = this;
          set = new Set();
          obj = scienceBatches;
          const scienceBatchesResult = obj.scienceBatches(mapped, analyticsToken, (arg0) => {
            logger.warn("Dropping analytics event that exceeds the request byte budget");
            const value = map.get(arg0);
            if (null != value) {
              set.add(value);
              const resolve = value.resolve;
              if (resolve != null) {
                resolve();
              }
            }
          });
          for (const item10039 of scienceBatchesResult) {
            let tmp14 = item10039;
            if (logger(dependencyMap, item10039.body)) {
              let events = tmp14.events;
              let item = events.forEach(tmp);
              continue;
            } else {
              closure_32 = closure_32.filter((item) => !set.has(item));
              obj2.return();
              let flag = false;
              return false;
            }
          }
          closure_32 = closure_32.filter((item) => !set.has(item));
          c33 = null;
          return true;
        }
      }
      return false;
    }
  }
  function sendTelemetryEvent() {
    let num;
    let num2;
    let obj2;
    obj = { type: hasOwnProperty.CLIENT_TELEMETRY, properties: obj2 };
    obj2 = { client_track_timestamp: Date.now(), rpc_success_count, rpc_failure_count, first_seen_event_sequence_number, last_seen_event_sequence_number: map1, telemetry_period_start_timestamp, telemetry_period_end_timestamp: Date.now(), event_queue_rejection_count, event_queue_batch_count, event_queue_batch_min_size: num, event_queue_batch_max_size, event_queue_batch_avg_size: num2, science_request_id, science_response, launch_signature: B() };
    num = 0;
    if (MAX_SAFE_INTEGER !== Number.MAX_SAFE_INTEGER) {
      num = MAX_SAFE_INTEGER;
    }
    num2 = 0;
    if (event_queue_batch_count > 0) {
      num2 = c22 / tmp;
    }
    event_queue_rejection_count = 0;
    rpc_success_count = 0;
    rpc_failure_count = 0;
    event_queue_batch_count = 0;
    MAX_SAFE_INTEGER = Number.MAX_SAFE_INTEGER;
    event_queue_batch_max_size = 0;
    c22 = 0;
    telemetry_period_start_timestamp = Date.now();
    first_seen_event_sequence_number = map1;
    const items = [obj];
    const promise = submitEventsImmediately(items, scheduleWhenIdle.CLIENT_TELEMETRY);
    return promise.catch((error) => {
      let str;
      trace = trace.trace;
      if (error != null) {
        str = error.status;
      }
      if (str == null) {
        str = "unknown";
      }
      trace("client telemetry flush failed (status " + str + ")");
    });
  }
  if (drainTimeoutOverride == null) {
    class B {
      constructor() {
        return null;
      }
    }
  }
  headers = drainTimeoutOverride;
  let tmp = c34;
  if (!tmp) {
    class B {
      constructor() {
        return null;
      }
    }
    const _document = document;
    tmp = typeof document === "undefined";
  }
  if (!tmp) {
    class B {
      constructor() {
        return null;
      }
    }
    c34 = true;
    let tmp2 = globalThis;
    const _document2 = document;
    let str = "visibilitychange";
    const listener = document.addEventListener("visibilitychange", () => {
      if ("hidden" === document.visibilityState) {
        flushQueuedEvents();
      }
    });
    const _window = window;
    const listener1 = window.addEventListener("pagehide", flushQueuedEvents);
  }
  headers.handleConnectionOpen = (arg0) => {
    let user;
    ({ analyticsToken, user } = arg0);
    if (null != user.id) {
      id = user.id;
    }
    if (null == obj) {
      const tmp = globalThis;
      let _Math = Math;
      let _Math2 = Math;
      function scheduleNextHeartbeat() {

      }
      obj = {
        type: "timeout",
        id: setTimeout(() => {
            const f147741 = () => {
              event_queue_rejection_count();
              if (typeof scheduleNextHeartbeat === "function") {
                const result = 0.1 * scheduleDrain;
                const _Math = Math;
                const _Math2 = Math;
                const _Math3 = Math;
                ({ type: "timeout", id: setTimeout(f147741, Math.max(scheduleDrain + (Math.floor(Math.random() * result * 2) - result), drainEventsQueue)) });
                const _setTimeout = setTimeout;
              } else {
                throw new TypeError("Trying to call a non-function");
              }
            };
            sendTelemetryEvent();
            if (typeof scheduleNextHeartbeat === "function") {
              let result = 0.1 * c9;
              let _Math = Math;
              let _Math2 = Math;
              let _Math3 = Math;
              obj = { type: "timeout", id: setTimeout(f147741, Math.max(c9 + (Math.floor(Math.random() * result * 2) - result), c10)) };
              let _setTimeout = setTimeout;
            } else {
              throw new TypeError("Trying to call a non-function");
            }
          }, Math.floor(Math.random() * (submitEventsImmediately - drainEventsQueue) + drainEventsQueue))
      };
      let _setTimeout = setTimeout;
    }
    const tmp4 = scheduleDrain({ shouldFlushOnNextTick: false });
    return false;
  };
  headers.handleConnectionClosed = () => {
    drainEventsQueue();
    if (null != obj) {
      const type = obj.type;
      if ("timeout" === type) {
        const _clearTimeout = clearTimeout;
        clearTimeout(obj.id);
      } else if ("interval" === type) {
        const _clearInterval = clearInterval;
        clearInterval(obj.id);
      } else {
        const type2 = obj.type;
      }
    }
    analyticsToken = null;
    userId = null;
    return false;
  };
  headers.handleFingerprint = () => {
    drainEventsQueue();
    return false;
  };
  headers.handleTrack = (arg0) => {
    let closure_0;
    let closure_2;
    let closure_3;
    let resolve;
    let type;
    ({ event: closure_0, properties: getSessionId, flush: closure_2, fingerprint: closure_3, resolve: scheduleWhenIdle } = arg0);
    const promise = getSessionId();
    promise.then((client_heartbeat_session_id) => {
      let extractIdResult;
      let obj2;
      obj = { type, fingerprint, properties: obj2, resolve: scheduleWhenIdle };
      obj2 = { client_track_timestamp: Date.now(), client_heartbeat_session_id: client_heartbeat_session_id.sessionId, event_sequence_number: map1 };
      const merged = Object.assign(getSessionId);
      if (null != userId) {
        extractIdResult = userId;
      } else {
        fingerprint = obj.fingerprint;
        if (fingerprint == null) {
          fingerprint = require();
        }
        extractIdResult = null;
        if (null != fingerprint) {
          const obj3 = FingerprintUtils;
          extractIdResult = obj3.extractId(fingerprint);
        }
      }
      if (null != extractIdResult) {
        obj.properties.client_uuid = idGenerator.generate(extractIdResult);
      }
      closure_32.push(obj);
      if (closure_32.length > 10000) {
        closure_14 = closure_14 + (closure_32.length - 10000);
        closure_32 = closure_32.slice(-10000);
      }
      scheduleDrain(closure_2 ? { shouldFlushOnNextTick: true } : { shouldFlushOnNextTick: false });
    });
    return false;
  };
  headers.handleSetAnalyticsToken = (analyticsToken) => {
    analyticsToken = analyticsToken.analyticsToken;
    let tmp = null == analyticsToken;
    userId = analyticsToken.userId;
    if (tmp) {
      tmp = null != analyticsToken;
    }
    if (tmp) {
      scheduleDrain({ shouldFlushOnNextTick: false });
    }
    return false;
  };
  const Store = getSessionId(504).Store;
  class AnalyticsTrackingStore extends Store {
    constructor() {
      const applyArgumentsResult = HermesBuiltin.applyArguments(this, new.target);
      applyArgumentsResult.submitEventsImmediately = submitEventsImmediately;
      applyArgumentsResult.requestDrain = function requestDrain() {
        drainEventsQueue();
        const tmp3 = canDrain[Symbol.iterator]();
        while (tmp3 !== undefined) {
          let _setTimeout = setTimeout;
          let timerId = setTimeout(() => {
            closure_1_10();
          }, tmp4);
          continue;
        }
      };
      return applyArgumentsResult;
    }
    initialize() {
      if (null != _asyncToGenerator) {
        const self = this;
        const waitFor = this.waitFor;
        const items = [];
        HermesBuiltin.arraySpread(items, _asyncToGenerator, 0);
        const self2 = this;
        HermesBuiltin.apply(waitFor, items, this);
      }
    }
  }
  const prototype = AnalyticsTrackingStore.prototype;
  AnalyticsTrackingStore.displayName = "AnalyticsTrackingStore";
  return new AnalyticsTrackingStore(dispatcher, actionHandler);
};
