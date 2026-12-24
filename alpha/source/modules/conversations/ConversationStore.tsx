// Module ID: 8614
// Function ID: 8615
// Name: ConversationStore
// Dependencies: [32, 502, 5250, 5340, 1392, 8615, 8616, 6335, 504, 572, 2]

// Module 8614 (ConversationStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import MessageRecordUtils from "MessageRecordUtils" /* 6335 */;
import ConversationMessageCacheUtils from "ConversationMessageCacheUtils" /* 8615 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import RelationshipStore from "RelationshipStore" /* 5340 */;
import UserStore from "UserStore" /* 1392 */;
import size_mod from "module_2" /* 2 */;

let set;

function unindexConversation(id, value) {
  let messageByMessageId;
  const items = [...value.conversation.messageIds, ...messageByMessageId.keys()];
  messageByMessageId = value.messageByMessageId;
  set = new Set(items);
  const iter = set[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let obj = map1;
    let tmp3 = nextResult;
    value = map1.get(nextResult);
    let tmp4 = value;
    if (value != null) {
      let deleteResult = value.delete(id);
    }
    size = undefined;
    if (tmp4 != null) {
      size = tmp4.size;
    }
    if (0 === size) {
      let deleteResult1 = obj.delete(tmp3);
    }
    continue;
  }
}
function indexConversation(id, value4) {
  let messageByMessageId;
  const items = [...value4.conversation.messageIds, ...messageByMessageId.keys()];
  messageByMessageId = value4.messageByMessageId;
  set = new Set(items);
  const iter = set[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let obj = map1;
    let tmp3 = nextResult;
    let value = map1.get(nextResult);
    let obj2 = value;
    if (null == value) {
      let _Set = Set;
      let self = this;
      let self2 = this;
      let set1 = new Set();
      obj2 = set1;
      let result = obj.set(tmp3, set1);
    }
    let addResult = obj2.add(id);
    continue;
  }
}
function getMessage(arg0) {
  let items = map1.get(arg0);
  if (items == null) {
    items = [];
  }
  for (const item10010 of items) {
    let value3 = map.get(item10010);
    let value4;
    if (value3 != null) {
      let messageByMessageId = value3.messageByMessageId;
      value4 = messageByMessageId.get(arg0);
    }
    if (null != value4) {
      obj.return();
      return value4;
    }
  }
  return null;
}
function upsertConversation(rawConversation, fullyHydrated) {
  let obj2;
  let flag = fullyHydrated;
  if (fullyHydrated === undefined) {
    flag = false;
  }
  const obj = obj2(flag[6]);
  const mapConversationResult = obj.mapConversation(rawConversation);
  const tmp = obj2;
  const tmp2 = flag;
  if (null == mapConversationResult) {
    return false;
  } else {
    const value = map.get(mapConversationResult.id);
    const obj5 = map;
    if (null != value) {
      unindexConversation(mapConversationResult.id, value);
      value.conversation = mapConversationResult;
      obj2 = value;
    } else {
      obj2 = { conversation: mapConversationResult, hydratedMessages: null, fullyHydrated: false, messageByMessageId: map };
      const _Map = Map;
      const self = this;
      const self2 = this;
      map = new Map();
      const result = obj5.set(mapConversationResult.id, obj2);
    }
    indexConversation(mapConversationResult.id, obj2);
    const tmp10 = indexConversation;
    if (null != rawConversation.messages) {
      if (flag) {
        const id = obj2.conversation.id;
        const items = [];
        unindexConversation(id, obj2);
        const messageByMessageId = obj2.messageByMessageId;
        messageByMessageId.clear();
        const obj3 = {
          meta: obj2,
          messages: tmp18,
          fullyHydrated: flag,
          messageReferences: items,
          upsertMessage(messageRecord) {
                  let closure_0 = messageRecord;
                  let tmp2 = messageRecord;
                  if (!fullyHydrated) {
                    let tmp4 = getMessage(messageRecord.id);
                    if (tmp4 == null) {
                      tmp4 = messageRecord;
                    }
                    tmp2 = tmp4;
                  }
                  if (fullyHydrated) {
                    updateMessage(messageRecord.id, () => closure_0);
                  }
                  const messageByMessageId = value4.messageByMessageId;
                  const result = messageByMessageId.set(messageRecord.id, tmp2);
                  return tmp2;
                },
          upsertReference(messageRecord) {
                  const messageByMessageId = value4.messageByMessageId;
                  const tmp = value4;
                  if (!messageByMessageId.has(messageRecord.id)) {
                    const messageByMessageId2 = tmp.messageByMessageId;
                    const id = messageRecord.id;
                    set = messageByMessageId2.set;
                    let tmp3 = getMessage(messageRecord.id);
                    if (tmp3 == null) {
                      tmp3 = messageRecord;
                    }
                    const result = set(id, tmp3);
                  }
                }
        };
        const tmpResult = tmp(tmp2[5]);
        const result1 = tmpResult.applyHydratedMessages(obj3);
        tmp10(id, obj2);
      }
    }
    return true;
  }
}
function updateMessage(messageId, applyRelationshipFlags) {
  const tmp = getMessage(messageId);
  if (null == tmp) {
    return false;
  } else {
    const tmp15 = applyRelationshipFlags(tmp);
    if (null == tmp15) {
      return false;
    } else {
      let items = map1.get(messageId);
      if (items == null) {
        items = [];
      }
      for (const item10011 of items) {
        let value2 = map.get(item10011);
        let tmp6 = value2;
        let hasItem = null != value2;
        if (hasItem) {
          let messageByMessageId = tmp6.messageByMessageId;
          hasItem = messageByMessageId.has(messageId);
        }
        if (hasItem) {
          let messageByMessageId2 = tmp6.messageByMessageId;
          let result = messageByMessageId2.set(messageId, tmp15);
          let obj = ConversationMessageCacheUtils;
          let result1 = obj.replaceHydratedMessage(tmp6, messageId, tmp15);
        }
        continue;
      }
      return true;
    }
  }
}
function handleReaction(messageId) {
  let closure_0 = messageId;
  return updateMessage(messageId.messageId, (addReaction) => {
    const obj = ConversationMessageCacheUtils;
    return obj.applyReaction(messageId, addReaction);
  });
}
function handleRelationshipUpdate() {
  let flag = false;
  const keys = map1.keys();
  const tmp2 = keys[Symbol.iterator]();
  while (tmp2 !== undefined) {
    if (updateMessage(tmp3, ConversationMessageCacheUtils.applyRelationshipFlags)) {
      flag = true;
    }
    continue;
  }
  return flag;
}
function removeMessage(id) {
  const value = map1.get(id);
  if (null == value) {
    return false;
  } else {
    for (const item10010 of value) {
      let value2 = map.get(item10010);
      let tmp6 = value2;
      if (null != value2) {
        let obj = ConversationMessageCacheUtils;
        let result = obj.removeHydratedMessage(tmp6, id);
        let messageByMessageId = tmp6.messageByMessageId;
        let deleteResult = messageByMessageId.delete(id);
      }
      continue;
    }
    return map1.delete(id);
  }
}
function dropConversation(id) {
  const value = map.get(id);
  const obj = map;
  if (null != value) {
    unindexConversation(id, value);
  }
  let deleteResult = obj.delete(id);
  const deleteResult1 = map2.delete(id);
  const deleteResult2 = map3.delete(id);
  if (!deleteResult) {
    deleteResult = deleteResult1;
  }
  if (!deleteResult) {
    deleteResult = deleteResult2;
  }
  return deleteResult;
}
function evictWhere(fn) {
  let tmp12;
  let tmp13;
  let flag = false;
  const tmp2 = map[Symbol.iterator]();
  while (tmp2 !== undefined) {
    let tmp5 = _slicedToArray(tmp3, 2);
    let first = tmp5[0];
    let conversation = tmp5[1].conversation;
    let tmp7 = fn(conversation.channelId, conversation.guildId);
    if (tmp7) {
      tmp7 = dropConversation(first);
    }
    if (tmp7) {
      flag = true;
    }
    continue;
  }
  for (const item10028 of map2) {
    let tmp11 = _slicedToArray(item10028, 2);
    [tmp12, tmp13] = tmp11;
    let tmp14 = fn(tmp13.channelId, tmp13.guildId);
    if (tmp14) {
      tmp14 = dropConversation(tmp12);
    }
    if (tmp14) {
      flag = true;
    }
    continue;
  }
  return flag;
}
function resetState() {
  map.clear();
  map1.clear();
  map2.clear();
  map3.clear();
}
let map = new Map();
const map1 = new Map();
const map2 = new Map();
const map3 = new Map();
const Store = get_initializedDefault.Store;
class ConversationStore extends Store {
  initialize() {
    this.waitFor(AuthenticationStore, ChannelStore, RelationshipStore, UserStore);
  }
  getConversation(selectedConversationId) {
    let tmp = null;
    if (null != selectedConversationId) {
      const value = map.get(selectedConversationId);
      let conversation;
      if (value != null) {
        conversation = value.conversation;
      }
      if (conversation == null) {
        conversation = null;
      }
      tmp = conversation;
    }
    return tmp;
  }
  getHydratedMessages(id) {
    let tmp = null;
    if (null != id) {
      const value = map.get(id);
      let hydratedMessages;
      if (value != null) {
        hydratedMessages = value.hydratedMessages;
      }
      if (hydratedMessages == null) {
        hydratedMessages = null;
      }
      tmp = hydratedMessages;
    }
    return tmp;
  }
  getMessage(arg0) {
    return getMessage(arg0);
  }
  getConversationForMessage(arg0, arg1) {
    let items = map1.get(arg1);
    if (items == null) {
      items = [];
    }
    for (const item10012 of items) {
      let value2 = map.get(item10012);
      let conversation;
      if (value2 != null) {
        conversation = value2.conversation;
      }
      let channelId;
      let tmp5 = conversation;
      if (conversation != null) {
        channelId = conversation.channelId;
      }
      if (channelId === arg0) {
        let messageIds = tmp5.messageIds;
        if (messageIds.includes(arg1)) {
          obj.return();
          return item10012;
        }
      }
      continue;
    }
    return null;
  }
  isFullyHydrated(selectedConversationId) {
    let tmp = null != selectedConversationId;
    if (tmp) {
      const value = map.get(selectedConversationId);
      let fullyHydrated;
      if (value != null) {
        fullyHydrated = value.fullyHydrated;
      }
      tmp = true === fullyHydrated;
    }
    return tmp;
  }
  getRecordRequestId(conversationId) {
    const value = map2.get(conversationId);
    let requestId;
    if (value != null) {
      requestId = value.requestId;
    }
    if (requestId == null) {
      requestId = null;
    }
    return requestId;
  }
  getHydrationRequestId(arg0, arg1) {
    const value = map3.get(arg0);
    let value2;
    if (value != null) {
      let str = "preview";
      const get = value.get;
      if (arg1) {
        str = "full";
      }
      value2 = get(str);
    }
    if (value2 == null) {
      value2 = null;
    }
    return value2;
  }
  isConversationFetchPending(selectedConversationId, arg1) {
    if (null == selectedConversationId) {
      return false;
    } else {
      let tmp3;
      const value = map3.get(selectedConversationId);
      if (true === arg1) {
        let hasItem;
        if (value != null) {
          hasItem = value.has("full");
        }
        tmp3 = true === hasItem;
      } else {
        tmp3 = null != value;
      }
      return tmp3;
    }
  }
  retainWhere(fn) {
    let flag = false;
    const items = [...map.keys(), ...map2.keys()];
    set = new Set(items);
    for (const item10026 of set) {
      let tmp2 = item10026;
      let tmp3 = fn(item10026);
      let tmp4 = !tmp3;
      if (tmp4) {
        tmp4 = dropConversation(tmp2);
      }
      if (tmp4) {
        flag = true;
      }
      continue;
    }
    if (flag) {
      const self = this;
      this.emitChange();
    }
  }
}
const prototype = ConversationStore.prototype;
ConversationStore.displayName = "ConversationStore";
let obj = {
  CHANNEL_CONVERSATIONS_FETCH_SUCCESS: function handleListFetchSuccess(fullyHydrated) {
    let flag = false;
    fullyHydrated = fullyHydrated.fullyHydrated;
    const tmp = fullyHydrated.rawConversations[Symbol.iterator]();
    while (tmp !== undefined) {
      if (upsertConversation(tmp2, fullyHydrated)) {
        flag = true;
      }
      continue;
    }
    return flag;
  },
  CONVERSATION_FETCH_START: function handleRecordFetchStart(channelId) {
    let guild_id;
    channelId = channelId.channelId;
    const conversationId = channelId.conversationId;
    const obj = { requestId: channelId.requestId, channelId, guildId: guild_id };
    set = map2.set;
    const channel = ChannelStore.getChannel(channelId);
    guild_id = undefined;
    if (channel != null) {
      guild_id = channel.guild_id;
    }
    if (guild_id == null) {
      guild_id = null;
    }
    const result = set(conversationId, obj);
  },
  CONVERSATION_FETCH_SUCCESS: function handleRecordFetchSuccess(rawConversation) {
    rawConversation = rawConversation.rawConversation;
    const requestId = rawConversation.requestId;
    const value = map2.get(rawConversation.id);
    let requestId1;
    const obj = map2;
    if (value != null) {
      requestId1 = value.requestId;
    }
    if (requestId1 !== requestId) {
      return false;
    } else {
      obj.delete(rawConversation.id);
      upsertConversation(rawConversation);
    }
  },
  CONVERSATION_FETCH_FAILURE: function handleRecordFetchFailure(conversationId) {
    conversationId = conversationId.conversationId;
    const requestId = conversationId.requestId;
    const value = map2.get(conversationId);
    let requestId1;
    const obj = map2;
    if (value != null) {
      requestId1 = value.requestId;
    }
    const tmp3 = requestId1 === requestId && obj.delete(conversationId);
    return tmp3;
  },
  CONVERSATION_MESSAGES_FETCH_START: function handleHydrationStart(conversationId) {
    let full;
    let requestId;
    conversationId = conversationId.conversationId;
    ({ full, requestId } = conversationId);
    if (map.has(conversationId)) {
      let value = map3.get(conversationId);
      const obj = map3;
      if (null == value) {
        const _Map = Map;
        const self = this;
        const self2 = this;
        map = new Map();
        const result = obj.set(conversationId, map);
        value = map;
      }
      let str = "preview";
      set = value.set;
      if (full) {
        str = "full";
      }
      const result1 = set(str, requestId);
    } else {
      return false;
    }
  },
  CONVERSATION_MESSAGES_FETCH_SUCCESS: function handleHydrationSuccess(arg0) {
    let conversationId;
    let fullyHydrated;
    let messageReferences;
    let messages;
    let requestId;
    ({ conversationId, messageReferences, fullyHydrated } = arg0);
    let str = "preview";
    ({ messages, requestId } = arg0);
    if (fullyHydrated) {
      str = "full";
    }
    const value = map3.get(conversationId);
    let value3;
    const obj = map3;
    if (value != null) {
      value3 = value.get(str);
    }
    let flag = value3 === requestId;
    if (flag) {
      value.delete(str);
      flag = true;
      if (0 === value.size) {
        obj.delete(conversationId);
        flag = true;
      }
    }
    if (flag) {
      let tmp4 = map;
      const value4 = map.get(conversationId);
      if (null != value4) {
        if (messageReferences === undefined) {
          messageReferences = [];
        }
        if (fullyHydrated) {
          let id = value4.conversation.id;
          unindexConversation(id, value4);
          let messageByMessageId = value4.messageByMessageId;
          messageByMessageId.clear();
          const obj2 = {
            meta: value4,
            messages,
            fullyHydrated,
            messageReferences,
            upsertMessage(messageRecord) {
                    let closure_0 = messageRecord;
                    let tmp2 = messageRecord;
                    if (!fullyHydrated) {
                      let tmp4 = getMessage(messageRecord.id);
                      if (tmp4 == null) {
                        tmp4 = messageRecord;
                      }
                      tmp2 = tmp4;
                    }
                    if (fullyHydrated) {
                      updateMessage(messageRecord.id, () => closure_0);
                    }
                    const messageByMessageId = value4.messageByMessageId;
                    const result = messageByMessageId.set(messageRecord.id, tmp2);
                    return tmp2;
                  },
            upsertReference(messageRecord) {
                    const messageByMessageId = value4.messageByMessageId;
                    const tmp = value4;
                    if (!messageByMessageId.has(messageRecord.id)) {
                      const messageByMessageId2 = tmp.messageByMessageId;
                      const id = messageRecord.id;
                      set = messageByMessageId2.set;
                      let tmp3 = getMessage(messageRecord.id);
                      if (tmp3 == null) {
                        tmp3 = messageRecord;
                      }
                      const result = set(id, tmp3);
                    }
                  }
          };
          const obj3 = value4(fullyHydrated[5]);
          let result = obj3.applyHydratedMessages(obj2);
          indexConversation(id, value4);
        }
      }
    } else {
      return false;
    }
  },
  CONVERSATION_MESSAGES_FETCH_FAILURE: function handleHydrationFailure(conversationId) {
    conversationId = conversationId.conversationId;
    let str = "preview";
    const requestId = conversationId.requestId;
    if (conversationId.full) {
      str = "full";
    }
    const value = map3.get(conversationId);
    let value2;
    const obj = map3;
    if (value != null) {
      value2 = value.get(str);
    }
    let flag = value2 === requestId;
    if (flag) {
      value.delete(str);
      flag = true;
      if (0 === value.size) {
        obj.delete(conversationId);
        flag = true;
      }
    }
    return flag;
  },
  CHANNEL_DELETE: function handleChannelDelete(channel) {
    channel = channel.channel;
    return evictWhere((arg0) => arg0 === channel.id);
  },
  GUILD_DELETE: function handleGuildDelete(guild) {
    guild = guild.guild;
    const tmp = (!("unavailable" in guild) || true !== guild.unavailable) && evictWhere((arg0, arg1) => arg1 === guild.id);
    return tmp;
  },
  MESSAGE_UPDATE: function handleMessageUpdate(message) {
    message = message.message;
    const tmp = null != message.id && updateMessage(message.id, (message) => {
      const obj = MessageRecordUtils;
      return obj.updateMessageRecord(message, message);
    });
    return tmp;
  },
  MESSAGE_REACTION_ADD: handleReaction,
  MESSAGE_REACTION_REMOVE: handleReaction,
  MESSAGE_REACTION_ADD_MANY: function handleReactionBatch(reactions) {
    reactions = reactions.reactions;
    return updateMessage(reactions.messageId, (addReactionBatch) => addReactionBatch.addReactionBatch(reactions, AuthenticationStore.getId()));
  },
  MESSAGE_REACTION_REMOVE_ALL: function handleRemoveAllReactions(messageId) {
    return updateMessage(messageId.messageId, (set) => set.set("reactions", []));
  },
  MESSAGE_REACTION_REMOVE_EMOJI: function handleRemoveEmojiReactions(emoji) {
    emoji = emoji.emoji;
    return updateMessage(emoji.messageId, (removeReactionsForEmoji) => removeReactionsForEmoji.removeReactionsForEmoji(emoji));
  },
  MESSAGE_DELETE: function handleMessageDelete(id) {
    return removeMessage(id.id);
  },
  MESSAGE_DELETE_BULK: function handleMessageDeleteBulk(arg0) {
    let flag = false;
    const tmp = arg0.ids[Symbol.iterator]();
    while (tmp !== undefined) {
      if (removeMessage(tmp2)) {
        flag = true;
      }
      continue;
    }
    return flag;
  },
  RELATIONSHIP_ADD: handleRelationshipUpdate,
  RELATIONSHIP_UPDATE: handleRelationshipUpdate,
  RELATIONSHIP_REMOVE: handleRelationshipUpdate,
  CONNECTION_OPEN: resetState,
  LOGOUT: resetState
};
const conversationStore = new ConversationStore(DispatcherDefault, obj);
let size = size_mod;
let result = size.fileFinishedImporting("modules/conversations/ConversationStore.tsx");

export default conversationStore;
