// Module ID: 11152
// Function ID: 11153
// Name: conjureChatConnection
// Dependencies: [572, 7986, 1114, 4499, 11065, 8001, 7989, 2]
// Exports: appendTurnStep, sendFailedStep, sendQueuedMessageAction

// Module 11152 (conjureChatConnection)
import DispatcherDefault from "Dispatcher" /* 572 */;
import intl2 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import conjureAgentReaction from "conjureAgentReaction" /* 7986 */;
import ConjureActionCreators from "ConjureActionCreators" /* 7989 */;
import conjureProjectSockets from "conjureProjectSockets" /* 8001 */;
import ConjureAnalytics from "ConjureAnalytics" /* 11065 */;
import size from "module_2" /* 2 */;

let hasOwnProperty;

let obj6;
let obj7;
function appendFailureStep(turnId, projectId) {
  let stderr_tail;
  projectId = projectId.projectId;
  const obj = DispatcherDefault;
  const obj2 = { type: "CONJURE_CHAT_STEP_APPEND", projectId, turnId: turnId.turn_id, step: turnId };
  obj.dispatch(obj2);
  obj3 = { message: turnId.message, details: stderr_tail, turnId: turnId.turn_id };
  const trackConjureErrored = ConjureAnalytics.trackConjureErrored;
  ConjureAnalytics;
  const merged = Object.assign(obj5[turnId.kind]);
  stderr_tail = undefined;
  if ("build_error" === turnId.kind) {
    stderr_tail = turnId.stderr_tail;
  }
  trackConjureErrored(projectId, obj3);
}
function handleProjectEvent(event, projectId) {
  projectId = projectId.projectId;
  const obj = DispatcherDefault;
  const obj2 = { type: "CONJURE_CHAT_PROJECT_EVENT", projectId, event };
  obj.dispatch(obj2);
  const tmp3 = "app_channel_deleted" !== event.type && "remixed" !== event.type && "voice_channel_pin" !== event.type && "upstream_update_notice" !== event.type && "staff_notice" !== event.type;
  if (tmp3) {
    obj3 = ConjureActionCreators;
    const result = obj3.refreshConjureInstallState(projectId);
  }
}
let obj = {
  message_disposition(disposition, projectId) {
    hasOwnProperty = Object.prototype.hasOwnProperty;
    projectId = projectId.projectId;
    if (hasOwnProperty.call(closure_6, disposition.disposition)) {
      const obj = { type: "CONJURE_CHAT_MESSAGE_DISPOSITION", projectId, id: null, activeTurnId: null, disposition: null };
      ({ id: obj.id, active_turn_id: obj.activeTurnId, disposition: obj.disposition } = disposition);
      const dispatch = DispatcherDefault.dispatch;
      DispatcherDefault;
      if (null != disposition.queue_reply) {
        obj3 = { queueReply: disposition.queue_reply };
        const obj2 = { queueReply: disposition.queue_reply };
      } else {
        obj3 = {};
      }
      const merged = Object.assign(obj3);
      dispatch(obj);
    }
  },
  setup_request_canceled(id, projectId) {
    projectId = projectId.projectId;
    const obj = DispatcherDefault;
    const obj2 = { type: "CONJURE_CHAT_SETUP_REQUEST_CANCELED", projectId, id: id.id };
    obj.dispatch(obj2);
  },
  message_cancelled(id, projectId) {
    projectId = projectId.projectId;
    const obj = DispatcherDefault;
    const obj2 = { type: "CONJURE_CHAT_MESSAGE_CANCELLED", projectId, id: id.id };
    obj.dispatch(obj2);
  },
  app_removed: handleProjectEvent,
  bot_removed: handleProjectEvent,
  preview_bot_removed: handleProjectEvent,
  app_channel_deleted: handleProjectEvent,
  remixed: handleProjectEvent,
  voice_channel_pin: handleProjectEvent,
  upstream_update_notice: handleProjectEvent,
  staff_notice: handleProjectEvent,
  side_reply(id, projectId) {
    projectId = projectId.projectId;
    const obj = DispatcherDefault;
    const obj2 = { type: "CONJURE_CHAT_SIDE_REPLY", projectId, id: id.id, inReplyTo: id.in_reply_to, content: id.content, timestamp: id.ts, attachments: id.attachments };
    obj.dispatch(obj2);
  },
  source_checkpoint(turnId, projectId) {
    projectId = projectId.projectId;
    const obj = DispatcherDefault;
    const obj2 = { type: "CONJURE_CHAT_SOURCE_CHECKPOINT", projectId, turnId: turnId.turn_id, sourceSha: turnId.source_sha };
    obj.dispatch(obj2);
  },
  turn_notification(body, projectId) {
    projectId = projectId.projectId;
    const obj = DispatcherDefault;
    const obj2 = { type: "CONJURE_TURN_NOTIFICATION", projectId, body: body.summary, nonce: body.nonce };
    obj.dispatch(obj2);
  },
  turn_released(turnId, projectId) {
    projectId = projectId.projectId;
    const obj = DispatcherDefault;
    const obj2 = { type: "CONJURE_CHAT_TURN_RELEASED", projectId, turnId: turnId.turn_id };
    obj.dispatch(obj2);
  },
  provisional_todo(turnId, projectId) {
    projectId = projectId.projectId;
    const obj = DispatcherDefault;
    const obj2 = { type: "CONJURE_CHAT_PROVISIONAL_TODO", projectId, turnId: turnId.turn_id, text: turnId.text };
    obj.dispatch(obj2);
  }
};
let obj2 = {
  reaction(message_id, projectId) {
    projectId = projectId.projectId;
    const obj = conjureAgentReaction;
    const result = obj.agentReactionFromStep(message_id);
    const tmp3 = null != message_id.message_id && null != result;
    if (tmp3) {
      obj3 = { type: "CONJURE_CHAT_MESSAGE_REACTION", projectId, id: message_id.message_id, reaction: result };
      const obj2 = DispatcherDefault;
      obj2.dispatch(obj3);
    }
  },
  reply(message, projectId) {
    let obj2;
    projectId = projectId.projectId;
    let str = message.message;
    if (str == null) {
      str = "";
    }
    if ("" !== str) {
      const obj = { type: "CONJURE_CHAT_TURN_PATCH", projectId, turnId: message.turn_id, patch: obj2 };
      obj2 = { content: str, kind: "message" };
      obj5 = DispatcherDefault;
      obj5.dispatch(obj);
    } else {
      const intl = intl2.intl;
      const stringResult = intl.string(_modDef4499["913RMa"]);
      let tmp = obj4;
      const tmp13 = importDefault;
      if (obj4 === undefined) {
        tmp = obj3;
      }
      obj3 = { type: "CONJURE_CHAT_STEP_APPEND", projectId, step: obj4 };
      obj4 = { type: "step", kind: "terminal_error", message: stringResult };
      const tmp13Result = tmp13(572);
      tmp13Result.dispatch(obj3);
      const obj6 = { message: stringResult };
      const trackConjureErrored = tmp11(11065).trackConjureErrored;
      ConjureAnalytics;
      const merged = Object.assign(tmp);
      trackConjureErrored(projectId, obj6);
    }
  },
  thinking_lifecycle(arg0, projectId) {
    let elapsed_ms;
    let obj2;
    let phase;
    let seq;
    let session;
    let text;
    let ticks;
    ({ phase, session, seq, ticks, elapsed_ms, text } = arg0);
    let tmp = null != phase;
    projectId = projectId.projectId;
    if (tmp) {
      tmp = null != seq;
    }
    if (tmp) {
      tmp = null != session;
    }
    if (tmp) {
      const obj = { type: "CONJURE_CHAT_THINKING_SET", projectId, activity: obj2 };
      obj2 = { phase, session, seq, ticks, elapsedMs: elapsed_ms, text };
      const dispatch = DispatcherDefault.dispatch;
      DispatcherDefault;
      if (ticks == null) {
        ticks = 0;
      }
      if (elapsed_ms == null) {
        elapsed_ms = 0;
      }
      if (text == null) {
        text = "";
      }
      dispatch(obj);
    }
  },
  compaction(phase, projectId) {
    let tmp = "start" !== phase.phase;
    projectId = projectId.projectId;
    if (tmp) {
      tmp = "end" !== phase.phase;
    }
    if (!tmp) {
      const obj2 = { type: "CONJURE_CHAT_COMPACTING_SET", projectId, compacting: "start" === phase.phase };
      const obj = DispatcherDefault;
      obj.dispatch(obj2);
    }
  },
  retry(phase, projectId) {
    let obj2;
    let seq;
    let turn_id;
    projectId = projectId.projectId;
    ({ turn_id, seq } = phase);
    if ("start" === phase.phase) {
      if (null != phase.attempt) {
        let num = phase.backoff_ms;
        if (num == null) {
          num = 0;
        }
        const obj = { type: "CONJURE_CHAT_RETRY_SET", projectId, retry: obj2, turnId: turn_id, seq };
        const _performance = performance;
        obj2 = { attempt: phase.attempt, backoffMs: num, retryAt: performance.now() + num, turnId: turn_id, seq };
        const dispatch = DispatcherDefault.dispatch;
        DispatcherDefault;
        dispatch(obj);
      }
    }
    if ("end" === phase.phase) {
      obj4 = { type: "CONJURE_CHAT_RETRY_SET", projectId, retry: null, turnId: turn_id, seq };
      obj3 = DispatcherDefault;
      obj3.dispatch(obj4);
    }
  },
  saving(handleRoleSelectionChange, projectId) {
    let tmp = "start" !== handleRoleSelectionChange.phase;
    projectId = projectId.projectId;
    if (tmp) {
      tmp = "end" !== handleRoleSelectionChange.phase;
    }
    if (!tmp) {
      const obj2 = { type: "CONJURE_CHAT_SAVING_SET", projectId, saving: "start" === handleRoleSelectionChange.phase };
      const obj = DispatcherDefault;
      obj.dispatch(obj2);
    }
  },
  todos(turn_id, projectId) {
    projectId = projectId.projectId;
    let items = turn_id.items;
    if (items == null) {
      items = [];
    }
    if (items.length > 0) {
      const obj2 = { type: "CONJURE_CHAT_TURN_PATCH", projectId, turnId: turn_id.turn_id, patch: obj3 };
      obj3 = { todos: items };
      const obj = DispatcherDefault;
      obj.dispatch(obj2);
      obj5 = { type: "CONJURE_CHAT_STEP_APPEND", projectId, turnId: turn_id.turn_id, step: turn_id };
      obj4 = DispatcherDefault;
      obj4.dispatch(obj5);
    }
  },
  plan_proposed(proposal, projectId) {
    let obj2;
    projectId = projectId.projectId;
    if (null != proposal.proposal) {
      const obj = { type: "CONJURE_CHAT_TURN_PATCH", projectId, turnId: proposal.turn_id, patch: obj2 };
      obj2 = { proposal: proposal.proposal, kind: "proposal" };
      obj5 = DispatcherDefault;
      obj5.dispatch(obj);
    } else {
      const intl = intl2.intl;
      const stringResult = intl.string(_modDef4499["0+RUWx"]);
      let tmp = obj4;
      const tmp13 = importDefault;
      if (obj4 === undefined) {
        tmp = obj3;
      }
      obj3 = { type: "CONJURE_CHAT_STEP_APPEND", projectId, step: obj4 };
      obj4 = { type: "step", kind: "terminal_error", message: stringResult };
      const tmp13Result = tmp13(572);
      tmp13Result.dispatch(obj3);
      const obj6 = { message: stringResult };
      const trackConjureErrored = tmp11(11065).trackConjureErrored;
      ConjureAnalytics;
      const merged = Object.assign(tmp);
      trackConjureErrored(projectId, obj6);
    }
  },
  ideas(ideas, projectId) {
    let tmp = null != ideas.ideas;
    projectId = projectId.projectId;
    if (tmp) {
      tmp = ideas.ideas.length > 0;
    }
    if (tmp) {
      const obj2 = { type: "CONJURE_CHAT_TURN_PATCH", projectId, turnId: ideas.turn_id, patch: obj3 };
      obj3 = { ideas: ideas.ideas };
      const obj = DispatcherDefault;
      obj.dispatch(obj2);
    }
  },
  restore_proposal(restore_proposal, arg1) {
    if (null != restore_proposal.restore_proposal) {
      const obj2 = { type: "CONJURE_CHAT_TURN_PATCH", projectId: tmp, turnId: restore_proposal.turn_id, patch: obj3 };
      obj3 = { restoreProposal: restore_proposal.restore_proposal };
      const obj = DispatcherDefault;
      obj.dispatch(obj2);
    }
  },
  server_change(server_change, arg1) {
    if (null != server_change.server_change) {
      const obj2 = { type: "CONJURE_CHAT_TURN_PATCH", projectId: tmp, turnId: server_change.turn_id, patch: obj3 };
      obj3 = { serverChange: server_change.server_change };
      const obj = DispatcherDefault;
      obj.dispatch(obj2);
    }
  },
  discord_access_request(discord_access_request, arg1) {
    if (null != discord_access_request.discord_access_request) {
      const obj2 = { type: "CONJURE_CHAT_TURN_PATCH", projectId: tmp, turnId: discord_access_request.turn_id, patch: obj3 };
      obj3 = { discordAccessRequest: discord_access_request.discord_access_request };
      const obj = DispatcherDefault;
      obj.dispatch(obj2);
    }
  },
  publish_schedule_proposal(publish_schedule_proposal, arg1) {
    if (null != publish_schedule_proposal.publish_schedule_proposal) {
      const obj2 = { type: "CONJURE_CHAT_TURN_PATCH", projectId: tmp, turnId: publish_schedule_proposal.turn_id, patch: obj3 };
      obj3 = { publishScheduleProposal: publish_schedule_proposal.publish_schedule_proposal };
      const obj = DispatcherDefault;
      obj.dispatch(obj2);
    }
  },
  clarification(onSubmit, arg1) {
    let obj2;
    let tmp = null != onSubmit.clarification;
    const projectId = arg1.projectId;
    if (tmp) {
      const questions = onSubmit.clarification.questions;
      let num;
      if (questions != null) {
        num = questions.length;
      }
      if (num == null) {
        num = 0;
      }
      tmp = num > 0;
    }
    if (tmp) {
      const obj = { type: "CONJURE_CHAT_TURN_PATCH", projectId, turnId: onSubmit.turn_id, patch: obj2 };
      obj2 = { clarification: onSubmit.clarification };
      const dispatch = DispatcherDefault.dispatch;
      DispatcherDefault;
      if (null != onSubmit.ts) {
        obj4 = { clarificationAt: onSubmit.ts };
        obj3 = { clarificationAt: onSubmit.ts };
      } else {
        obj4 = {};
      }
      const merged = Object.assign(obj4);
      dispatch(obj);
    }
  },
  attachment(c2, arg1) {
    let tmp = null != c2.attachments;
    const projectId = arg1.projectId;
    if (tmp) {
      tmp = c2.attachments.length > 0;
    }
    if (tmp) {
      const obj2 = { type: "CONJURE_CHAT_TURN_PATCH", projectId, turnId: c2.turn_id, patch: obj3 };
      obj3 = { attachments: c2.attachments };
      const obj = DispatcherDefault;
      obj.dispatch(obj2);
    }
  },
  collect_secrets(fields, projectId) {
    let obj7;
    fields = fields.fields;
    projectId = projectId.projectId;
    if (fields == null) {
      fields = [];
    }
    if (fields.length > 0) {
      const obj2 = { type: "CONJURE_CHAT_TURN_PATCH", projectId, turnId: fields.turn_id, patch: obj3 };
      obj3 = { secretRequest: obj7 };
      obj7 = { request_id: fields.request_id, fields, note: null, copy_values: null };
      ({ note: obj4.note, copy_values: obj4.copy_values } = fields);
      const obj = DispatcherDefault;
      obj.dispatch(obj2);
    }
  },
  collect_settings(keys, projectId) {
    projectId = projectId.projectId;
    const obj2 = { type: "CONJURE_CHAT_TURN_PATCH", projectId, turnId: keys.turn_id, patch: obj3 };
    obj3 = { settingsRequest: { keys: keys.keys, note: keys.note } };
    const obj = DispatcherDefault;
    obj.dispatch(obj2);
  },
  awaiting_user(action, arg1) {
    if ("secrets" === action.action) {
      const obj2 = { type: "CONJURE_CHAT_TURN_PATCH", projectId: tmp, turnId: action.turn_id, patch: obj3 };
      obj3 = { awaitingUser: obj4 };
      obj4 = { action: action.action };
      const obj = DispatcherDefault;
      obj.dispatch(obj2);
    }
  },
  intake(intake, projectId) {
    let tmp = null != intake.intake;
    projectId = projectId.projectId;
    if (tmp) {
      const questions = intake.intake.questions;
      let num;
      if (questions != null) {
        num = questions.length;
      }
      if (num == null) {
        num = 0;
      }
      tmp = num > 0;
    }
    if (tmp) {
      const obj2 = { type: "CONJURE_CHAT_TURN_PATCH", projectId, turnId: intake.turn_id, patch: obj3 };
      obj3 = { intake: intake.intake };
      const obj = DispatcherDefault;
      obj.dispatch(obj2);
    }
  },
  usage(turn, projectId) {
    let tmp = null != turn.turn;
    projectId = projectId.projectId;
    if (tmp) {
      tmp = null != turn.project;
    }
    if (tmp) {
      obj3 = { type: "CONJURE_CHAT_USAGE_SET", projectId, turn: null, project: null };
      ({ turn: obj2.turn, project: obj2.project } = turn);
      const obj = DispatcherDefault;
      obj.dispatch(obj3);
    }
  },
  build_error: appendFailureStep,
  healthcheck_failed: appendFailureStep,
  error: appendFailureStep
};
let obj3 = { location: "connection", code: ConjureAnalytics.ConjureErrorCodes.SEND_FAILED };
let obj4 = { location: "agent", code: ConjureAnalytics.ConjureErrorCodes.AGENT_ERROR };
let obj5 = { build_error: obj6, healthcheck_failed: obj7, error: { location: "agent", code: ConjureAnalytics.ConjureErrorCodes.AGENT_ERROR } };
obj6 = { location: "build", code: ConjureAnalytics.ConjureErrorCodes.BUILD_FAILED };
obj7 = { location: "healthcheck", code: ConjureAnalytics.ConjureErrorCodes.HEALTHCHECK_FAILED };
let closure_6 = { received: true, steered: true, queued: true, restarting: true, answered: true };
({ location: "agent", code: ConjureAnalytics.ConjureErrorCodes.AGENT_ERROR });
let result = size.fileFinishedImporting("modules/conjure/chat/conjureChatConnection.tsx");

export const chatFrameHandlers = obj;
export const chatStepHandlers = obj2;
export function sendFailedStep(projectId, message) {
  let tmp = arg2;
  if (arg2 === undefined) {
    tmp = obj3;
  }
  const obj = DispatcherDefault;
  const obj2 = { type: "CONJURE_CHAT_STEP_APPEND", projectId, step: { type: "step", kind: "terminal_error", message } };
  obj.dispatch(obj2);
  obj3 = { message };
  const trackConjureErrored = ConjureAnalytics.trackConjureErrored;
  ConjureAnalytics;
  const merged = Object.assign(tmp);
  trackConjureErrored(projectId, obj3);
}
export function appendTurnStep(projectId, turnId) {
  const obj = DispatcherDefault;
  const obj2 = { type: "CONJURE_CHAT_STEP_APPEND", projectId, turnId: turnId.turn_id, step: turnId };
  obj.dispatch(obj2);
}
export function sendQueuedMessageAction(projectId, arg1, arg2) {
  try {
    const obj = conjureProjectSockets;
    const conjureSocket = obj.getConjureSocket(projectId);
    const obj2 = conjureSocket;
    if (null == conjureSocket) {
      const _Error = Error;
      const self = this;
      const self2 = this;
      const error = new Error("Not connected");
      throw error;
    } else {
      const result = obj2.sendQueuedMessageAction(arg2, arg1);
    }
  } catch (err) {
  }
}
