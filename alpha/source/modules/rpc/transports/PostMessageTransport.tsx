// Module ID: 14742
// Function ID: 14743
// Name: PostMessageTransport
// Dependencies: [32, 5, 5249, 5579, 6083, 1071, 5580, 1088, 14743, 568, 1109, 1259, 5320, 7961, 5581, 572, 8004, 8015, 5586, 14744, 8016, 5587, 7957, 2128, 14746, 14747, 2]

// Module 14742 (PostMessageTransport)
import _mod568 from "module_568" /* 568 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import DurationsDefault from "Durations" /* 1088 */;
import FramesConstants from "FramesConstants" /* 5580 */;
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5581 */;
import RPCErrorDefault from "RPCError" /* 7961 */;
import FrameLaunchTimingManager from "FrameLaunchTimingManager" /* 8004 */;
import RPCOpcodesDefault from "RPCOpcodes" /* 14743 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import _asyncToGenerator_mod from "_asyncToGenerator" /* 5 */;
import EmbeddedActivitiesStore from "EmbeddedActivitiesStore" /* 5249 */;
import FramesStore from "FramesStore" /* 5579 */;
import Constants_mod from "Constants" /* 6083 */;
import Constants_mod2 from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c4, c6, closure_6, importDefault, json_str, message2, selfEmbeddedActivities, user;

let c10;
let c9;
let closure_12;
let map1;
let metroImportAll;
let metroImportDefault;
let unpackModuleId;
let _asyncToGenerator = _asyncToGenerator_mod;
let Constants = Constants_mod2;
({ MAX_POST_MESSAGE_STRING_LENGTH: metroImportDefault, RPC_EMBEDDED_APP_SCOPE: metroImportAll } = Constants);
Constants = Constants_mod2;
({ AnalyticEvents: c9, ComponentActions: c10, RPCCloseCodes: unpackModuleId, RPCErrors: closure_12, RPCCommands: map1 } = Constants);
const asLaunched = FramesConstants.asLaunched;
let closure_15 = 10 * DurationsDefault.Millis.SECOND;
let map = new Map();
map1 = new Map();
const map2 = new Map();
function postClose(source, arg1, postMessageToRPCClient) {
  const items = [RPCOpcodesDefault.CLOSE, arg1];
  postMessageToRPCClient(items, source.origin);
}
const EventEmitter = _mod568.EventEmitter;
class PostMessageTransport extends EventEmitter {
  constructor(validateSocketClient, logger, createPostMessageProxySocket, onFrameHandled) {
    let tmp;
    let tmp2;
    const tmp4 = new PostMessageTransport(tmp3, tmp2, tmp);
    tmp4.pendingTicketRefreshes = new Set();
    new Set();
    map = new Map();
    tmp4.pendingHandshakes = map;
    tmp4.disconnectSocket = function disconnectSocket(value, message, arg2) {
      let flag = arg2;
      if (arg2 === undefined) {
        flag = false;
      }
      let tmp2;
      const emit = closure_0.emit;
      if (!flag) {
        tmp2 = message;
      }
      emit("disconnect", value, tmp2);
      if (!flag) {
        let str = message.message;
        const close = value.close;
        const code = message.code;
        if (str == null) {
          str = "Unknown";
        }
        close(code, str);
      }
      map.delete(value.source.iframeId);
    };
    tmp4.handleIFrameMount = function handleIFrameMount(arg0) {
      let data;
      let id;
      ({ id, data } = arg0);
      const result = map1.set(id, data);
      let obj = { contextSource: data.contextSource };
      const result1 = map2.set(id, obj);
      closure_0.handshakeFailureTimeoutId = setTimeout(() => {
        let timeout_ms;
        selfEmbeddedActivities = selfEmbeddedActivities.getSelfEmbeddedActivities();
        const fromResult = from(selfEmbeddedActivities.entries());
        const item = fromResult.forEach((item) => {
          let obj2;
          let obj3;
          let tmp;
          let tmp2;
          [tmp, tmp2] = item;
          const obj = { application_id: tmp, channel_id: obj2.getEmbeddedActivityLocationChannelId(tmp2.location), guild_id: obj3.getEmbeddedActivityLocationGuildId(tmp2.location), timeout_ms };
          const track = closure_1_1(closure_1_2[11]).track;
          const ACTIVITY_HANDSHAKE_TIMED_OUT = constants.ACTIVITY_HANDSHAKE_TIMED_OUT;
          closure_1_1(closure_1_2[11]);
          obj2 = closure_1_0(closure_1_2[12]);
          obj3 = closure_1_0(closure_1_2[12]);
          track(ACTIVITY_HANDSHAKE_TIMED_OUT, obj);
        });
      }, closure_15);
    };
    tmp4.handleIFrameUnmount = function handleIFrameUnmount(id) {
      id = id.id;
      map1.delete(id);
      map2.delete(id);
      const pendingHandshakes = closure_0.pendingHandshakes;
      pendingHandshakes.delete(id);
      const value = map.get(id);
      const obj = closure_0;
      if (null != value) {
        const obj2 = { code: unpackModuleId.CLOSE_NORMAL, message: "iFrame gone" };
        obj.disconnectSocket(value, obj2, true);
      }
    };
    tmp4.handleMessage = function handleMessage(type, iframeId, fn) {
      const value = map.get(iframeId.iframeId);
      const isArray = Array.isArray(type) && type[0] === RPCOpcodesDefault.HANDSHAKE;
      try {
        const routeEventResult = closure_0.routeEvent(value, iframeId, type, fn);
        if (routeEventResult instanceof Promise) {
          closure_0.awaitRouteEvent(tmp12, iframeId, fn, isArray);
        }
      } catch (tmp20) {
        closure_0.handleRouteError(tmp20, iframeId, fn, false);
      }
    };
    tmp4.rejectOversizedMessage = function rejectOversizedMessage(iframeId, postMessageToWebView) {
      const logger = closure_0.logger;
      logger.warn("Closing iframe " + iframeId.iframeId + ": message over " + metroImportDefault + " characters");
      const obj2 = { code: unpackModuleId.CLOSE_UNSUPPORTED, message: "Payload too large" };
      map1.delete(iframeId.iframeId);
      const pendingHandshakes = closure_0.pendingHandshakes;
      pendingHandshakes.delete(iframeId.iframeId);
      const value = map.get(iframeId.iframeId);
      const obj = closure_0;
      if (null != value) {
        obj.disconnectSocket(value, obj2);
      } else if (typeof postClose === "function") {
        const items = [RPCOpcodesDefault.CLOSE, obj2];
        postMessageToWebView(items, iframeId.origin);
      } else {
        throw new TypeError("Trying to call a non-function");
      }
    };
    tmp4.handleFrame = function handleFrame(origin, source, arr) {
      if (origin.origin !== source.source.origin) {
        const self3 = this;
        const self4 = this;
        const obj2 = { closeCode: unpackModuleId.INVALID_ORIGIN };
        const tmp19 = new RPCErrorDefault(obj2, "Origin has changed");
        throw tmp19;
      } else {
        try {
          let parsed = arr;
          if (typeof arr === "string") {
            const _JSON = JSON;
            parsed = JSON.parse(arr);
          }
          const onFrameHandled = closure_0.onFrameHandled;
          if (onFrameHandled != null) {
            onFrameHandled(parsed, closure_0.logger, source);
          }
          closure_0.emit("request", source, parsed);
        } catch (err) {
          const self = this;
          const self2 = this;
          const obj3 = { closeCode: unpackModuleId.CLOSE_UNSUPPORTED };
          const tmp13 = new RPCErrorDefault(obj3, "Payload not recognized encoding");
          throw tmp13;
        }
      }
    };
    _asyncToGenerator(async (source, arg1, send) => {
      let closure_5;
      closure_1 = arg1;
      let c8 = 0;
      let c9 = 0;
      let c7 = 0;
      return (async function(arg0, value, arg2) {
        let equalResult;
        let maxResult;
        let stringResult1;
        let stringResult2;
        let stringResult3;
        if (user === 2) {
          user = 3;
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
            let tmp;
            let frame_id;
            let closure_7;
            let obj12;
            let closure_11;
            let closure_12;
            user = 2;
            if (0 === c8) {
              if (arg0 === 1) {
                user = 3;
                throw value;
              } else if (arg0 === 2) {
                user = 3;
                return { value, done: true };
              } else {
                json_str = undefined;
                id = undefined;
                tmp = undefined;
                frame_id = undefined;
                closure_7 = undefined;
                context = undefined;
                user = undefined;
                obj12 = undefined;
                closure_11 = undefined;
                closure_12 = undefined;
                if (null != closure_1.handshakeFailureTimeoutId) {
                  const _clearTimeout = clearTimeout;
                  clearTimeout(closure_1.handshakeFailureTimeoutId);
                }
                value = closure_1_17.get(tmp247.iframeId);
                json_str = value;
                if (null == value) {
                  const logger5 = closure_1.logger;
                  const _HermesInternal9 = HermesInternal;
                  logger5.error("Unrecognized iframe ID: " + source.iframeId);
                  id = closure_1(send[13]);
                  const _HermesInternal10 = HermesInternal;
                  const self7 = this;
                  const self8 = this;
                  const obj5 = { closeCode: constants.CLOSE_UNSUPPORTED };
                  const id1 = new id(obj5, "Unrecognized iframe ID " + tmp247.iframeId);
                  throw id1;
                } else {
                  id = source(send[23])(send[22], send.paths);
                  c8 = 1;
                  user = 1;
                  return { value: id, done: false };
                }
              }
            } else {
              if (1 === c8) {
                if (arg0 === 1) {
                  user = 3;
                  throw value;
                } else if (arg0 === 2) {
                  user = 3;
                  return { value, done: true };
                } else {
                  id = closure_1_17;
                  if (closure_1_17.get(source.iframeId) === json_str) {
                    const assert = id.assert;
                    const obj17 = closure_1(send[24])(id);
                    const obj8 = { v: maxResult.required(), encoding: equalResult.optional(), client_id: stringResult1.required(), frame_id: stringResult2.required(), sdk_version: stringResult3.optional() };
                    const keys = obj17.required().keys;
                    obj17.required();
                    const numberResult = id.number();
                    const minResult = numberResult.min(1);
                    maxResult = minResult.max(1);
                    const stringResult = id.string();
                    equalResult = stringResult.equal("json");
                    stringResult1 = id.string();
                    stringResult2 = id.string();
                    stringResult3 = id.string();
                    assert(closure_1, keys(obj8));
                    c7 = 0;
                    tmp = closure_1;
                    frame_id = tmp.frame_id;
                    if (frame_id !== source.iframeId) {
                      const logger4 = closure_133_1.logger;
                      const _HermesInternal7 = HermesInternal;
                      logger4.error("Unrecognized iframe ID: reported " + frame_id + ", expected " + source.iframeId);
                      id = closure_1(send[13]);
                      const _HermesInternal8 = HermesInternal;
                      const self5 = this;
                      const self6 = this;
                      const obj9 = { closeCode: constants.CLOSE_UNSUPPORTED };
                      const id2 = new id(obj9, "Unrecognized iframe ID " + frame_id);
                      throw id2;
                    } else {
                      id = closure_133_1.pendingHandshakes;
                      closure_7 = id.get(source.iframeId);
                      if (null != closure_7) {
                        if (closure_7.origin === source.origin) {
                          if (closure_7.clientId === tmp.client_id) {
                            closure_7.send = send;
                          }
                        }
                      }
                      context = closure_1(send[19])(json_str.contextSource);
                      if (null == context) {
                        const logger3 = closure_133_1.logger;
                        const _HermesInternal5 = HermesInternal;
                        logger3.error("Could not resolve embedded context for iframe ID " + source.iframeId);
                        id = closure_1(send[13]);
                        const _HermesInternal6 = HermesInternal;
                        const self3 = this;
                        const self4 = this;
                        const obj10 = { closeCode: constants.CLOSE_UNSUPPORTED };
                        const id3 = new id(obj10, "Failed to build embedded context for iframe ID " + frame_id);
                        throw id3;
                      } else {
                        if (null != tmp.sdk_version) {
                          id = closure_1(send[11]);
                          const obj11 = { application_id: tmp.client_id, sdk_version: tmp.sdk_version };
                          id.track(user.ACTIVITY_HANDSHAKE, obj11);
                        }
                        obj12 = { origin: source.origin, clientId: tmp.client_id, send };
                        const pendingHandshakes4 = closure_133_1.pendingHandshakes;
                        const result = pendingHandshakes4.set(source.iframeId, obj12);
                        c7 = 2;
                        id = closure_133_1;
                        const _Number = Number;
                        const createPostMessageProxySocket = closure_133_1.createPostMessageProxySocket;
                        const encoding = tmp.encoding;
                        const obj13 = {
                          source,
                          context,
                          postMessageToRPCClient(items, origin) {
                                            return closure_1_10.send(items, origin);
                                          },
                          version: Number(tmp.v),
                          logger: closure_133_1.logger,
                          postClose,
                          encoding: json_str
                        };
                        json_str = encoding;
                        if (encoding == null) {
                          json_str = "json";
                        }
                        user = createPostMessageProxySocket(obj13);
                        const logger2 = closure_133_1.logger;
                        const _HermesInternal4 = HermesInternal;
                        logger2.info("Socket Opened: " + user.id);
                        c7 = 3;
                        id = closure_133_1.validateSocketClient;
                        c8 = 5;
                        user = 1;
                        const obj14 = { value: id(user, source.origin, tmp.client_id), done: false };
                        return obj14;
                      }
                    }
                  }
                }
              } else if (2 === c8) {
                c7 = 0;
                message = closure_6;
                id = closure_1(send[13]);
                const self = this;
                const self2 = this;
                const obj15 = { closeCode: constants.CLOSE_UNSUPPORTED };
                const id4 = new id(obj15, message.message);
                throw id4;
              } else if (3 === c8) {
                c7 = 0;
                let closure_14 = closure_6;
                id = closure_133_1.pendingHandshakes;
                if (id.get(source.iframeId) === obj12) {
                  const pendingHandshakes3 = closure_133_1.pendingHandshakes;
                  pendingHandshakes3.delete(source.iframeId);
                }
                id = closure_133_1.logger;
                const _HermesInternal3 = HermesInternal;
                id.error("Error opening window socket " + closure_14);
                throw closure_14;
              } else if (4 === c8) {
                c7 = 0;
                message2 = closure_6;
                id = closure_133_1.pendingHandshakes;
                closure_12 = id.get(source.iframeId) === obj12;
                const tmp56 = closure_12;
                if (tmp56) {
                  const pendingHandshakes2 = closure_133_1.pendingHandshakes;
                  pendingHandshakes2.delete(source.iframeId);
                }
                const tmp63 = closure_12;
                if (tmp63) {
                  id = closure_1_17;
                  if (closure_1_17.get(source.iframeId) === json_str) {
                    id = closure_133_1.logger;
                    const _HermesInternal2 = HermesInternal;
                    id.info("Socket Closed: " + user.id + ", " + message2.message);
                    throw message2;
                  }
                }
                user = 3;
                return { value: "JSON", done: null };
              } else if (arg0 === 1) {
                user = 3;
                throw value;
              } else if (arg0 === 2) {
                c7 = 0;
                user = 3;
                return { value, done: true };
              } else {
                id = closure_1_17;
                if (closure_1_17.get(source.iframeId) === json_str) {
                  id = closure_133_1.pendingHandshakes;
                  if (id.get(source.iframeId) === obj12) {
                    id = closure_1_16;
                    closure_11 = closure_1_16.get(source.iframeId);
                    if (null != closure_11) {
                      id = closure_133_1;
                      const obj = { code: constants.CLOSE_NORMAL, message: "Reconnected" };
                      closure_133_1.disconnectSocket(closure_11, obj, true);
                    }
                    id = source.iframeId;
                    const result1 = closure_1_16.set(id, user);
                    if (context.surface.type !== source(send[14]).EmbeddedSurfaceType.DEMO) {
                      const scopes = user.authorization.scopes;
                      scopes.add(c8);
                      closure_1(send[25])(user);
                    }
                    closure_133_1.emit("connect", user);
                    const pendingHandshakes = closure_133_1.pendingHandshakes;
                    id = pendingHandshakes.delete;
                    id(source.iframeId);
                    const obj2 = source(send[16]);
                    const frameLaunchTimingForIframe = obj2.getFrameLaunchTimingForIframe(source.iframeId);
                    if (frameLaunchTimingForIframe != null) {
                      const event = frameLaunchTimingForIframe.event;
                      const obj18 = { step: source(send[17]).LaunchStep.SDK_READY };
                      event(obj18);
                    }
                    const logger = closure_133_1.logger;
                    id = user.id;
                    const _HermesInternal = HermesInternal;
                    logger.info("Socket Validated: " + id);
                    c7 = 0;
                  }
                }
                c7 = 0;
                user = 3;
                return { value: "JSON", done: null };
              }
              user = 3;
              return { value: "JSON", done: null };
            }
          } catch (tmp197) {
            closure_6 = tmp197;
            if (0 === c7) {
              user = 3;
              throw tmp197;
            } else if (1 === c7) {
              c8 = 2;
            } else if (2 === c7) {
              c8 = 3;
            } else {
              c8 = 4;
            }
          }
        }
      })();
    });
    tmp4.handleHandshake = function() {
      return closure_0(...arguments);
    };
    let closure_1 = tmp4;
    _require = _asyncToGenerator(async function(arg0, value) {
      let stringResult;
      let validResult;
      closure_0 = arg0;
      closure_1 = value;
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
          return { value: "JSON", done: null };
        }
      } else {
        let c5;
        try {
          let message;
          let closure_2;
          c7 = 2;
          if (0 === c6) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              message = tmp;
              closure_2 = undefined;
              c6 = 1;
              c7 = 1;
              const obj4 = { value: closure_0(closure_2[23])(closure_2[22], closure_2.paths), done: false };
              return obj4;
            }
          } else if (1 === c6) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              const obj5 = { value, done: true };
              return obj5;
            } else {
              closure_2 = value.default;
              const assert = closure_2.assert;
              const obj6 = closure_1(closure_2[24])(closure_2);
              const obj7 = { code: validResult.required(), message: stringResult.optional() };
              const keys = obj6.required().keys;
              const requiredResult = obj6.required();
              const _Object = Object;
              const numberResult = closure_2.number();
              validResult = numberResult.valid(Object.values(constants));
              stringResult = closure_2.string();
              assert(closure_1, keys(obj7));
              c5 = 0;
              if (closure_1_16.get(closure_0.source.iframeId) === closure_0) {
                closure_131_1.disconnectSocket(closure_0, closure_1);
              }
              c7 = 3;
              return { value: "JSON", done: null };
            }
          } else {
            c5 = 0;
            message = closure_4;
            const obj = { closeCode: constants.CLOSE_UNSUPPORTED };
            const self = this;
            const self2 = this;
            const tmp14 = new closure_1(closure_2[13])(obj, message.message);
            throw tmp14;
          }
        } catch (tmp28) {
          closure_4 = tmp28;
          if (0 === c5) {
            c7 = 3;
            throw tmp28;
          } else {
            c6 = 2;
          }
        }
      }
    });
    tmp4.handleClose = function() {
      return closure_0(...arguments);
    };
    const ComponentDispatch = require("ComponentDispatchUtils").ComponentDispatch;
    const subscription = ComponentDispatch.subscribe(constants.IFRAME_MOUNT, tmp4.handleIFrameMount);
    const ComponentDispatch2 = require("ComponentDispatchUtils").ComponentDispatch;
    const subscription1 = ComponentDispatch2.subscribe(constants.IFRAME_UNMOUNT, tmp4.handleIFrameUnmount);
    tmp4.validateSocketClient = validateSocketClient;
    tmp4.logger = logger;
    tmp4.createPostMessageProxySocket = createPostMessageProxySocket;
    tmp4.onFrameHandled = onFrameHandled;
    return tmp4;
  }
  handleRouteError(errorCode, iframeId, fn, arg3, arg4) {
    let str;
    let flag = arg4;
    if (arg4 === undefined) {
      flag = false;
    }
    if (errorCode instanceof RPCErrorDefault) {
      if (errorCode.errorCode === constants3.INVALID_PAYLOAD) {
        const tmp11 = arg3;
        if (!tmp11) {
          throw errorCode;
        }
      }
    }
    let CLOSE_ABNORMAL = errorCode.code;
    if (CLOSE_ABNORMAL == null) {
      CLOSE_ABNORMAL = unpackModuleId.CLOSE_ABNORMAL;
    }
    const obj = { code: CLOSE_ABNORMAL, message: str };
    str = errorCode.message;
    if (str == null) {
      str = "Unknown";
    }
    const value = map.get(iframeId.iframeId);
    if (null != value) {
      const self = this;
      this.disconnectSocket(value, obj, true);
      if (flag) {
        if (typeof postClose === "function") {
          const items = [RPCOpcodesDefault.CLOSE, obj];
          fn(items, iframeId.origin);
        } else {
          throw new TypeError("Trying to call a non-function");
        }
      }
    } else if (typeof postClose === "function") {
      const items1 = [RPCOpcodesDefault.CLOSE, obj];
      fn(items1, iframeId.origin);
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  }
  awaitRouteEvent(arg0, iframeId, fn, isArray) {
    let closure_0 = arg0;
    let closure_1 = iframeId;
    let closure_2 = fn;
    let closure_3 = isArray;
    const self = this;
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
          return { value: "JSON", done: null };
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
              closure_1 = tmp;
              value = tmp4;
              c3 = 1;
              c4 = 2;
              c5 = 1;
              const obj4 = { value, done: false };
              return obj4;
            }
          } else {
            if (1 === c4) {
              c3 = 0;
              value = closure_2;
              closure_129_4.handleRouteError(value, closure_129_1, closure_129_2, true, closure_129_3);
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
            }
            c5 = 3;
            return { value: "JSON", done: null };
          }
        } catch (tmp16) {
          closure_2 = tmp16;
          if (0 === c3) {
            c5 = 3;
            throw tmp16;
          } else {
            c4 = 1;
          }
        }
      }
    })();
  }
  routeEvent(value, iframeId, type, postMessageToWebView) {
    let arr;
    let str3;
    let timestamp;
    let tmp15;
    if (typeof type === "object") {
      if (null != type) {
        if ("type" in type) {
          const frameByIframeId = FramesStore.getFrameByIframeId(iframeId.iframeId);
          type = undefined;
          if (frameByIframeId != null) {
            type = frameByIframeId.surface.type;
          }
          if (type === EmbeddedSurfaceType.EmbeddedSurfaceType.DEMO) {
            let num = 0;
            if ("retryAfterMs" in type) {
              num = 0;
              if (typeof type.retryAfterMs === "number") {
                num = type.retryAfterMs;
              }
            }
            const obj = { type: "FRAME_PAGE_LOADED", frameId: frameByIframeId.id, iframeId: iframeId.iframeId, demoStatus: str3 };
            str3 = "ready";
            const dispatch = DispatcherDefault.dispatch;
            DispatcherDefault;
            if ("conjure_demo_ready" !== type.type) {
              const _Date = Date;
              const _Math = Math;
              const obj2 = { retryAt: timestamp + Math.min(num, 180000) };
              timestamp = Date.now();
              str3 = obj2;
            }
            dispatch(obj);
          }
        }
      }
    }
    const self = this;
    if (Array.isArray(type)) {
      [tmp15, arr] = type;
      _slicedToArray(type, 2);
      if (typeof arr === "string") {
        if (arr.length > metroImportDefault) {
          return self.rejectOversizedMessage(iframeId, postMessageToWebView);
        }
      }
      if (RPCOpcodesDefault.HANDSHAKE === tmp15) {
        let sdk_version;
        if (arr != null) {
          sdk_version = arr.sdk_version;
        }
        if (sdk_version == null) {
          sdk_version = null;
        }
        const obj6 = FrameLaunchTimingManager;
        const frameLaunchTimingForIframe = obj6.getFrameLaunchTimingForIframe(iframeId.iframeId);
        const tmp41 = require;
        if (frameLaunchTimingForIframe != null) {
          const event = frameLaunchTimingForIframe.event;
          const obj3 = { step: tmp41(8015).LaunchStep.HANDSHAKE, sdkVersion: sdk_version };
          event(obj3);
        }
        return self.handleHandshake(iframeId, arr, postMessageToWebView);
      } else if (RPCOpcodesDefault.FRAME === tmp15) {
        let type1;
        if (value != null) {
          type1 = value.context.surface.type;
        }
        if (type1 !== EmbeddedSurfaceType.EmbeddedSurfaceType.DEMO) {
          if (!self.handleFrameTicketRefresh(value, iframeId, arr, postMessageToWebView)) {
            if (null == value) {
              const self6 = this;
              const self7 = this;
              const obj4 = { closeCode: unpackModuleId.CLOSE_UNSUPPORTED };
              const tmp37 = new RPCErrorDefault(obj4, "Not connected");
              throw tmp37;
            } else {
              return self.handleFrame(iframeId, value, arr);
            }
          }
        }
      } else if (RPCOpcodesDefault.CLOSE === tmp15) {
        if (null == value) {
          const self4 = this;
          const self5 = this;
          const obj5 = { closeCode: unpackModuleId.CLOSE_UNSUPPORTED };
          const tmp25 = new RPCErrorDefault(obj5, "Not connected");
          throw tmp25;
        } else {
          return self.handleClose(value, arr);
        }
      } else {
        const self2 = this;
        const self3 = this;
        const obj7 = { closeCode: unpackModuleId.CLOSE_UNSUPPORTED };
        const tmp20 = new RPCErrorDefault(obj7, "Invalid opcode");
        throw tmp20;
      }
    } else {
      const logger = self.logger;
      logger.warn("Protocol error: event data should be an Array!");
    }
  }
  handleFrameTicketRefresh(context, iframeId, arr, postMessageToWebView) {
    let closure_4;
    let closure_7;
    let closure_8;
    let closure_9;
    let nonce;
    function refresh() {
      return closure_0(...arguments);
    }
    _require = iframeId;
    importDefault = postMessageToWebView;
    function stillMounted() {
      const tmp = asLaunched(FramesStore.getFrame(closure_7));
      const tmp2 = map2.get(iframeId.iframeId) === value2 && null != tmp && tmp.applicationId === closure_8 && tmp.launchRequestId === closure_9 && tmp.data.connectedSince === connectedSince;
      return tmp2;
    }
    const self = this;
    if (typeof arr === "object") {
      if (null != arr) {
        if ("cmd" in arr) {
          let tmp = constants4;
          if (arr.cmd === constants4.REQUEST_PROXY_TICKET_REFRESH) {
            let source;
            if (context != null) {
              source = context.context.source;
            }
            if (source == null) {
              const tmp3 = map2;
              const value = map2.get(iframeId.iframeId);
              let contextSource;
              if (value != null) {
                contextSource = value.contextSource;
              }
              source = contextSource;
            }
            let type;
            if (source != null) {
              type = source.type;
            }
            const tmp7 = _require;
            if (type !== require("EmbeddedAppTypes").EmbeddedContextSourceType.FRAME) {
              return false;
            } else {
              if ("nonce" in arr) {
                if (typeof arr.nonce === "string") {
                  if (arr.nonce.length <= 128) {
                    if (0 !== arr.nonce.length) {
                      const tmp16 = asLaunched(nonce.getFrame(source.frameId));
                      let closure_3 = tmp16;
                      const tmp18 = require("buildEmbeddedContext")(source);
                      _asyncToGenerator = tmp18;
                      const value2 = map2.get(iframeId.iframeId);
                      if (null != tmp16) {
                        if (null != tmp18) {
                          if (null != value2) {
                            if (tmp16.surface.type !== tmp7(self[14]).EmbeddedSurfaceType.DEMO) {
                              let pendingTicketRefreshes2 = self.pendingTicketRefreshes;
                              if (!pendingTicketRefreshes2.has(iframeId.iframeId)) {
                                nonce = arr.nonce;
                                ({ id: closure_7, applicationId: closure_8, launchRequestId: closure_9 } = tmp16);
                                const connectedSince = tmp16.data.connectedSince;
                                let pendingTicketRefreshes = self.pendingTicketRefreshes;
                                pendingTicketRefreshes.add(iframeId.iframeId);
                                _require = _asyncToGenerator(async (arg0, value) => {
                                  let closure_2;
                                  let obj12;
                                  let obj4;
                                  let obj8;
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
                                      return { value: "JSON", done: null };
                                    }
                                  } else {
                                    let c3;
                                    try {
                                      let postMessageToRPCClient;
                                      let ticket;
                                      c5 = 2;
                                      if (0 === context) {
                                        if (arg0 === 1) {
                                          c5 = 3;
                                          throw value;
                                        } else if (arg0 === 2) {
                                          c5 = 3;
                                          const obj3 = { value, done: true };
                                          return obj3;
                                        } else {
                                          postMessageToRPCClient = tmp;
                                          ticket = undefined;
                                          c3 = 2;
                                          const obj5 = { source: ticket, context, postMessageToRPCClient, version: 1, encoding: "json", logger: tmp56.logger, postClose };
                                          context = 3;
                                          c5 = 1;
                                          const obj6 = { value: tmp56.validateSocketClient(tmp56.createPostMessageProxySocket(obj5), ticket.origin, c3.applicationId), done: false };
                                          return obj6;
                                        }
                                      } else if (1 === context) {
                                        c3 = 0;
                                        const pendingTicketRefreshes5 = tmp56.pendingTicketRefreshes;
                                        pendingTicketRefreshes5.delete(ticket.iframeId);
                                        throw tmp56;
                                      } else {
                                        if (2 === context) {
                                          c3 = 1;
                                          if (stillMounted()) {
                                            const items = [postMessageToWebView(self[8]).FRAME, ];
                                            const obj7 = { cmd: constants2.REQUEST_PROXY_TICKET_REFRESH, nonce, evt: "ERROR", data: obj8 };
                                            obj8 = { code: constants.UNKNOWN_ERROR, message: "Could not renew the app session" };
                                            items[1] = obj7;
                                            postMessageToRPCClient(items, ticket.origin);
                                          }
                                        } else if (3 === context) {
                                          if (arg0 === 1) {
                                            c5 = 3;
                                            throw value;
                                          } else if (arg0 === 2) {
                                            c3 = 0;
                                            const pendingTicketRefreshes3 = tmp56.pendingTicketRefreshes;
                                            pendingTicketRefreshes3.delete(ticket.iframeId);
                                            c5 = 3;
                                            const obj9 = { value, done: true };
                                            return obj9;
                                          } else if (stillMounted()) {
                                            const createProxyTicket = ticket(self[20]).createProxyTicket;
                                            const applicationId = c3.applicationId;
                                            const tmp26 = ticket(self[20]);
                                            context = 4;
                                            c5 = 1;
                                            const obj10 = { value: createProxyTicket(applicationId, obj4.getProxyTicketChannelId(context.surface), context.surface.type), done: false };
                                            obj4 = ticket(self[21]);
                                            return obj10;
                                          } else {
                                            c3 = 0;
                                            const pendingTicketRefreshes2 = tmp56.pendingTicketRefreshes;
                                            pendingTicketRefreshes2.delete(ticket.iframeId);
                                            c5 = 3;
                                            return { value: "JSON", done: null };
                                          }
                                        } else if (arg0 === 1) {
                                          c5 = 3;
                                          throw value;
                                        } else if (arg0 === 2) {
                                          c3 = 0;
                                          const pendingTicketRefreshes = tmp56.pendingTicketRefreshes;
                                          pendingTicketRefreshes.delete(ticket.iframeId);
                                          c5 = 3;
                                          const obj11 = { value, done: true };
                                          return obj11;
                                        } else {
                                          ticket = value;
                                          if (stillMounted()) {
                                            const items1 = [postMessageToWebView(self[8]).FRAME, ];
                                            const obj = { cmd: constants2.REQUEST_PROXY_TICKET_REFRESH, nonce, evt: null, data: obj12 };
                                            obj12 = { ticket };
                                            items1[1] = obj;
                                            postMessageToRPCClient(items1, ticket.origin);
                                          }
                                          c3 = 1;
                                        }
                                        c3 = 0;
                                        const pendingTicketRefreshes4 = tmp56.pendingTicketRefreshes;
                                        pendingTicketRefreshes4.delete(ticket.iframeId);
                                        c5 = 3;
                                        return { value: "JSON", done: null };
                                      }
                                    } catch (tmp56) {
                                      if (0 === c3) {
                                        c5 = 3;
                                        throw tmp56;
                                      } else if (1 === tmp58) {
                                        context = 1;
                                      } else {
                                        context = 2;
                                      }
                                    }
                                  }
                                });
                                refresh();
                                return true;
                              }
                            }
                            return true;
                          }
                        }
                      }
                      return true;
                    }
                  }
                }
              }
              return true;
            }
          }
        }
      }
    }
    return false;
  }
}
const prototype = PostMessageTransport.prototype;
let result = size.fileFinishedImporting("modules/rpc/transports/PostMessageTransport.tsx");

export default PostMessageTransport;
