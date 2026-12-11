// Module ID: 8435
// Function ID: 8436
// Name: ConversationMessageCacheUtils
// Dependencies: [502, 5184, 6170, 5186, 2]
// Exports: applyHydratedMessages, applyReaction, applyRelationshipFlags, removeHydratedMessage, replaceHydratedMessage

// Module 8435 (ConversationMessageCacheUtils)
import ReactionUtils from "ReactionUtils" /* 5186 */;
import MessageRecordUtils from "MessageRecordUtils" /* 6170 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import RelationshipStore from "RelationshipStore" /* 5184 */;
import size from "module_2" /* 2 */;

let result = size.fileFinishedImporting("modules/conversations/ConversationMessageCacheUtils.tsx");

export function applyHydratedMessages(arg0) {
  let fullyHydrated;
  let messageReferences;
  let messages;
  let meta;
  let upsertMessage;
  let upsertReference;
  ({ meta, messages, fullyHydrated, messageReferences } = arg0);
  if (messageReferences === undefined) {
    messageReferences = [];
  }
  ({ upsertMessage, upsertReference } = arg0);
  if (!fullyHydrated) {
    if (meta.fullyHydrated) {
      return false;
    }
  }
  const items = [];
  for (const item10014 of messages) {
    let push = items.push;
    let obj = MessageRecordUtils;
    let arr = push(upsertMessage(obj.createMessageRecord(item10014)));
    continue;
  }
  meta.hydratedMessages = items;
  meta.fullyHydrated = fullyHydrated;
  for (const item10029 of messageReferences) {
    let obj2 = MessageRecordUtils;
    let upsertReferenceResult = upsertReference(obj2.createMessageRecord(item10029));
    continue;
  }
  return true;
}
export function replaceHydratedMessage(hydratedMessages, messageId, arg2) {
  let closure_0 = messageId;
  let hydratedMessages1;
  if (hydratedMessages != null) {
    hydratedMessages1 = hydratedMessages.hydratedMessages;
  }
  if (null != hydratedMessages1) {
    hydratedMessages = hydratedMessages.hydratedMessages;
    const findIndexResult = hydratedMessages.findIndex((id) => id.id === messageId);
    if (-1 !== findIndexResult) {
      const hydratedMessages2 = hydratedMessages.hydratedMessages;
      const substr = hydratedMessages2.slice();
      substr[findIndexResult] = arg2;
      hydratedMessages.hydratedMessages = substr;
    }
  }
}
export function removeHydratedMessage(hydratedMessages, id) {
  let closure_0 = id;
  hydratedMessages = undefined;
  if (hydratedMessages != null) {
    hydratedMessages = hydratedMessages.hydratedMessages;
  }
  if (null != hydratedMessages) {
    const hydratedMessages1 = hydratedMessages.hydratedMessages;
    hydratedMessages.hydratedMessages = hydratedMessages1.filter((id) => id.id !== id);
  }
}
export function applyRelationshipFlags(blocked) {
  let result1;
  const isBlockedForMessageResult = RelationshipStore.isBlockedForMessage(blocked);
  const isIgnoredForMessageResult = RelationshipStore.isIgnoredForMessage(blocked);
  if (blocked.blocked !== isBlockedForMessageResult) {
    const result = blocked.set("blocked", isBlockedForMessageResult);
    result1 = result.set("ignored", isIgnoredForMessageResult);
  } else {
    result1 = null;
  }
  return result1;
}
export function applyReaction(userId, addReaction) {
  const obj = ReactionUtils;
  if (obj.shouldApplyReaction(userId)) {
    let addReactionResult;
    const tmp4 = AuthenticationStore.getId() === userId.userId;
    if ("MESSAGE_REACTION_ADD" === userId.type) {
      const obj3 = { colors: null, reactionType: null };
      ({ colors: obj2.colors, reactionType: obj2.reactionType } = userId);
      addReactionResult = addReaction.addReaction(userId.emoji, tmp4, obj3);
    } else {
      addReactionResult = addReaction.removeReaction(userId.emoji, tmp4, userId.reactionType);
    }
    return addReactionResult;
  } else {
    return null;
  }
}
