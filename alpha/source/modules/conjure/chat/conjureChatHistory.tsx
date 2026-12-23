// Module ID: 7978
// Function ID: 7979
// Name: conjureChatHistory
// Dependencies: [32, 7977, 11, 2]
// Exports: messagesFromHistory

// Module 7978 (conjureChatHistory)
import SnowflakeUtilsDefault from "SnowflakeUtils" /* 11 */;
import conjureStepTimeline from "conjureStepTimeline" /* 7977 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import size from "module_2" /* 2 */;

let length, map, set;

function newMessage(assistant, content, arg2) {
  let id;
  let inReplyTo;
  let obj4;
  let obj6;
  let obj8;
  let parsed;
  let ts;
  let turnId;
  let userId;
  let obj = arg2;
  if (arg2 === undefined) {
    obj = {};
  }
  ({ ts, id, userId, turnId, inReplyTo } = obj);
  const attachments = obj.attachments;
  if (id == null) {
    const sum = c7 + 1;
    c7 = sum;
    id = `m${tmp2}`;
  }
  const obj2 = { id, render_id: id, role: assistant, content, steps: [], created_at: parsed, attachments };
  if (null != userId) {
    obj4 = { user_id: userId };
    const obj3 = { user_id: userId };
  } else {
    obj4 = {};
  }
  const merged = Object.assign(obj4);
  if (null != turnId) {
    obj6 = { turn_id: turnId };
    const obj5 = { turn_id: turnId };
  } else {
    obj6 = {};
  }
  const merged1 = Object.assign(obj6);
  if (null != inReplyTo) {
    obj8 = { in_reply_to: inReplyTo };
    const obj7 = { in_reply_to: inReplyTo };
  } else {
    obj8 = {};
  }
  const merged2 = Object.assign(obj8);
  if (null != ts) {
    const _Date2 = Date;
    parsed = Date.parse(ts);
  } else {
    const _Date = Date;
    parsed = Date.now();
  }
  return obj2;
}
function newMessageFromHistory(ts) {
  let obj = { ts: ts.ts, id: ts.id, userId: ts.user_id, attachments: ts.attachments, inReplyTo: ts.in_reply_to };
  const tmp = newMessage(ts.role, ts.content, obj);
  const tmp2 = snowflakeTimeOf(ts.id);
  let tmp3 = null == tmp2;
  if (!tmp3) {
    tmp3 = "assistant" !== ts.role && null != ts.ts;
  }
  if (!tmp3) {
    tmp.created_at = tmp2;
  }
  if ("assistant" === ts.role) {
    if (null != ts.ts) {
      const _Date = Date;
      const parsed = Date.parse(ts.ts);
      const _Number = Number;
      if (Number.isFinite(parsed)) {
        tmp.settled_at = parsed;
      }
    }
  }
  const tmp7 = null != ts.kind && "context_boundary" !== ts.kind;
  if (tmp7) {
    tmp.kind = ts.kind;
  }
  if ("interrupted" === ts.kind) {
    tmp.interrupted = true;
    tmp.content = "";
    tmp.finished = true;
  }
  if (null != ts.proposal) {
    tmp.proposal = ts.proposal;
  }
  const tmp8 = null != ts.ideas && ts.ideas.length > 0;
  if (tmp8) {
    tmp.ideas = ts.ideas;
  }
  if (null != ts.publish_cta) {
    tmp.publishCta = ts.publish_cta;
  }
  if (null != ts.publish_notice) {
    tmp.publishNotice = ts.publish_notice;
  }
  if (null != ts.project_event) {
    tmp.projectEvent = ts.project_event;
  }
  const tmp9 = null != ts.clarification && ts.clarification.questions.length > 0;
  if (tmp9) {
    tmp.clarification = ts.clarification;
  }
  if (null != ts.restore_proposal) {
    tmp.restoreProposal = ts.restore_proposal;
  }
  if (null != ts.publish_schedule_proposal) {
    tmp.publishScheduleProposal = ts.publish_schedule_proposal;
  }
  if (null != ts.app_build_request) {
    tmp.appBuildRequest = ts.app_build_request;
  }
  if (null != ts.server_change) {
    tmp.serverChange = ts.server_change;
  }
  if (null != ts.discord_access_request) {
    tmp.discordAccessRequest = ts.discord_access_request;
  }
  if (null != ts.source_sha) {
    tmp.sourceSha = ts.source_sha;
  }
  const tmp10 = null == ts.steps && null == ts.events && null != ts.todos && ts.todos.length > 0;
  if (tmp10) {
    tmp.todos = ts.todos;
  }
  if (null != ts.steps) {
    const obj2 = conjureStepTimeline;
    tmp.steps = obj2.replayTimeline(ts.steps);
  } else if (null != ts.events) {
    const events = ts.events;
    tmp.steps = events.flatMap((type) => {
      let items1;
      if ("todos" === type.type) {
        const items = [{ type: "step", kind: "todos", items: type.items }];
        items1 = items;
        const obj = { type: "step", kind: "todos", items: type.items };
      } else {
        items1 = [];
      }
      return items1;
    });
  }
  const tmp13 = null != ts.secret_request && ts.secret_request.fields.length > 0;
  if (tmp13) {
    tmp.secretRequest = ts.secret_request;
  }
  if (ts.setup_request_canceled) {
    tmp.setupRequestCanceled = true;
  }
  if (null != ts.settings_request) {
    tmp.settingsRequest = ts.settings_request;
  }
  const tmp14 = null != ts.intake && ts.intake.questions.length > 0;
  if (tmp14) {
    tmp.intake = ts.intake;
  }
  let steps = ts.steps;
  if (steps == null) {
    steps = [];
  }
  const iter = steps[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp16 = nextResult;
    let tmp17 = "publish_schedule_proposal" === nextResult.kind;
    if (tmp17) {
      tmp17 = null != tmp16.publish_schedule_proposal;
    }
    if (tmp17) {
      tmp.publishScheduleProposal = tmp16.publish_schedule_proposal;
    }
    let tmp21 = "awaiting_user" === tmp16.kind;
    if (tmp21) {
      tmp21 = "secrets" === tmp16.action;
    }
    if (tmp21) {
      let obj3 = { action: tmp16.action };
      tmp.awaitingUser = obj3;
    }
    continue;
  }
  return tmp;
}
function snowflakeTimeOf(id) {
  let startsWithResult;
  if (id != null) {
    startsWithResult = id.startsWith(length);
  }
  let substr = id;
  if (true === startsWithResult) {
    substr = id.slice(length.length);
  }
  let extractTimestampResult = null;
  if (null != substr) {
    extractTimestampResult = null;
    const obj = SnowflakeUtilsDefault;
    const tmp6 = importDefault;
    if (obj.isProbablyAValidSnowflake(substr)) {
      const tmp6Result = tmp6(11);
      extractTimestampResult = tmp6Result.extractTimestamp(substr);
    }
  }
  return extractTimestampResult;
}
let c6 = "turn:";
let c7 = 0;
let result = size.fileFinishedImporting("modules/conjure/chat/conjureChatHistory.tsx");

export { newMessage };
export { newMessageFromHistory };
export function messagesFromHistory(entries) {
  let sum;
  function _loop() {
    let created_at;
    let items1;
    let num;
    let obj4;
    let obj6;
    let tmp29;
    let tmp30;
    function interruptionAt(created_at, created_at2) {
      let tmp2;
      if ("publish_notice" === created_at.kind) {
        created_at = null;
        if (null != created_at.ts) {
          created_at = created_at.created_at;
        }
        tmp2 = created_at;
      } else {
        tmp2 = null;
        if ("user" === created_at.role) {
          let steered_at = created_at.steered_at;
          if (steered_at == null) {
            steered_at = null;
          }
          tmp2 = steered_at;
        }
      }
      return tmp2;
    }
    function stepsAroundTimes(steps, arr) {
      if (null == steps) {
        return null;
      } else {
        const items = [[]];
        HermesBuiltin.arraySpread(items, arr.map(() => []), 1);
        num = 0;
        const iter = steps[Symbol.iterator]();
        const nextResult = iter.next();
        while (iter !== undefined) {
          let tmp5 = nextResult;
          if (null == nextResult.ts) {
            iter.return();
            return null;
          } else {
            if (num < arr.length) {
              if (arr[num] <= tmp5.ts) {
                let sum = num + 1;
                num = sum;
                while (sum < arr.length) {
                  if (arr[num] > tmp5.ts) {
                    break;
                  }
                }
              }
            }
            arr = items[num];
            let arr2 = arr.push(tmp5);
            continue;
          }
        }
        return items;
      }
    }
    let tmp2 = created_at;
    let tmp5 = num[c4];
    if ("side_reply" === created_at[c4].kind) {
      let tmp65 = tmp3;
      if (c4 > 0) {
        const diff = tmp3 - 1;
        tmp65 = tmp3;
        if ("user" === tmp2[diff].role) {
          let tmp68 = tmp3;
          tmp65 = tmp3;
          if (null == tmp2[diff].steered_at) {
            const diff1 = tmp68 - 1;
            tmp65 = diff1;
            while (0 < diff1) {
              let diff2 = diff1 - 1;
              tmp65 = diff1;
              if ("user" !== created_at[diff2].role) {
                break;
              } else {
                tmp68 = diff1;
                tmp65 = diff1;
                if (null != tmp70[diff2].steered_at) {
                  break;
                }
              }
            }
          }
        }
      }
      let items = [];
      let sum = tmp65;
      if (tmp65 <= c4) {
        do {
          let arr = items.push(sum);
          sum = sum + 1;
        } while (sum <= c4);
      }
      const created_at3 = num[tmp65].created_at;
      const _Number = Number;
      if (Number.isFinite(created_at3)) {
        let obj = { indices: items, at: created_at3 };
        let arr2 = closure_3.push(obj);
      }
      return 0;
    } else {
      const tmp80 = interruptionAt(created_at[c4], tmp5);
      if (null != tmp80) {
        const obj2 = { indices: items1, at: tmp80 };
        items1 = [tmp3];
        closure_3.push(obj2);
        return 0;
      } else {
        const id2 = tmp5.id;
        const startsWithResult = id2.startsWith(length);
        let tmp6;
        const arr11 = length;
        if (!startsWithResult) {
          if ("assistant" === created_at[c4].role) {
            if (null == created_at[c4].ts) {
              if (null == created_at[c4].kind) {
                const steps1 = tmp4.steps;
                let turn_id;
                if (steps1 != null) {
                  found = steps1.find((turn_id) => null != turn_id.turn_id);
                  if (found != null) {
                    turn_id = found.turn_id;
                  }
                }
                tmp6 = turn_id;
              }
            }
          }
        }
        if (!startsWithResult) {
          if (null == tmp6) {
            return 0;
          }
        }
        let substr = tmp6;
        if (tmp6 == null) {
          const id1 = tmp5.id;
          substr = id1.slice(arr11.length);
        }
        if (null != tmp6) {
          let tmp11 = snowflakeTimeOf;
          let created_at2 = snowflakeTimeOf(tmp6);
          if (created_at2 == null) {
            const steps = tmp4.steps;
            let ts;
            if (steps != null) {
              const first = steps[0];
              if (first != null) {
                ts = first.ts;
              }
            }
            created_at2 = ts;
          }
          if (created_at2 == null) {
            created_at2 = tmp5.created_at;
          }
          created_at = created_at2;
        } else {
          created_at = tmp5.created_at;
        }
        num = Infinity;
        if (null == tmp6) {
          let num2 = tmp5.settled_at;
          if (num2 == null) {
            num2 = -Infinity;
          }
          num = num2;
        }
        let tmp14 = closure_3;
        mapped = closure_3.map((indices) => {
          if (indices.indices.length <= 1) {
            return indices;
          } else {
            indices = indices.indices;
            found = indices.filter((item) => {
              indices = indices.indices;
              const tmp = item === indices.at(-1) || mapped[item].created_at > created_at;
              return tmp;
            });
            let tmp = indices;
            if (0 !== found.length) {
              tmp = { indices: found, at: (0)[found[0]].created_at };
              const obj = { indices: found, at: (0)[found[0]].created_at };
            }
            return tmp;
          }
        });
        const found1 = mapped.filter((item) => created_at < item.at && item.at < num);
        closure_3 = [];
        const items2 = [];
        let tmp16 = found1;
        HermesBuiltin.arraySpread(items2, found1, 0);
        const sorted = items2.sort((arg0, arg1) => arg0.at - arg1.at);
        let tmp19 = null;
        if (0 !== sorted.length) {
          tmp19 = stepsAroundTimes(tmp4.steps, tmp18);
        }
        if (null != tmp19) {
          if (found1.every((item, index) => item === sorted[index])) {
            const substr1 = tmp19.slice(0, -1);
          }
          let at = created_at;
          const entries = sorted.entries();
          const tmp22 = entries[Symbol.iterator]();
          while (tmp22 !== undefined) {
            let id;
            let tmp43;
            let tmp28 = closure_3(tmp25, 2);
            [tmp29, tmp30] = tmp28;
            if (startsWithResult) {
              id = tmp5.id;
            } else {
              let _HermesInternal = HermesInternal;
              id = "" + length + substr;
            }
            let _HermesInternal2 = HermesInternal;
            let combined = "" + id + ":" + tmp29;
            let obj3 = { id: combined, render_id: combined, role: "assistant", content: "", turn_id: substr, steps: obj4.replayTimeline(tmp19[tmp29]), created_at: at, continued: true, finished_at: tmp30.at };
            obj4 = found(map[1]);
            let indices = found1[tmp29].indices;
            let arr6 = indices;
            let indices1 = tmp30.indices;
            let tmp39 = obj3;
            let mapped1 = indices1.map((item) => num[item]);
            set = sorted.set;
            let first1 = indices[0];
            if (tmp19[tmp29].length > 0) {
              let items3 = [tmp39];
              let arraySpreadResult2 = HermesBuiltin.arraySpread(items3, mapped1, 1);
              tmp43 = items3;
            } else {
              tmp43 = mapped1;
            }
            let result = set(first1, tmp43);
            let substr2 = arr6.slice(1);
            for (const item10140 of substr2) {
              let result1 = sorted.set(item10140, []);
              continue;
            }
            at = tmp30.at;
            continue;
          }
          const obj5 = { turn_id: substr, steps: obj6.replayTimeline(tmp19[sorted.length]), created_at: at };
          const merged = Object.assign(tmp5);
          num[c4] = obj5;
          obj6 = found(map[1]);
        }
        return 0;
      }
    }
  }
  let found = entries.filter((kind) => "context_boundary" !== kind.kind);
  let mapped = found.map(newMessageFromHistory);
  map = new Map();
  let closure_3 = [];
  let c4 = 0;
  let num = 0;
  if (0 < mapped.length) {
    do {
      let tmp2 = _loop();
      sum = num + 1;
      c4 = sum;
      num = sum;
      length = mapped.length;
    } while (sum < length);
  }
  let flatMapResult = mapped;
  if (0 !== map.size) {
    flatMapResult = mapped.flatMap((item, index) => {
      let value = map.get(index);
      if (value == null) {
        const items = [item];
        value = items;
      }
      return value;
    });
  }
  return flatMapResult;
}
export const TURN_ENTRY_PREFIX = "turn:";
