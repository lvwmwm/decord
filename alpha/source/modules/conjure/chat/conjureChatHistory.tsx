// Module ID: 7981
// Function ID: 7982
// Name: conjureChatHistory
// Dependencies: [32, 7980, 7982, 11, 2]
// Exports: messagesFromHistory

// Module 7981 (conjureChatHistory)
import SnowflakeUtilsDefault from "SnowflakeUtils" /* 11 */;
import conjureStepTimeline from "conjureStepTimeline" /* 7980 */;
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
    let items;
    let items1;
    let items3;
    let num;
    let obj6;
    let obj8;
    let tmp45;
    let tmp46;
    let tmp5;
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
          let created_at1;
          if (null != created_at.steered_after_seq) {
            created_at1 = created_at.created_at;
          } else {
            created_at1 = created_at.steered_at;
            if (created_at1 == null) {
              created_at1 = null;
            }
          }
          tmp2 = created_at1;
        }
      }
      return tmp2;
    }
    function stepsAroundCuts(steps, sorted) {
      let afterSeq;
      let at;
      let tmp7;
      let tmp8;
      if (null == steps) {
        return null;
      } else {
        const items = [[]];
        HermesBuiltin.arraySpread(items, sorted.map(() => []), 1);
        num = 0;
        const obj2 = created_at(sorted[2]);
        const segmentOf = obj2.scanTurnColumn(steps).segmentOf;
        const entries = steps.entries();
        const obj3 = entries[Symbol.iterator]();
        while (obj3 !== undefined) {
          let tmp6 = closure_3(tmp3, 2);
          [tmp7, tmp8] = tmp6;
          if (num < sorted.length) {
            while (true) {
              ({ afterSeq, at } = sorted[num]);
              if (null != afterSeq) {
                if (null != tmp8.turn_seq) {
                  let sum = num + 1;
                  num = sum;
                }
              }
              if (null == tmp8.ts) {
                break;
              }
            }
            obj3.return();
            return null;
          }
          let tmp22 = segmentOf[tmp7];
          if (num > 0) {
            if (tmp22 > 0) {
              if (null == tmp8.segment) {
                let obj = { segment: tmp22 };
                let merged = Object.assign(tmp8);
                let tmp28 = obj;
                let tmp25Result = tmp25(tmp28);
                continue;
              }
            }
          }
          tmp28 = tmp8;
        }
        return items;
      }
    }
    let tmp2 = created_at;
    const tmp3 = c4;
    let tmp6 = num[c4];
    if ("side_reply" === created_at[c4].kind) {
      if (null != created_at[c4].in_reply_to) {
        const diff = tmp3 - 1;
        let id1;
        if (tmp2[diff] != null) {
          id1 = tmp83.id;
        }
        if (id1 === created_at[c4].in_reply_to) {
          const steered_after_seq = tmp2[diff].steered_after_seq;
          if (null == steered_after_seq) {
            let obj = { indices: items, at: tmp5[diff].created_at };
            items = [diff];
            closure_3.push(obj);
          }
          let obj2 = { indices: items1, at: tmp6.created_at, afterSeq: steered_after_seq };
          items1 = [tmp3];
          closure_3.push(obj2);
          return 0;
        }
      }
      let tmp85 = tmp3;
      if (tmp3 > 0) {
        const diff1 = tmp3 - 1;
        tmp85 = tmp3;
        if ("user" === tmp2[diff1].role) {
          tmp85 = tmp3;
          if (null == tmp2[diff1].steered_at) {
            let tmp86 = tmp3;
            tmp85 = tmp3;
            if (null == tmp2[diff1].steered_after_seq) {
              const diff2 = tmp86 - 1;
              tmp85 = diff2;
              while (0 < diff2) {
                let tmp88 = created_at;
                let diff3 = diff2 - 1;
                tmp85 = diff2;
                if ("user" !== created_at[diff3].role) {
                  break;
                } else {
                  tmp85 = diff2;
                  if (null != tmp88[diff3].steered_at) {
                    break;
                  } else {
                    tmp86 = diff2;
                    tmp85 = diff2;
                    if (null != tmp88[diff3].steered_after_seq) {
                      break;
                    }
                  }
                }
              }
            }
          }
        }
      }
      const items2 = [];
      let sum = tmp85;
      if (tmp85 <= c4) {
        do {
          let arr3 = items2.push(sum);
          sum = sum + 1;
        } while (sum <= c4);
      }
      const created_at3 = num[tmp85].created_at;
      const _Number = Number;
      if (Number.isFinite(created_at3)) {
        const obj4 = { indices: items2, at: created_at3, afterSeq: created_at[tmp85].steered_after_seq };
        closure_3.push(obj4);
      }
      return 0;
    } else {
      const tmp103 = interruptionAt(created_at[c4], tmp6);
      if (null != tmp103) {
        const obj5 = { indices: items3, at: tmp103, afterSeq: created_at[c4].steered_after_seq };
        items3 = [tmp3];
        closure_3.push(obj5);
        return 0;
      } else {
        let num5;
        const id2 = tmp6.id;
        const startsWithResult = id2.startsWith(length);
        let tmp7;
        const arr13 = length;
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
                tmp7 = turn_id;
              }
            }
          }
        }
        if (!startsWithResult) {
          if (null == tmp7) {
            return 0;
          }
        }
        let substr = tmp7;
        if (tmp7 == null) {
          const id3 = tmp6.id;
          substr = id3.slice(arr13.length);
        }
        if (null != tmp7) {
          let tmp12 = snowflakeTimeOf;
          let created_at2 = snowflakeTimeOf(tmp7);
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
            created_at2 = tmp6.created_at;
          }
          created_at = created_at2;
        } else {
          created_at = tmp6.created_at;
        }
        num = Infinity;
        if (null == tmp7) {
          let num2 = tmp6.settled_at;
          if (num2 == null) {
            num2 = -Infinity;
          }
          num = num2;
        }
        let tmp15 = closure_3;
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
              const obj = { indices: found, at: (0)[found[0]].created_at };
              const merged = Object.assign(indices);
              tmp = obj;
            }
            return tmp;
          }
        });
        const found1 = mapped.filter((afterSeq) => {
          let tmp2;
          if (null != afterSeq.afterSeq) {
            tmp2 = created_at <= afterSeq.at && afterSeq.at <= num;
            const tmp5 = created_at <= afterSeq.at && afterSeq.at <= num;
          } else {
            tmp2 = created_at < afterSeq.at && afterSeq.at < num;
          }
          return tmp2;
        });
        closure_3 = [];
        const items4 = [];
        let tmp16 = items4;
        let tmp17 = found1;
        HermesBuiltin.arraySpread(items4, found1, 0);
        const sorted = items4.sort((arg0, arg1) => num[arg0.indices[0]].created_at - num[arg1.indices[0]].created_at);
        for (let num5 = 1; num5 < sorted.length; num5 = num5 + 1) {
          let tmp19 = sorted[num5];
          let tmp20 = sorted[num5 - 1];
          let tmp21 = created_at;
          let tmp22 = "side_reply" === created_at[tmp19.indices[0]].kind;
          let tmp23 = num5;
          if (tmp22) {
            tmp22 = null != tmp19.afterSeq;
          }
          if (tmp22) {
            tmp22 = null != tmp20.afterSeq;
          }
          if (tmp22) {
            tmp22 = tmp19.afterSeq < tmp20.afterSeq;
          }
          if (tmp22) {
            let obj7 = { afterSeq: tmp20.afterSeq };
            let tmp24 = obj7;
            let tmp25 = tmp19;
            let merged = Object.assign(tmp19);
            sorted[num5] = obj7;
          }
        }
        let diff4 = sorted.length - 2;
        if (0 <= diff4) {
          while (true) {
            let tmp28 = sorted[diff4 + 1];
            let tmp29 = sorted[diff4];
            let tmp30 = diff4;
            if (null != tmp29.afterSeq) {
              if (null != tmp28.afterSeq) {
                let tmp31 = tmp29.afterSeq > tmp28.afterSeq;
                if (tmp31) {
                  let obj9 = {};
                  let tmp32 = obj9;
                  let merged1 = Object.assign(tmp29);
                  ({ at: obj3.at, afterSeq: obj3.afterSeq } = tmp28);
                  sorted[diff4] = obj9;
                }
                diff4 = diff4 - 1;
                if (0 > diff4) {
                  break;
                }
              }
            }
            tmp31 = tmp29.at > tmp28.at;
          }
        }
        let tmp35 = null;
        if (0 !== sorted.length) {
          tmp35 = stepsAroundCuts(tmp4.steps, sorted);
        }
        if (null != tmp35) {
          if (found1.every((item, index) => item === sorted[index])) {
            const substr1 = tmp35.slice(0, -1);
          }
          let at = created_at;
          let entries = sorted.entries();
          const tmp38 = entries[Symbol.iterator]();
          while (tmp38 !== undefined) {
            let id;
            let tmp59;
            let tmp44 = closure_3(tmp41, 2);
            [tmp45, tmp46] = tmp44;
            if (startsWithResult) {
              id = tmp6.id;
            } else {
              let _HermesInternal = HermesInternal;
              id = "" + length + substr;
            }
            let _HermesInternal2 = HermesInternal;
            let combined = "" + id + ":" + tmp45;
            let obj10 = { id: combined, render_id: combined, role: "assistant", content: "", turn_id: substr, steps: obj6.replayTimeline(tmp35[tmp45]), created_at: at, continued: true, finished_at: tmp46.at };
            obj6 = found(map[1]);
            let indices = found1[tmp45].indices;
            let arr6 = indices;
            let indices1 = tmp46.indices;
            let tmp55 = obj10;
            let mapped1 = indices1.map((item) => num[item]);
            set = sorted.set;
            let first1 = indices[0];
            if (tmp35[tmp45].length > 0) {
              let items5 = [tmp55];
              let arraySpreadResult2 = HermesBuiltin.arraySpread(items5, mapped1, 1);
              tmp59 = items5;
            } else {
              tmp59 = mapped1;
            }
            let result = set(first1, tmp59);
            let substr2 = arr6.slice(1);
            for (const item10179 of substr2) {
              let result1 = sorted.set(item10179, []);
              continue;
            }
            at = tmp46.at;
            continue;
          }
          const obj11 = { turn_id: substr, steps: obj8.replayTimeline(tmp35[sorted.length]), created_at: at };
          const merged2 = Object.assign(tmp6);
          num[c4] = obj11;
          obj8 = found(map[1]);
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
