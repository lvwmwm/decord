// Module ID: 19508
// Function ID: 19509
// Name: ConjureRepliedMessage
// Dependencies: [7880, 7878, 2]
// Exports: canReplyToConjureMessage, conjureMessageReplyId, conjureReplyPreviewFallback, repliedMessagesById

// Module 19508 (ConjureRepliedMessage)
import conjureChatTurns from "conjureChatTurns" /* 7878 */;
import conjureChatHistory from "conjureChatHistory" /* 7880 */;
import size from "module_2" /* 2 */;

let map;

const f120666 = (name) => name.name;
function hasDurableReplyId(id) {
  const isMatch = re2.test(id);
  const tmp2 = !isMatch && !id.startsWith("optimistic:");
  return tmp2;
}
function isUnreplyableRow(nextResult) {
  return true === nextResult.interrupted || true === nextResult.continued || "side_reply" === nextResult.kind || "publish_notice" === nextResult.kind || "project_event" === nextResult.kind;
}
function repliedMessageFromChatMessage(content, arg1) {
  let str = arg1;
  if (arg1 == null) {
    str = content.content;
  }
  if ("" === str.trim()) {
    const proposal = content.proposal;
    let summary;
    if (proposal != null) {
      summary = proposal.summary;
    }
    if (null != summary) {
      const str2 = content.proposal.summary;
      if ("" !== str2.trim()) {
        const str4 = content.proposal.summary;
        let trimmed = str4.trim();
      }
    }
    if (null != content.attachments) {
      if (content.attachments.length > 0) {
        const attachments = content.attachments;
        const mapped = attachments.map(f120666);
        trimmed = mapped.join(", ");
      }
    }
  }
  if ("assistant" === content.role) {
    if (true !== content.continued) {
      if (null != content.turn_id) {
        let id2;
        const id = content.id;
        const tmp4 = require;
        if (!id.startsWith(conjureChatHistory.TURN_ENTRY_PREFIX)) {
          const _HermesInternal = HermesInternal;
          id2 = "" + tmp4(7880).TURN_ENTRY_PREFIX + content.turn_id;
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
const re2 = /^m\d+$/;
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
          id2 = "" + tmp2(7880).TURN_ENTRY_PREFIX + role.turn_id;
        }
        return id2;
      }
    }
  }
  id2 = role.id;
}
export function conjureReplyPreviewFallback(proposal) {
  let trimmed;
  proposal = proposal.proposal;
  let summary;
  if (proposal != null) {
    summary = proposal.summary;
  }
  if (null != summary) {
    const str = proposal.proposal.summary;
    if ("" !== str.trim()) {
      const str4 = proposal.proposal.summary;
      trimmed = str4.trim();
    }
    return trimmed;
  }
  if (null != proposal.attachments) {
    if (proposal.attachments.length > 0) {
      const attachments = proposal.attachments;
      const mapped = attachments.map(f120666);
      trimmed = mapped.join(", ");
    }
  }
}
export function canReplyToConjureMessage(message, arg1) {
  const tmp = true === message.interrupted || true === message.continued || "side_reply" === message.kind || "publish_notice" === message.kind || "project_event" === message.kind;
  if (!tmp) {
    if ("assistant" === message.role) {
      if (true !== message.continued) {
        if (null != message.turn_id) {
          let id2;
          const id = message.id;
          const tmp3 = require;
          if (!id.startsWith(conjureChatHistory.TURN_ENTRY_PREFIX)) {
            const _HermesInternal = HermesInternal;
            id2 = "" + tmp3(7880).TURN_ENTRY_PREFIX + message.turn_id;
          }
          const isMatch = re2.test(id2);
          const tmp8 = !isMatch && !id2.startsWith("optimistic:");
          if (tmp8) {
            let turnSettledResult;
            let str7 = arg1;
            if (arg1 == null) {
              str7 = message.content;
            }
            const trimmed = str7.trim();
            if ("user" === message.role) {
              let tmp17 = "" !== trimmed;
              if (!tmp17) {
                tmp17 = null != message.attachments && message.attachments.length > 0;
                const tmp18 = null != message.attachments && message.attachments.length > 0;
              }
              turnSettledResult = tmp17;
            } else {
              const obj = conjureChatTurns;
              turnSettledResult = obj.turnSettled(message);
              if (turnSettledResult) {
                let tmp15 = "" !== trimmed || null != message.proposal;
                if (!tmp15) {
                  tmp15 = null != message.attachments && message.attachments.length > 0;
                  const tmp16 = null != message.attachments && message.attachments.length > 0;
                }
                turnSettledResult = tmp15;
              }
            }
            return turnSettledResult;
          }
        }
      }
    }
    id2 = message.id;
  }
  return false;
}
export { repliedMessageFromChatMessage };
export function repliedMessagesById(memo) {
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
