// Module ID: 19746
// Function ID: 19747
// Name: ConjureRepliedMessage
// Dependencies: [7984, 1114, 4499, 7982, 7985, 2]
// Exports: canReplyToConjureMessage, conjureMessageReplyId, repliesByMessage

// Module 19746 (ConjureRepliedMessage)
import intl5 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import conjureChatTurns from "conjureChatTurns" /* 7982 */;
import conjureChatHistory from "conjureChatHistory" /* 7984 */;
import size from "module_2" /* 2 */;

let map, map1, set;

function hasDurableReplyId(id) {
  const isMatch = re3.test(id);
  const tmp2 = !isMatch && !id.startsWith("optimistic:");
  return tmp2;
}
function isUnreplyableRow(nextResult) {
  let tmp = true === nextResult.interrupted || true === nextResult.continued;
  if (!tmp) {
    let tmp2 = "side_reply" === nextResult.kind;
    if (tmp2) {
      const id = nextResult.id;
      tmp2 = !id.startsWith("at:");
    }
    tmp = tmp2;
  }
  if (!tmp) {
    tmp = "publish_notice" === nextResult.kind;
  }
  if (!tmp) {
    let tmp3 = "project_event" === nextResult.kind;
    if (tmp3) {
      const projectEvent = nextResult.projectEvent;
      let type;
      if (projectEvent != null) {
        type = projectEvent.type;
      }
      tmp3 = "upstream_update_notice" !== type || true === nextResult.projectEvent.auto_applied;
    }
    tmp = tmp3;
  }
  return tmp;
}
function conjureReplyPreviewFallback(proposal) {
  proposal = proposal.proposal;
  let summary;
  if (proposal != null) {
    summary = proposal.summary;
  }
  if (null != summary) {
    const str = proposal.proposal.summary;
    if ("" !== str.trim()) {
      const str5 = proposal.proposal.summary;
      return str5.trim();
    }
  }
  if (null != proposal.attachments) {
    if (proposal.attachments.length > 0) {
      const attachments = proposal.attachments;
      const mapped = attachments.map((name) => name.name);
      return mapped.join(", ");
    }
  }
  const projectEvent = proposal.projectEvent;
  let type;
  if (projectEvent != null) {
    type = projectEvent.type;
  }
  if ("upstream_update_notice" === type) {
    let formatToPlainStringResult1;
    const source_name = proposal.projectEvent.source_name;
    if ("template" === proposal.projectEvent.source_kind) {
      let formatToPlainStringResult;
      if (null != source_name) {
        const intl4 = intl5.intl;
        const obj2 = { source: source_name };
        formatToPlainStringResult = intl4.formatToPlainString(_modDef4499.fe4Sjl, obj2);
      } else {
        const intl3 = intl5.intl;
        formatToPlainStringResult = intl3.string(_modDef4499["8RsvL8"]);
      }
      formatToPlainStringResult1 = formatToPlainStringResult;
    } else if (null != source_name) {
      const intl2 = intl5.intl;
      const obj = { source: source_name };
      formatToPlainStringResult1 = intl2.formatToPlainString(_modDef4499["uYy/XJ"], obj);
    } else {
      const intl = intl5.intl;
      formatToPlainStringResult1 = intl.string(_modDef4499.wut0GX);
    }
    return formatToPlainStringResult1;
  }
}
function repliedMessageFromChatMessage(content, arg1) {
  let tmp;
  let str = arg1;
  if (arg1 == null) {
    str = content.content;
  }
  if ("" === str.trim()) {
    tmp = conjureReplyPreviewFallback(content);
  }
  if ("assistant" === content.role) {
    if (true !== content.continued) {
      if (null != content.turn_id) {
        let id2;
        const id = content.id;
        const tmp3 = require;
        if (!id.startsWith(conjureChatHistory.TURN_ENTRY_PREFIX)) {
          const _HermesInternal = HermesInternal;
          id2 = "" + tmp3(7984).TURN_ENTRY_PREFIX + content.turn_id;
        }
        const obj = { id: id2, role: content.role, content: str };
        if ("user" === content.role) {
          let obj5;
          let obj4;
          if (null != content.user_id) {
            obj5 = { userId: content.user_id };
            const obj2 = { userId: content.user_id };
          }
          const merged = Object.assign(obj5);
          obj.createdAt = content.created_at;
          if (null != tmp) {
            obj4 = { previewFallback: tmp };
            const obj3 = { previewFallback: tmp };
          } else {
            obj4 = {};
          }
          const merged1 = Object.assign(obj4);
          return obj;
        }
        obj5 = {};
      }
    }
  }
  id2 = content.id;
}
function repliedMessagesById(memo) {
  map = new Map();
  const iter = memo[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp2 = nextResult;
    if (!isUnreplyableRow(nextResult)) {
      let tmp6 = repliedMessageFromChatMessage(tmp2);
      let tmp7 = tmp6;
      let tmp8 = hasDurableReplyId;
      if (hasDurableReplyId(tmp6.id)) {
        let result = map.set(tmp7.id, tmp7);
        let tmp8Result = tmp2.id !== tmp7.id;
        if (tmp8Result) {
          tmp8Result = tmp8(tmp2.id);
        }
        if (tmp8Result) {
          let result1 = map.set(tmp2.id, tmp7);
        }
      }
    }
    continue;
  }
  return map;
}
const re3 = /^m\d+$/;
let result = size.fileFinishedImporting("modules/conjure/chat/ConjureRepliedMessage.tsx");

export function conjureMessageReplyId(role) {
  if ("assistant" === role.role) {
    if (true !== role.continued) {
      if (null != role.turn_id) {
        let id2;
        const id = role.id;
        const tmp2 = require;
        if (!id.startsWith(conjureChatHistory.TURN_ENTRY_PREFIX)) {
          const _HermesInternal = HermesInternal;
          id2 = "" + tmp2(7984).TURN_ENTRY_PREFIX + role.turn_id;
        }
        return id2;
      }
    }
  }
  id2 = role.id;
}
export { conjureReplyPreviewFallback };
export function canReplyToConjureMessage(message, arg1) {
  let tmp = true === message.interrupted || true === message.continued;
  if (!tmp) {
    let tmp2 = "side_reply" === message.kind;
    if (tmp2) {
      const id = message.id;
      tmp2 = !id.startsWith("at:");
    }
    tmp = tmp2;
  }
  if (!tmp) {
    tmp = "publish_notice" === message.kind;
  }
  if (!tmp) {
    let tmp3 = "project_event" === message.kind;
    if (tmp3) {
      const projectEvent = message.projectEvent;
      let type;
      if (projectEvent != null) {
        type = projectEvent.type;
      }
      tmp3 = "upstream_update_notice" !== type || true === message.projectEvent.auto_applied;
    }
    tmp = tmp3;
  }
  if (!tmp) {
    if ("assistant" === message.role) {
      if (true !== message.continued) {
        if (null != message.turn_id) {
          let id3;
          const id2 = message.id;
          const tmp8 = require;
          if (!id2.startsWith(conjureChatHistory.TURN_ENTRY_PREFIX)) {
            const _HermesInternal = HermesInternal;
            id3 = "" + tmp8(7984).TURN_ENTRY_PREFIX + message.turn_id;
          }
          const isMatch = re3.test(id3);
          const tmp13 = !isMatch && !id3.startsWith("optimistic:");
          if (tmp13) {
            let turnSettledResult;
            let str9 = arg1;
            if (arg1 == null) {
              str9 = message.content;
            }
            const trimmed = str9.trim();
            if ("user" === message.role) {
              let tmp22 = "" !== trimmed;
              if (!tmp22) {
                tmp22 = null != message.attachments && message.attachments.length > 0;
                const tmp23 = null != message.attachments && message.attachments.length > 0;
              }
              turnSettledResult = tmp22;
            } else {
              const obj = conjureChatTurns;
              turnSettledResult = obj.turnSettled(message);
              if (turnSettledResult) {
                let tmp17 = "" !== trimmed || null != message.proposal;
                if (!tmp17) {
                  tmp17 = null != message.attachments && message.attachments.length > 0;
                  const tmp18 = null != message.attachments && message.attachments.length > 0;
                }
                if (!tmp17) {
                  const projectEvent2 = message.projectEvent;
                  let type1;
                  if (projectEvent2 != null) {
                    type1 = projectEvent2.type;
                  }
                  tmp17 = "upstream_update_notice" === type1 && true !== message.projectEvent.auto_applied;
                }
                turnSettledResult = tmp17;
              }
            }
            return turnSettledResult;
          }
        }
      }
    }
    id3 = message.id;
  }
  return false;
}
export { repliedMessageFromChatMessage };
export { repliedMessagesById };
export function repliesByMessage(memo) {
  function resolve(inReplyTo) {
    if (null != inReplyTo) {
      return closure_1.get(inReplyTo);
    }
  }
  let closure_1 = repliedMessagesById(memo);
  map = new Map();
  set = new Set();
  let num = 0;
  let c3 = 0;
  const iter = memo[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp2 = nextResult;
    let tmp3 = require;
    let obj3 = conjureChatTurns;
    if (!obj3.isCopyMarker(nextResult)) {
      let tmp6 = "user" === tmp2.role;
      let in_reply_to = tmp2.in_reply_to;
      if (!tmp6) {
        tmp6 = "queued" === tmp2.acknowledges;
      }
      let resolveResult = resolve(in_reply_to, tmp6);
      let tmp9 = resolveResult;
      if (null != resolveResult) {
        let obj = { direct: tmp9 };
        let result = map.set(tmp2.render_id, obj);
      }
      if ("user" !== tmp2.role) {
        let tmp20;
        let tmp3Result = tmp3(7985);
        let streamedContentResult = tmp3Result.streamedContent(tmp2.steps);
        for (const item10079 of streamedContentResult) {
          let tmp25 = item10079;
          if ("message" === item10079.type) {
            let resolveResult1 = resolve(tmp25.inReplyTo);
            if (null != resolveResult1) {
              let obj6 = tmp20;
              if (tmp20 == null) {
                let _Map = Map;
                let self = this;
                let self2 = this;
                map1 = new Map();
                tmp20 = map1;
                obj6 = map1;
              }
              let result1 = obj6.set(tmp25.key, tmp28);
            }
            let id;
            num = 0;
            c3 = 0;
          }
          continue;
        }
        if (null != tmp20) {
          let obj2 = { direct: tmp9, prose: tmp20 };
          let result2 = map.set(tmp2.render_id, obj2);
        }
        let tmp39 = require;
        let obj8 = conjureChatTurns;
        let isOutsideTurnResult = obj8.isOutsideTurn(tmp2);
        let turnSettledResult = !isOutsideTurnResult;
        if (turnSettledResult) {
          turnSettledResult = true !== tmp2.continued;
        }
        if (turnSettledResult) {
          let tmp39Result = tmp39(7982);
          turnSettledResult = tmp39Result.turnSettled(tmp2);
        }
        let isOutsideTurnResult1 = "" !== tmp2.content;
        let tmp46 = turnSettledResult;
        if (!isOutsideTurnResult1) {
          let tmp39Result3 = tmp39(7982);
          isOutsideTurnResult1 = tmp39Result3.isOutsideTurn(tmp2);
        }
        if (!isOutsideTurnResult1) {
          isOutsideTurnResult1 = turnSettledResult;
        }
        if (!isOutsideTurnResult1) {
          let steps = tmp2.steps;
          isOutsideTurnResult1 = steps.some(tmp39(7985).isTurnWorkFrame);
        }
        if (!isOutsideTurnResult1) {
          let tmp39Result4 = tmp39(7985);
          isOutsideTurnResult1 = null != tmp39Result4.latestTodos(tmp2.steps);
        }
        if (isOutsideTurnResult1) {
          id = undefined;
          num = 0;
          c3 = 0;
        }
        if (tmp46) {
          let clearResult = set.clear();
        }
      } else {
        if (null != tmp2.user_id) {
          let addResult = set.add(tmp2.user_id);
        }
        id = tmp2.id;
        let sum = num + 1;
        num = sum;
        c3 = sum;
      }
    }
    continue;
  }
  return map;
}
