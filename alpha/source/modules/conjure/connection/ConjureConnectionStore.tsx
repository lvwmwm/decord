// Module ID: 8052
// Function ID: 8053
// Name: ConjureConnectionStore
// Dependencies: [32, 5, 1392, 7981, 8053, 5552, 8056, 8057, 8058, 8060, 8061, 8062, 8063, 8008, 8064, 8005, 8065, 8066, 8067, 8068, 8069, 572, 11154, 15717, 15718, 15719, 11081, 11077, 11176, 11333, 11152, 15722, 11054, 11097, 11318, 11023, 11194, 15723, 15724, 15725, 15726, 11067, 15727, 11153, 8002, 11347, 559, 15728, 8001, 15729, 11364, 11024, 8035, 504, 2]
// Exports: closeConnection, interruptTurn, isOptimisticMessageId, loadOlderHistory, openConjureBuilder, optimisticMessageId, resetHistoryPaging, sendUserMessage, showUserMessage, stageModelSettings, subscribeDebugBacklog, withdrawUserMessage

// Module 8052 (ConjureConnectionStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import ConjureChatStore2 from "ConjureChatStore" /* 7981 */;
import conjureProjectSockets from "conjureProjectSockets" /* 8001 */;
import conjureMediaTickets from "conjureMediaTickets" /* 8035 */;
import ConjurePlatformUtilsDefault from "ConjurePlatformUtils" /* 8069 */;
import conjureRemixConnection from "conjureRemixConnection" /* 11023 */;
import createNonce from "createNonce" /* 11024 */;
import conjurePublishConnection from "conjurePublishConnection" /* 11054 */;
import conjureLiveReloadConnection from "conjureLiveReloadConnection" /* 11077 */;
import ConjureHostApproval from "ConjureHostApproval" /* 11081 */;
import conjurePublishEvalConnection from "conjurePublishEvalConnection" /* 11097 */;
import conjurePreviewConnection from "conjurePreviewConnection" /* 11152 */;
import conjurePreviewClaims from "conjurePreviewClaims" /* 11153 */;
import conjureChatConnection from "conjureChatConnection" /* 11154 */;
import conjureManagedCopyConnection from "conjureManagedCopyConnection" /* 11176 */;
import conjureSettingsConnection from "conjureSettingsConnection" /* 11194 */;
import conjurePublishScheduleRequests from "conjurePublishScheduleRequests" /* 11318 */;
import conjureModelSettingsConnection from "conjureModelSettingsConnection" /* 11333 */;
import conjureLinkEmbeds from "conjureLinkEmbeds" /* 11364 */;
import conjureActiveUsersConnection from "conjureActiveUsersConnection" /* 15717 */;
import conjureBrowserSessionsConnection from "conjureBrowserSessionsConnection" /* 15718 */;
import conjureDebugConnection from "conjureDebugConnection" /* 15719 */;
import conjurePreviewPresenceConnection from "conjurePreviewPresenceConnection" /* 15722 */;
import conjureAppBuildRequestConnection from "conjureAppBuildRequestConnection" /* 15723 */;
import conjureProjectConnection from "conjureProjectConnection" /* 15724 */;
import conjureUsageConnection from "conjureUsageConnection" /* 15725 */;
import conjurePreviewBotConnection from "conjurePreviewBotConnection" /* 15726 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import UserStore from "UserStore" /* 1392 */;
import ConjureDebugStore from "ConjureDebugStore" /* 8053 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import ConjureBrowserSessionsStore from "ConjureBrowserSessionsStore" /* 8056 */;
import ConjureActiveUsersStore from "ConjureActiveUsersStore" /* 8057 */;
import ConjureDebugLogStore from "ConjureDebugLogStore" /* 8058 */;
import ConjureLiveReloadStore from "ConjureLiveReloadStore" /* 8060 */;
import ConjureManagedCopyStore from "ConjureManagedCopyStore" /* 8061 */;
import ConjureModelSettingsStore from "ConjureModelSettingsStore" /* 8062 */;
import ConjureOverlayBackgroundStore from "ConjureOverlayBackgroundStore" /* 8063 */;
import ConjurePreviewSurfaceOrderStore from "ConjurePreviewSurfaceOrderStore" /* 8008 */;
import ConjureLastPublishStatusStore from "ConjureLastPublishStatusStore" /* 8064 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 8005 */;
import ConjureRemixStore from "ConjureRemixStore" /* 8065 */;
import ConjureSettingsStore from "ConjureSettingsStore" /* 8066 */;
import ConjureSpendLimitStore from "ConjureSpendLimitStore" /* 8067 */;
import ConjureVoiceChannelPinStore from "ConjureVoiceChannelPinStore" /* 8068 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
const ConjureChatStore = ConjureChatStore2;
let _require, c2, closure_4, closure_5, mintWorkerTicketResult, url;

function setConnState(projectId, open) {
  const tmp = "closed" !== open && "failed" !== open;
  if (!tmp) {
    obj = ConjurePlatformUtilsDefault;
    obj.endPreviewFocus(projectId);
  }
  obj2 = DispatcherDefault;
  const obj3 = { type: "CONJURE_CHAT_CONN_STATE", projectId, connState: open };
  obj2.dispatch(obj3);
}
function appendLocalUserMessage(projectId, appended) {
  let _Date1;
  let attachments;
  let content;
  let id1;
  let inReplyTo;
  let nonce;
  let startedAt;
  ({ nonce, startedAt } = appended);
  ({ content, inReplyTo, attachments } = appended);
  set = map2.set;
  const currentUser = UserStore.getCurrentUser();
  let id;
  obj = UserStore;
  if (currentUser != null) {
    id = currentUser.id;
  }
  const result = set(nonce, id);
  const tmp5 = DispatcherDefault;
  const dispatch = tmp5.dispatch;
  obj2 = { type: "CONJURE_CHAT_MESSAGE_APPEND", projectId, content, id: "" + c15 + nonce, userId: id1, timestamp: _Date1.toISOString(), inReplyTo, attachments };
  const currentUser1 = obj.getCurrentUser();
  id1 = undefined;
  if (currentUser1 != null) {
    id1 = currentUser1.id;
  }
  const _Date = Date;
  if (startedAt == null) {
    const _Date2 = Date;
    startedAt = Date.now();
  }
  _Date1 = new _Date(startedAt);
  dispatch(obj2);
}
function appendFailedUserMessage(projectId, appended, message) {
  if (!appended.appended) {
    appendLocalUserMessage(projectId, appended);
  }
  obj = conjureChatConnection;
  obj.sendFailedStep(projectId, message);
}
function failPendingSends(projectId, value, message) {
  value.pendingSends = [];
  const tmp = value.pendingSends[Symbol.iterator]();
  while (tmp !== undefined) {
    let tmp4 = appendFailedUserMessage(projectId, tmp2, message);
    continue;
  }
}
function handleEvent(projectId, pendingEvents, type) {
  let messages;
  let tmp30;
  let tmp70;
  function flushPendingSends(projectId, ws) {
    let attachments;
    let content;
    let nonce;
    ws.pendingSends = [];
    const iter = ws.pendingSends[Symbol.iterator]();
    const nextResult = iter.next();
    if (iter !== undefined) {
      if (!nextResult.appended) {
        appendLocalUserMessage(projectId, nextResult);
      }
      try {
        ws = ws.ws;
        ({ content, nonce, attachments } = nextResult);
        let mapped;
        const sendUserMessage = ws.sendUserMessage;
        if (attachments != null) {
          mapped = attachments.map((id) => id.id);
        }
        obj = { remix: null, copy: null, queueBehindTurn: null, clarificationAnswers: null, linkEmbeds: null, inReplyTo: null };
        ({ remix: obj.remix, copy: obj.copy, queueBehindTurn: obj.queueBehindTurn, clarificationAnswers: obj.clarificationAnswers, linkEmbeds: obj.linkEmbeds, inReplyTo: obj.inReplyTo } = nextResult);
        sendUserMessage(content, nonce, mapped, obj);
      } catch (tmp15) {
        const _Error = Error;
        let str = "send failed";
        if (tmp15 instanceof Error) {
          str = tmp15.message;
        }
        obj2 = require("conjureChatConnection");
        obj2.sendFailedStep(projectId, str);
      }
    }
  }
  function appendAcceptedUserMessage(projectId, content) {
    let value;
    let hasItem = null != content.nonce && map.has(content.nonce);
    if (hasItem) {
      if (null != content.nonce) {
        value = map.get(content.nonce);
      }
    }
    if (hasItem) {
      hasItem = null == value || null == content.user_id || value === content.user_id;
    }
    const tmp6 = hasItem && null != content.nonce;
    if (tmp6) {
      map.delete(content.nonce);
    }
    DispatcherDefault;
    obj = { type: "CONJURE_CHAT_MESSAGE_APPEND", projectId, content: content.content, id: content.id };
    if (hasItem) {
      let obj3;
      if (null != content.nonce) {
        const _HermesInternal = HermesInternal;
        obj3 = { optimisticId: "" + closure_1_15 + content.nonce };
        obj2 = { optimisticId: "" + closure_1_15 + content.nonce };
      }
      const merged = Object.assign(obj3);
      ({ user_id: obj.userId, ts: obj.timestamp, in_reply_to: obj.inReplyTo, attachments: obj.attachments } = content);
      tmp10(obj);
    }
    obj3 = {};
  }
  function handleStep(kind, projectId, turnReleaseSupported) {
    let tmp18;
    let tmp19;
    projectId = projectId.projectId;
    if ("error" === kind.kind) {
      obj = require("conjurePublishConnection");
      const result = obj.failPendingSafetyRecheck(projectId);
    }
    if ("turn_result" === kind.kind) {
      const obj4 = require("ConjureAnalytics");
      const result1 = obj4.trackConjureTurnResulted(projectId, kind);
      if ("deployed" === kind.result) {
        const obj3 = { type: "CONJURE_CHAT_TURN_PATCH", projectId, turnId: kind.turn_id, patch: { kind: "plan_implemented" } };
        const obj5 = DispatcherDefault;
        obj5.dispatch(obj3);
      }
      const obj6 = { type: "CONJURE_CHAT_TURN_FINISHED", projectId, turnId: null, summary: null, discardSetupRequest: tmp18, awaitsRelease: tmp19 };
      ({ turn_id: obj7.turnId, summary: obj7.summary } = kind);
      tmp18 = "cancelled" === kind.result;
      const dispatch = DispatcherDefault.dispatch;
      DispatcherDefault;
      const tmp16 = importDefault;
      if (!tmp18) {
        tmp18 = "error" === kind.result;
      }
      tmp19 = turnReleaseSupported && "cancelled" !== kind.result;
      dispatch(obj6);
      const tmp22 = set.delete(projectId) && "cancelled" === kind.result;
      if (tmp22) {
        const obj8 = { type: "CONJURE_CHAT_INTERRUPTED", projectId };
        const tmp16Result = tmp16(dependencyMap[21]);
        tmp16Result.dispatch(obj8);
      }
    } else if (null != closure_1_21[kind.kind]) {
      closure_1_21[kind.kind](kind, projectId);
    } else {
      obj2 = require("conjureKnownStepKinds");
      const tmp7 = _require;
      const tmp8 = dependencyMap;
      if (obj2.isKnownStepKind(kind.kind)) {
        const tmp7Result = tmp7(tmp8[22]);
        tmp7Result.appendTurnStep(projectId, kind);
      }
    }
  }
  if (!set3.has(type.type)) {
    if (!set2.has(type.type)) {
      let str = "open";
      if ("open" !== map1.get(projectId)) {
        const pendingEvents1 = pendingEvents.pendingEvents;
        pendingEvents1.push(type);
      }
    }
    obj = { projectId, ws: pendingEvents.ws };
    type = type.type;
    if ("history_page" === type) {
      const obj12 = map4;
      if (type.requested === map4.get(projectId)) {
        obj12.delete(projectId);
        if (true !== type.failed) {
          let obj3 = { type: "CONJURE_CHAT_HISTORY_PREPEND", projectId, entries: messages.slice(), cursor: tmp70 };
          messages = type.messages;
          const dispatch2 = DispatcherDefault.dispatch;
          DispatcherDefault;
          if (messages == null) {
            messages = [];
          }
          tmp70 = null;
          if (true === type.has_more) {
            let cursor = type.cursor;
            if (cursor == null) {
              cursor = null;
            }
            tmp70 = cursor;
          }
          dispatch2(obj3);
        }
      }
    } else if ("hello" === type) {
      pendingEvents.helloSeen = true;
      pendingEvents.debugOnDemand = true === type.debug_on_demand;
      pendingEvents.builderClosedSupported = true === type.builder_closed;
      pendingEvents.turnReleaseSupported = true === type.turn_released;
      const backoff = pendingEvents.backoff;
      backoff.succeed();
      if (true === type.heartbeat) {
        const heartbeat = pendingEvents.heartbeat;
        heartbeat.start();
      }
      if (map5.has(projectId)) {
        announceBuilder(pendingEvents);
      } else {
        announceBuilderClosed(pendingEvents);
      }
    } else if ("preview_bot_ready" === type) {
      let obj4 = { type: "CONJURE_PREVIEW_BOT_READY", projectId };
      const obj9 = DispatcherDefault;
      obj9.dispatch(obj4);
      if (type.checked) {
        const obj11 = conjurePreviewBotConnection;
        let result = obj11.refreshAfterConjurePreviewBotReady(projectId);
      }
    } else if ("history" === type) {
      let obj7;
      let messages1 = type.messages;
      if (messages1 == null) {
        messages1 = [];
      }
      const pendingSends = pendingEvents.pendingSends;
      const substr = messages1.slice();
      const found = pendingSends.filter((appended) => appended.appended);
      let mapped = found.map((nonce) => "" + closure_1_15 + nonce.nonce);
      let obj5 = { type: "CONJURE_CHAT_HISTORY_SET", projectId, entries: substr, cursor: tmp30, degraded: true === type.degraded };
      tmp30 = null;
      let dispatch = DispatcherDefault.dispatch;
      DispatcherDefault;
      const tmp27 = importDefault;
      if (true === type.has_more) {
        let cursor1 = type.cursor;
        if (cursor1 == null) {
          cursor1 = null;
        }
        tmp30 = cursor1;
      }
      if (mapped.length > 0) {
        let obj6 = { preserveOptimisticIds: mapped };
        obj7 = obj6;
      } else {
        obj7 = {};
      }
      let merged = Object.assign(obj7);
      dispatch(obj5);
      if (undefined !== type.active_turn_id) {
        setRunningTurn(projectId, pendingEvents, type.active_turn_id);
      }
      const tmp38 = pendingEvents.turnReleaseSupported && null != type.active_turn_id && true !== type.active_turn_stopped;
      if (tmp38) {
        let obj8 = { type: "CONJURE_CHAT_TURN_FINISHING", projectId, turnId: type.active_turn_id, replayed: true };
        const tmp27Result = tmp27(572);
        tmp27Result.dispatch(obj8);
      }
      map4.delete(projectId);
      pendingEvents = pendingEvents.pendingEvents;
      pendingEvents.pendingEvents = [];
      setConnState(projectId, "open");
      for (const item10135 of pendingEvents) {
        let tmp47 = handleEvent(projectId, pendingEvents, item10135);
        continue;
      }
      let num5 = map3.get(projectId);
      if (num5 == null) {
        num5 = 0;
      }
      if (num5 > 0) {
        requestDebugBacklog(0, pendingEvents);
      }
      const pendingModelSettings = pendingEvents.pendingModelSettings;
      pendingEvents.pendingModelSettings = null;
      if (null != pendingModelSettings) {
        try {
          let ws = pendingEvents.ws;
          ws.sendModelSettings(pendingModelSettings);
        } catch (err) {
        }
      }
      flushPendingSends(projectId, pendingEvents);
    } else if ("user_message" === type) {
      appendAcceptedUserMessage(projectId, type);
    } else if ("step" === type) {
      handleStep(type, obj, pendingEvents.turnReleaseSupported);
      const turn_id = type.turn_id;
      let turnReleaseSupported = "turn_result" === type.kind && "cancelled" !== type.result;
      if (turnReleaseSupported) {
        turnReleaseSupported = null != turn_id;
      }
      if (turnReleaseSupported) {
        turnReleaseSupported = pendingEvents.turnReleaseSupported;
      }
      if (turnReleaseSupported) {
        obj2 = DispatcherDefault;
        const obj10 = { type: "CONJURE_CHAT_TURN_FINISHING", projectId, turnId: turn_id };
        obj2.dispatch(obj10);
      }
      if (undefined !== pendingEvents.runningTurnId) {
        if (null != turn_id) {
          if ("retry" !== type.kind) {
            if ("turn_result" === type.kind) {
              const endedTurnIds2 = pendingEvents.endedTurnIds;
              endedTurnIds2.add(turn_id);
              if (turn_id === pendingEvents.runningTurnId) {
                let tmp22 = setRunningTurn(projectId, pendingEvents, null);
              }
            } else {
              let hasItem = turn_id === pendingEvents.runningTurnId;
              if (!hasItem) {
                const endedTurnIds = pendingEvents.endedTurnIds;
                hasItem = endedTurnIds.has(turn_id);
              }
              if (!hasItem) {
                let tmp18 = setRunningTurn(projectId, pendingEvents, turn_id);
              }
            }
          }
        }
      }
    } else {
      let tmp6 = "turn_released" === type.type && type.turn_id === pendingEvents.runningTurnId;
      if (tmp6) {
        let tmp7 = setRunningTurn;
        let tmp8 = null;
        setRunningTurn(projectId, pendingEvents, null);
      }
      let log = obj[type.type];
      const tmp10 = null;
      if (log == null) {
        log = obj.log;
      }
      if (log != null) {
        log(type, obj);
      }
    }
  }
}
function setRunningTurn(projectId, runningTurnId, active_turn_id) {
  if (active_turn_id !== runningTurnId.runningTurnId) {
    obj = ConjurePlatformUtilsDefault;
    obj.endPreviewFocus(projectId);
  }
  runningTurnId.runningTurnId = active_turn_id;
  obj2 = DispatcherDefault;
  const obj3 = { type: "CONJURE_CHAT_RUNNING_TURN_SET", projectId, turnId: active_turn_id };
  obj2.dispatch(obj3);
}
function handleSocketClosed(projectId, value) {
  _require = projectId;
  const heartbeat = value.heartbeat;
  heartbeat.stop();
  obj = require("conjurePublishConnection");
  obj.rejectPendingPublish(projectId, "Connection closed before your app finished adding or updating");
  obj2 = require("conjurePublishScheduleRequests");
  const result = obj2.rejectPendingPublishSchedule(projectId);
  const obj3 = require("conjurePublishEvalConnection");
  const result1 = obj3.rejectPendingPublishEval(projectId);
  const obj4 = require("conjurePublishConnection");
  const result2 = obj4.rejectPendingPatchNotesDraft(projectId, "Connection closed before the draft arrived");
  const obj5 = require("conjurePublishConnection");
  const result3 = obj5.failPendingSafetyRecheck(projectId);
  const obj6 = require("conjurePreviewClaims");
  const result4 = obj6.clearConjurePreviewClaims(projectId);
  if (value.disposed) {
    const obj12 = ConjurePlatformUtilsDefault;
    obj12.endPreviewFocus(projectId);
    const obj9 = { type: "CONJURE_CHAT_CONN_STATE", projectId, connState: "closed" };
    const obj13 = DispatcherDefault;
    obj13.dispatch(obj9);
  } else if (value.helloSeen) {
    value.reconnectPending = true;
    const obj11 = { type: "CONJURE_CHAT_CONN_STATE", projectId, connState: "connecting" };
    const obj10 = DispatcherDefault;
    obj10.dispatch(obj11);
    const backoff = value.backoff;
    backoff.fail(() => {
      connect(projectId);
    });
  } else {
    failPendingSends(projectId, value, "Connection closed before the message was sent");
    const obj7 = ConjurePlatformUtilsDefault;
    obj7.endPreviewFocus(projectId);
    const obj14 = { type: "CONJURE_CHAT_CONN_STATE", projectId, connState: "closed" };
    const obj8 = DispatcherDefault;
    obj8.dispatch(obj14);
    value.pendingModelSettings = null;
  }
}
let obj = function _openWithFreshTicket() {
  obj = _asyncToGenerator(async (projectId, arg1) => {
    let closure_1 = arg1;
    let c7 = 0;
    let c8 = 0;
    let c6 = 0;
    return (async (arg0, value) => {
      let str2;
      if (c8 === 2) {
        c8 = 3;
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
          let closure_2;
          let ticket;
          let closure_6;
          c8 = 2;
          if (0 === c7) {
            if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              c8 = 3;
              return { value, done: true };
            } else {
              closure_4 = tmp;
              closure_2 = undefined;
              mintWorkerTicketResult = undefined;
              ticket = undefined;
              url = undefined;
              closure_6 = undefined;
              const ws2 = closure_1.ws;
              ws2.close();
              if (closure_1.helloSeen) {
                const obj12 = require("ConjureWorkerTickets");
                obj12.forgetEarlyTicket(projectId);
              }
              currentUser = currentUser.getCurrentUser();
              let id;
              if (currentUser != null) {
                id = currentUser.id;
              }
              c2 = id;
              if (id == null) {
                c2 = null;
              }
              closure_2 = c2;
              c6 = 1;
              const obj13 = require("ConjureWorkerTickets");
              mintWorkerTicketResult = obj13.mintWorkerTicket(tmp95);
              c7 = 2;
              c8 = 1;
              return { value: mintWorkerTicketResult, done: false };
            }
          } else {
            if (1 === tmp4) {
              mintWorkerTicketResult = closure_5;
              c6 = 0;
              let closure_7 = closure_5;
              if (closure_1.disposed) {
                c8 = 3;
                return { value: "JSON", done: null };
              } else {
                mintWorkerTicketResult = undefined;
                if (closure_7 != null) {
                  mintWorkerTicketResult = closure_7.status;
                }
                closure_6 = 403 === mintWorkerTicketResult;
                mintWorkerTicketResult = closure_6;
                let tmp18 = null;
                const tmp17 = closure_1;
                if (closure_6) {
                  tmp18 = closure_2;
                }
                tmp17.accessRefusedUserId = tmp18;
                mintWorkerTicketResult = closure_7;
                const _Error = Error;
                let str = "ws open failed";
                const tmp20 = closure_132_19;
                const tmp21 = projectId;
                const tmp22 = closure_1;
                if (closure_7 instanceof Error) {
                  str = closure_7.message;
                }
                tmp20(tmp21, tmp22, str);
                mintWorkerTicketResult = closure_132_14(projectId, "failed");
                const tmp30 = closure_6;
                if (tmp30) {
                  const obj14 = { type: "CONJURE_PROJECT_ACCESS_REFUSED", projectId };
                  const obj3 = closure_132_1(closure_132_2[21]);
                  obj3.dispatch(obj14);
                }
                closure_1.pendingModelSettings = null;
                const obj5 = closure_132_0(closure_132_2[32]);
                obj5.rejectPendingPublish(projectId, "Connection failed before your app finished adding or updating");
                const obj6 = closure_132_0(closure_132_2[34]);
                const result = obj6.rejectPendingPublishSchedule(projectId);
                const obj7 = closure_132_0(closure_132_2[33]);
                const result1 = obj7.rejectPendingPublishEval(projectId);
                const obj8 = closure_132_0(closure_132_2[33]);
                const result2 = obj8.releasePublishEvalOnTicketRefused(projectId, closure_7);
                const obj9 = closure_132_0(closure_132_2[32]);
                const result3 = obj9.rejectPendingPatchNotesDraft(projectId, "Connection failed before the draft arrived");
                const obj10 = closure_132_0(closure_132_2[32]);
                const result4 = obj10.failPendingSafetyRecheck(projectId);
                mintWorkerTicketResult = projectId;
                const obj15 = { location: "connection", code: closure_132_0(closure_132_2[41]).ConjureErrorCodes.WS_OPEN_FAILED, message: str2 };
                const trackConjureErrored = closure_132_0(closure_132_2[41]).trackConjureErrored;
                closure_132_0(closure_132_2[41]);
                const _Error2 = Error;
                str2 = "ws open failed";
                if (closure_7 instanceof Error) {
                  str2 = closure_7.message;
                }
                trackConjureErrored(mintWorkerTicketResult, obj15);
              }
            } else if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 0;
              c8 = 3;
              return { value, done: true };
            } else {
              mintWorkerTicketResult = value;
              ticket = mintWorkerTicketResult.ticket;
              mintWorkerTicketResult = mintWorkerTicketResult.baseUrl;
              url = mintWorkerTicketResult;
              if (closure_1.disposed) {
                c6 = 0;
                c8 = 3;
                return { value: "JSON", done: null };
              } else {
                const ws = closure_1.ws;
                obj = {
                  url,
                  ticket,
                  builder: closure_1.builderAnnounced,
                  onEvent(arg0) {
                              const heartbeat = closure_1_1.heartbeat;
                              heartbeat.received();
                              closure_2_24(projectId, closure_1_1, arg0);
                            },
                  onPong() {
                              const heartbeat = closure_1_1.heartbeat;
                              return heartbeat.pong();
                            },
                  onClose() {
                              closure_2_26(projectId, closure_1_1);
                            },
                  onError() {

                            }
                };
                ws.open(obj);
                c6 = 0;
              }
            }
            c8 = 3;
            return { value: "JSON", done: null };
          }
        } catch (tmp83) {
          closure_5 = tmp83;
          if (0 === c6) {
            c8 = 3;
            throw tmp83;
          } else {
            c7 = 1;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
function connect(projectId) {
  let closure_38;
  let conjureSocketHeartbeat;
  let conjureWebSocket;
  let interval;
  let tmp7;
  function openWithFreshTicket() {
    return obj(...arguments);
  }
  _require = projectId;
  obj = map;
  let value = map.get(projectId);
  if (null == value) {
    const self7 = this;
    const self8 = this;
    conjureWebSocket = new require("ConjureWebSocket").ConjureWebSocket();
    if (interval == null) {
      const _setInterval = setInterval;
      interval = setInterval(closeIdleConnections, c37);
    }
    obj2 = { lastUsedAt: Date.now(), ws: conjureWebSocket, backoff: tmp7, heartbeat: conjureSocketHeartbeat, helloSeen: false, disposed: false, reconnectPending: false, pendingSends: [], pendingEvents: [], pendingModelSettings: null, debugOnDemand: false, endedTurnIds: set, accessRefusedUserId: null, builderAnnounced: false, builderClosedSupported: false, turnReleaseSupported: false, builderClosedSent: false };
    const _Date = Date;
    const self = this;
    const self2 = this;
    const self3 = this;
    const self4 = this;
    tmp7 = new conjureWebSocket(559)(1000, 30000);
    conjureSocketHeartbeat = new tmp23(15728).ConjureSocketHeartbeat(() => conjureWebSocket.sendPing(), () => {
      const value = map.get(projectId);
      const tmp = projectId;
      if (null != value) {
        const ws = value.ws;
        ws.close();
        handleSocketClosed(tmp, value);
      }
    });
    const _Set = Set;
    const self5 = this;
    const self6 = this;
    set = new Set();
    const result = obj.set(projectId, obj2);
    const tmp23Result = require("conjureProjectSockets");
    tmp23Result.setConjureSocket(projectId, obj2.ws);
    const tmp23Result2 = require("conjureWakeSignals");
    tmp23Result2.listenForConjureWake(handleWake);
    value = obj2;
  }
  value.pendingEvents = [];
  value.helloSeen = false;
  value.builderAnnounced = map5.has(projectId);
  set1.delete(projectId);
  value.debugOnDemand = false;
  value.builderClosedSupported = false;
  value.turnReleaseSupported = false;
  value.builderClosedSent = false;
  const endedTurnIds = value.endedTurnIds;
  endedTurnIds.clear();
  value.disposed = false;
  value.reconnectPending = false;
  const heartbeat = value.heartbeat;
  heartbeat.stop();
  const obj5 = require("conjurePreviewConnection");
  const result1 = obj5.markPreviewSurfaceOrderUnsent(projectId);
  const obj3 = { type: "CONJURE_CHAT_CONN_STATE", projectId, connState: "connecting" };
  const obj6 = conjureWebSocket(572);
  obj6.dispatch(obj3);
  openWithFreshTicket(projectId, value);
}
function handleWake() {
  let tmp6;
  let tmp7;
  const arr = Array.from(map.entries());
  const tmp2 = arr[Symbol.iterator]();
  while (tmp2 !== undefined) {
    let tmp5 = _slicedToArray(tmp3, 2);
    [tmp6, tmp7] = tmp5;
    let tmp8 = tmp7;
    if (tmp7.reconnectPending) {
      let backoff = tmp8.backoff;
      let succeedResult = backoff.succeed();
      let tmp14 = connect(tmp6);
    } else {
      let heartbeat = tmp8.heartbeat;
      let expediteResult = heartbeat.expedite();
    }
    continue;
  }
}
function requestDebugBacklog(arg0, debugOnDemand) {
  if (debugOnDemand.debugOnDemand) {
    const ws = debugOnDemand.ws;
    ws.sendDebugSubscribe();
  }
}
function teardown(projectId) {
  const value = map.get(projectId);
  let flag = null != value;
  obj = map;
  if (flag) {
    value.disposed = true;
    const backoff = value.backoff;
    backoff.cancel();
    const heartbeat = value.heartbeat;
    heartbeat.stop();
    obj2 = conjurePublishConnection;
    obj2.rejectPendingPublish(projectId, "Connection closed before your app finished adding or updating");
    const obj3 = conjurePublishScheduleRequests;
    const result = obj3.rejectPendingPublishSchedule(projectId);
    const obj4 = conjurePublishEvalConnection;
    const result1 = obj4.rejectPendingPublishEval(projectId);
    const obj5 = conjurePublishConnection;
    const result2 = obj5.rejectPendingPatchNotesDraft(projectId, "Connection closed before the draft arrived");
    const obj6 = conjurePublishConnection;
    const result3 = obj6.failPendingSafetyRecheck(projectId);
    const ws = value.ws;
    ws.close();
    obj.delete(projectId);
    const obj7 = conjureProjectSockets;
    obj7.deleteConjureSocket(projectId);
    const obj8 = conjurePreviewConnection;
    const result4 = obj8.markPreviewSurfaceOrderUnsent(projectId);
    map4.delete(projectId);
    const obj9 = ConjurePlatformUtilsDefault;
    const result5 = obj9.releasePreviewControl(projectId);
    const obj10 = conjurePreviewClaims;
    const result6 = obj10.clearConjurePreviewClaims(projectId);
    set1.delete(projectId);
    const obj11 = ConjurePlatformUtilsDefault;
    obj11.endPreviewFocus(projectId);
    const obj13 = { type: "CONJURE_CHAT_CONN_STATE", projectId, connState: "closed" };
    const obj12 = DispatcherDefault;
    obj12.dispatch(obj13);
    flag = true;
  }
  return flag;
}
function isRefused(accessRefusedUserId, id) {
  accessRefusedUserId = undefined;
  if (accessRefusedUserId != null) {
    accessRefusedUserId = accessRefusedUserId.accessRefusedUserId;
  }
  return null != accessRefusedUserId && accessRefusedUserId.accessRefusedUserId === id;
}
function ensureConnection(id) {
  const value = map.get(id);
  if (null != value) {
    const _Date = Date;
    value.lastUsedAt = Date.now();
    const value2 = map1.get(id);
    let reconnectPending = "closed" !== value2 && "failed" !== value2 || value.reconnectPending;
    if (!reconnectPending) {
      const currentUser = UserStore.getCurrentUser();
      id = undefined;
      if (currentUser != null) {
        id = currentUser.id;
      }
      let accessRefusedUserId;
      if (value != null) {
        accessRefusedUserId = value.accessRefusedUserId;
      }
      reconnectPending = null != accessRefusedUserId && value.accessRefusedUserId === id;
    }
    if (!reconnectPending) {
      connect(id);
    }
  } else {
    connect(id);
  }
}
function announceBuilder(value) {
  if (!value.builderAnnounced) {
    value.builderAnnounced = true;
    value.builderClosedSent = false;
    try {
      const ws = value.ws;
      ws.sendBuilderOpened();
    } catch (err) {
    }
  }
}
function announceBuilderClosed(value) {
  if (value.builderAnnounced) {
    if (value.builderClosedSupported) {
      value.builderAnnounced = false;
      value.builderClosedSent = true;
      try {
        const ws = value.ws;
        ws.sendBuilderClosed();
      } catch (err) {
      }
    }
  }
}
function closeIdleConnections() {
  let first;
  let tmp9;
  const timestamp = Date.now();
  const arr = Array.from(map);
  const tmp3 = arr[Symbol.iterator]();
  while (tmp3 !== undefined) {
    [first, tmp9] = tmp4;
    let tmp8 = first;
    if (!map5.has(first)) {
      if (null == tmp9.runningTurnId) {
        if (tmp9.pendingSends.length <= 0) {
          obj = conjurePublishConnection;
          if (!obj.isPublishPending(tmp8)) {
            if (!ConjureChatStore.isThinking(tmp8)) {
              if (timestamp - tmp9.lastUsedAt >= c36) {
                let tmp24 = teardown(tmp8);
              }
            }
            continue;
          }
        }
      }
    }
    tmp9.lastUsedAt = timestamp;
  }
  const tmp26 = 0 === map.size && null != c38;
  if (tmp26) {
    const _clearInterval = clearInterval;
    clearInterval(c38);
    c38 = null;
  }
}
function closeAllConnections() {
  const arr = Array.from(map.keys());
  const tmp2 = arr[Symbol.iterator]();
  while (tmp2 !== undefined) {
    let tmp5 = teardown(tmp3);
    continue;
  }
  map2.clear();
  obj = conjureMediaTickets;
  obj.clearMediaTickets();
}
const getOlderHistoryCursor = ConjureChatStore2.getOlderHistoryCursor;
const map = new Map();
const map1 = new Map();
let set = new Set();
const set1 = new Set();
let c15 = "optimistic:";
const map2 = new Map();
obj = {};
let merged = Object.assign(conjureActiveUsersConnection.activeUsersFrameHandlers);
let merged1 = Object.assign(conjureBrowserSessionsConnection.browserSessionsFrameHandlers);
let merged2 = Object.assign(conjureChatConnection.chatFrameHandlers);
let merged3 = Object.assign(conjureDebugConnection.debugFrameHandlers);
const merged4 = Object.assign(ConjureHostApproval.hostAccessFrameHandlers);
const merged5 = Object.assign(conjureLiveReloadConnection.liveReloadFrameHandlers);
const merged6 = Object.assign(conjureManagedCopyConnection.managedCopyFrameHandlers);
const merged7 = Object.assign(conjureModelSettingsConnection.modelSettingsFrameHandlers);
const merged8 = Object.assign(conjurePreviewConnection.previewFrameHandlers);
const merged9 = Object.assign(conjurePreviewPresenceConnection.previewPresenceFrameHandlers);
const merged10 = Object.assign(conjurePublishConnection.publishFrameHandlers);
const merged11 = Object.assign(conjurePublishEvalConnection.publishEvalFrameHandlers);
const merged12 = Object.assign(conjurePublishScheduleRequests.publishScheduleFrameHandlers);
const merged13 = Object.assign(conjureRemixConnection.remixFrameHandlers);
const merged14 = Object.assign(conjureSettingsConnection.settingsFrameHandlers);
let obj2 = {};
const merged15 = Object.assign(conjureAppBuildRequestConnection.appBuildRequestStepHandlers);
const merged16 = Object.assign(conjureChatConnection.chatStepHandlers);
const merged17 = Object.assign(conjureDebugConnection.debugStepHandlers);
const merged18 = Object.assign(conjurePreviewConnection.previewStepHandlers);
const merged19 = Object.assign(conjureProjectConnection.projectStepHandlers);
const merged20 = Object.assign(conjurePublishConnection.publishStepHandlers);
const merged21 = Object.assign(conjureUsageConnection.usageStepHandlers);
const set2 = new Set(["hello", "preview_bot_ready", "history", "capture_preview", "control_preview", "control_claim", "control_abort", "capture_claim", "preview_operation", "request_upstream_ticket", "host_approvals", "active_users", "preview_activities"]);
const set3 = new Set(["smart_context", "context_switch", "preview_add_bot_prompt"]);
const map3 = new Map();
const map4 = new Map();
let c36 = 600000;
let c37 = 60000;
let c38 = null;
const map5 = new Map();
const Store = get_initializedDefault.Store;
class ConjureConnectionStore extends Store {
  initialize() {
    this.waitFor(ConjureChatStore, ConjureDebugStore, ConjureProjectStore, UserStore);
  }
  getConnState(projectId) {
    let str = map1.get(projectId);
    if (str == null) {
      str = "connecting";
    }
    return str;
  }
  isPreviewBotReady(arg0) {
    return set1.has(arg0);
  }
  isAccessRefused(arg0, id) {
    const value = map.get(arg0);
    let accessRefusedUserId;
    if (value != null) {
      accessRefusedUserId = value.accessRefusedUserId;
    }
    return null != accessRefusedUserId && value.accessRefusedUserId === id;
  }
}
const prototype = ConjureConnectionStore.prototype;
let obj3 = {
  APP_STATE_UPDATE: function handleAppStateUpdate(state) {
    if ("active" === state.state) {
      handleWake();
    }
    return false;
  },
  CONJURE_CHAT_CONN_STATE: function handleChatConnState(arg0) {
    let connState;
    let projectId;
    ({ projectId, connState } = arg0);
    obj = map1;
    if (map1.get(projectId) === connState) {
      return false;
    } else {
      const result = obj.set(projectId, connState);
      const tmp2 = "closed" !== connState && "failed" !== connState;
      if (!tmp2) {
        set.delete(projectId);
      }
    }
  },
  CONJURE_PREVIEW_BOT_READY: function handlePreviewBotReady(projectId) {
    projectId = projectId.projectId;
    obj = set1;
    if (set1.has(projectId)) {
      return false;
    } else {
      obj.add(projectId);
    }
  },
  CONJURE_PROJECT_DELETE_SUCCESS: function handleProjectDeleteSuccess(projectId) {
    if (!teardown(projectId.projectId)) {
      return false;
    }
  },
  CONJURE_PROJECTS_FETCH_SUCCESS: function handleProjectsFetchSuccess(projects) {
    let first;
    let id;
    let tmp9;
    projects = projects.projects;
    const currentUser = UserStore.getCurrentUser();
    if (currentUser != null) {
      id = currentUser.id;
    }
    let flag = false;
    set = new Set(projects.map((id) => id.id));
    const arr = Array.from(map.entries());
    const tmp3 = arr[Symbol.iterator]();
    while (tmp3 !== undefined) {
      let tmp14;
      [first, tmp9] = tmp4;
      let tmp8 = first;
      let project = ConjureProjectStore.getProject(first);
      if (isRefused(tmp9, id)) {
        let hasItem = null != project;
        if (hasItem) {
          hasItem = project.owner_user_id !== id;
        }
        if (hasItem) {
          hasItem = set.has(tmp8);
        }
        tmp14 = hasItem;
      } else {
        tmp14 = null == project;
      }
      if (tmp14) {
        tmp14 = teardown(tmp8);
      }
      if (tmp14) {
        flag = true;
      }
      continue;
    }
    return flag ? undefined : false;
  },
  LOGOUT: function handleLogout() {
    obj = conjureMediaTickets;
    obj.clearMediaTickets();
    obj2 = conjurePreviewConnection;
    const result = obj2.clearPendingPreviewSurfaceOrders();
    if (0 === map.size) {
      return false;
    } else {
      closeAllConnections();
    }
  }
};
const conjureConnectionStore = new ConjureConnectionStore(DispatcherDefault, obj3);
let result = size.fileFinishedImporting("modules/conjure/connection/ConjureConnectionStore.tsx");

export default conjureConnectionStore;
export function optimisticMessageId(arg0) {
  return "" + c15 + arg0;
}
export function isOptimisticMessageId(str) {
  return str.startsWith(c15);
}
export function subscribeDebugBacklog(arg0) {
  let closure_0 = arg0;
  obj = map3;
  let num = map3.get(arg0);
  if (num == null) {
    num = 0;
  }
  let result = obj.set(arg0, num + 1);
  const value = map.get(arg0);
  const tmp3 = 0 === num && null != value && "open" === map1.get(arg0);
  if (tmp3) {
    if (value.debugOnDemand) {
      const ws = value.ws;
      ws.sendDebugSubscribe();
    }
  }
  return () => {
    let num = map3.get(closure_0);
    if (num == null) {
      num = 1;
    }
    const diff = num - 1;
    if (0 < diff) {
      const result = obj.set(tmp, diff);
    } else {
      map3.delete(closure_0);
    }
  };
}
export { ensureConnection };
export function sendUserMessage(projectId, trimmed, arg2) {
  let attachments;
  let clarificationAnswers;
  let content;
  let copy;
  let inReplyTo;
  let nonce;
  let nonce1;
  let nonce2;
  let obj11;
  let obj5;
  let obj7;
  let obj9;
  let optimisticNonce;
  let queueBehindTurn;
  let remix;
  let startedAt;
  obj = arg3;
  if (arg3 === undefined) {
    obj = {};
  }
  ({ copy, clarificationAnswers, inReplyTo, nonce, startedAt, remix, queueBehindTurn, optimisticNonce } = obj);
  trimmed = trimmed.trim();
  let tmp2;
  if (null != arg2) {
    if (arg2.length > 0) {
      tmp2 = arg2;
    }
  }
  if ("" === trimmed) {
    if (null == tmp2) {
      if (true !== copy) {
        return false;
      }
    }
  }
  obj2 = conjureLinkEmbeds;
  const result = obj2.readyConjureLinkEmbeds(trimmed);
  const obj3 = { content: trimmed, nonce: nonce1, attachments: tmp2, remix, copy, queueBehindTurn };
  nonce1 = nonce;
  if (nonce == null) {
    nonce1 = optimisticNonce;
  }
  if (nonce1 == null) {
    const tmp3Result = createNonce;
    nonce1 = tmp3Result.createNonce();
  }
  if (null != clarificationAnswers) {
    obj5 = { clarificationAnswers };
    const obj4 = { clarificationAnswers };
  } else {
    obj5 = {};
  }
  const merged = Object.assign(obj5);
  if (null != result) {
    obj7 = { linkEmbeds: result };
    const obj6 = { linkEmbeds: result };
  } else {
    obj7 = {};
  }
  const merged1 = Object.assign(obj7);
  if (null != inReplyTo) {
    obj9 = { inReplyTo };
    const obj8 = { inReplyTo };
  } else {
    obj9 = {};
  }
  const merged2 = Object.assign(obj9);
  if (null != startedAt) {
    obj11 = { startedAt };
    const obj10 = { startedAt };
  } else {
    obj11 = {};
  }
  const merged3 = Object.assign(obj11);
  const value = map.get(projectId);
  if (null != value) {
    if (null == nonce) {
      appendLocalUserMessage(projectId, obj3);
    }
    obj3.appended = true;
    const pendingSends = value.pendingSends;
    pendingSends.push(obj3);
    return true;
  }
  appendLocalUserMessage(projectId, obj3);
  try {
    if (null == value) {
      const _Error = Error;
      const self = this;
      const self2 = this;
      const error = new Error("Not connected");
      throw error;
    } else {
      const ws = value.ws;
      ({ content, nonce: nonce2, attachments } = obj3);
      let mapped;
      const sendUserMessage = ws.sendUserMessage;
      if (attachments != null) {
        mapped = attachments.map((id) => id.id);
      }
      const obj12 = { remix: null, copy: null, queueBehindTurn: null, clarificationAnswers: null, linkEmbeds: null, inReplyTo: null };
      ({ remix: obj13.remix, copy: obj13.copy, queueBehindTurn: obj13.queueBehindTurn, clarificationAnswers: obj13.clarificationAnswers, linkEmbeds: obj13.linkEmbeds, inReplyTo: obj13.inReplyTo } = obj3);
      sendUserMessage(content, nonce2, mapped, obj12);
      return true;
    }
  } catch (tmp24) {
    const _Error2 = Error;
    let str3 = "send failed";
    if (tmp24 instanceof Error) {
      str3 = tmp24.message;
    }
    if (null == nonce) {
      const tmp3Result2 = conjureChatConnection;
      tmp3Result2.sendFailedStep(projectId, str3);
    }
    return false;
  }
}
export function showUserMessage(arg0, str, arg2, inReplyTo) {
  let tmp3;
  obj = createNonce;
  const nonce = obj.createNonce();
  obj2 = { content: str.trim(), nonce, inReplyTo, attachments: tmp3 };
  tmp3 = undefined;
  const tmp2 = appendLocalUserMessage;
  if (null != arg2) {
    if (arg2.length > 0) {
      tmp3 = arg2;
    }
  }
  tmp2(arg0, obj2);
  const obj3 = { nonce, messageKey: "" + c15 + nonce };
  return obj3;
}
export function withdrawUserMessage(projectId, arg1) {
  map2.delete(arg1);
  obj = DispatcherDefault;
  obj2 = { type: "CONJURE_CHAT_MESSAGE_CANCELLED", projectId, id: "" + c15 + arg1, withdrawn: true };
  obj.dispatch(obj2);
}
export function interruptTurn(projectId) {
  const value = map.get(projectId);
  try {
    if (null == value) {
      const _Error = Error;
      const self = this;
      const self2 = this;
      const error = new Error("Not connected");
      throw error;
    } else {
      const ws = value.ws;
      ws.sendInterrupt();
      if (ConjureChatStore.isThinking(projectId)) {
        set.add(projectId);
        obj2 = { type: "CONJURE_CHAT_STOP_REQUESTED", projectId };
        obj = DispatcherDefault;
        obj.dispatch(obj2);
      }
    }
  } catch (err) {
  }
}
export function stageModelSettings(arg0, pendingModelSettings) {
  const value = map.get(arg0);
  if (null != value) {
    value.pendingModelSettings = pendingModelSettings;
  }
}
export function loadOlderHistory(arg0) {
  const tmp = getOlderHistoryCursor(arg0);
  if (null == tmp) {
    return false;
  } else {
    obj = map4;
    if (map4.get(arg0) === tmp) {
      return true;
    } else {
      const value = map.get(arg0);
      let flag = null != value && "open" === map1.get(arg0);
      if (flag) {
        const result = obj.set(arg0, tmp);
        const ws = value.ws;
        ws.sendLoadHistory(tmp);
        flag = true;
      }
      return flag;
    }
  }
}
export function resetHistoryPaging(arg0) {
  map4.delete(arg0);
}
export function openConjureBuilder(id) {
  let closure_0 = id;
  const tmp = map5;
  set = map5.set;
  let num = map5.get(id);
  if (num == null) {
    num = 0;
  }
  let result = set(id, num + 1);
  ensureConnection(id);
  let value = map.get(id);
  let helloSeen;
  if (value != null) {
    helloSeen = value.helloSeen;
  }
  if (true === helloSeen) {
    announceBuilder(value);
  }
  return () => {
    const value = map.get(id);
    let num = map5.get(id);
    if (num == null) {
      num = 1;
    }
    const diff = num - 1;
    if (0 < diff) {
      const result = obj.set(tmp, diff);
    } else {
      map5.delete(id);
      const deleteResult1 = (null == value || value.builderClosedSupported) && set1.delete(tmp);
      if (deleteResult1) {
        conjureConnectionStore.emitChange();
      }
    }
    if (null != value) {
      const _Date = Date;
      value.lastUsedAt = Date.now();
      if (diff <= 0) {
        announceBuilderClosed(value);
      }
    }
  };
}
export function closeConnection(arg0) {
  teardown(arg0);
}
export { closeAllConnections };
