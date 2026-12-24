// Module ID: 12485
// Function ID: 12486
// Name: ChannelConversationsStore
// Dependencies: [32, 5250, 5302, 12346, 8614, 12345, 5971, 1460, 11, 1258, 572, 2]

// Module 12485 (ChannelConversationsStore)
import DispatcherDefault from "Dispatcher" /* 572 */;
import LRUCacheDefault from "LRUCache" /* 1460 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5302 */;
import ConversationConsumerStore from "ConversationConsumerStore" /* 12346 */;
import ConversationStore from "ConversationStore" /* 8614 */;
import SelectedConversationStore from "SelectedConversationStore" /* 12345 */;
import ConversationConstants from "ConversationConstants" /* 5971 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, length, set;

let MAX_CHANNELS_WITH_CONVERSATIONS;
let c10;
let c9;
let metroImportAll;
function evictChannel(arg0) {
  let hasItem = navigation.has(arg0);
  navigation.del(arg0);
  if (!hasItem) {
    hasItem = map.delete(arg0);
  }
  return hasItem;
}
function resetState() {
  navigation.reset();
  map.clear();
  closure_14 = closure_14 + 1;
}
({ CONVERSATION_COLORS: metroImportAll, CONVERSATION_FEEDBACK_RATINGS_CACHE_MAX: c9, MAX_CONVERSATIONS_PER_CHANNEL: c10, MAX_CHANNELS_WITH_CONVERSATIONS } = ConversationConstants);
let obj = {
  max: MAX_CHANNELS_WITH_CONVERSATIONS,
  dispose: function cleanupChannelSideState(arg0) {
    return map.delete(arg0);
  }
};
let tmp4 = new LRUCacheDefault(obj);
const unpackModuleId = tmp4;
let map = new Map();
let closure_14 = 0;
class ChannelConversationsStore extends ConversationConsumerStore {
  initialize() {
    this.waitFor(ChannelStore, SelectedChannelStore, ConversationStore, SelectedConversationStore);
  }
  getCacheVersion() {
    return closure_14;
  }
  hasChannelData(id) {
    return navigation.has(id);
  }
  getConversationIds(channelId) {
    const peekResult = navigation.peek(channelId);
    let conversationIds;
    if (peekResult != null) {
      conversationIds = peekResult.conversationIds;
    }
    if (conversationIds == null) {
      conversationIds = null;
    }
    return conversationIds;
  }
  getRetainedConversationIds() {
    const values = navigation.values();
    return values.flatMap((conversationIds) => conversationIds.conversationIds);
  }
  hasConversation(arg0, arg1) {
    const peekResult = navigation.peek(arg0);
    let hasItem;
    if (peekResult != null) {
      const conversationIds = peekResult.conversationIds;
      hasItem = conversationIds.includes(arg1);
    }
    return true === hasItem;
  }
  getEdgeMarker(channelId, after) {
    const peekResult = navigation.peek(channelId);
    let tmp2 = null;
    if (null != peekResult) {
      tmp2 = "before" === after ? peekResult.reachedOldest : peekResult.reachedNewest;
    }
    return tmp2;
  }
  isPendingFetch(channelId) {
    return map.has(channelId);
  }
  isListFetchPending(c0, arg1, c9) {
    const value = map.get(c0);
    let value2;
    if (value != null) {
      const requests = value.requests;
      value2 = requests.get(arg1);
    }
    let tmp4 = null != value2;
    if (tmp4) {
      tmp4 = null == c9 || value2 === c9;
    }
    return tmp4;
  }
  getConversationColor(arg0, arg1) {
    const peekResult = navigation.peek(arg0);
    if (null == peekResult) {
      return null;
    } else {
      const conversationIds = peekResult.conversationIds;
      const index = conversationIds.indexOf(arg1);
      let tmp4 = null;
      if (-1 !== index) {
        tmp4 = metroImportAll[index % metroImportAll.length];
      }
      return tmp4;
    }
  }
  getConversationFeedbackRating(arg0, arg1) {
    const peekResult = navigation.peek(arg0);
    let value;
    if (peekResult != null) {
      const recentFeedbackRatingsByConversationId = peekResult.recentFeedbackRatingsByConversationId;
      value = recentFeedbackRatingsByConversationId.get(arg1);
    }
    if (value == null) {
      value = null;
    }
    return value;
  }
}
const prototype = ChannelConversationsStore.prototype;
ChannelConversationsStore.displayName = "ChannelConversationsStore";
let obj2 = {
  CHANNEL_CONVERSATIONS_FETCH_START: function handleFetchStart(isJump) {
    let channelId;
    let guildId;
    let requestId;
    let requestKey;
    ({ channelId, guildId, requestKey, requestId } = isJump);
    if (isJump.isJump) {
      map.delete(channelId);
    }
    let value = map.get(channelId);
    const obj = map;
    if (null == value) {
      const obj2 = { guildId, requests: map };
      const _Map = Map;
      const self = this;
      const self2 = this;
      map = new Map();
      const result = obj.set(channelId, obj2);
      value = obj2;
    }
    const requests = value.requests;
    const result1 = requests.set(requestKey, requestId);
  },
  CHANNEL_CONVERSATIONS_FETCH_SUCCESS: function handleFetchSuccess(requestId) {
    let anchor;
    let channelId;
    let closure_0;
    let direction;
    let isJump;
    let prop;
    let rawConversations;
    let requestKey;
    function mergeConversations(found2, found) {
      map = new Map();
      const iter = found2[Symbol.iterator]();
      const nextResult = iter.next();
      while (iter !== undefined) {
        let result = map.set(nextResult.id, nextResult);
        continue;
      }
      const iter2 = found[Symbol.iterator]();
      const nextResult1 = iter2.next();
      while (iter2 !== undefined) {
        let result1 = map.set(nextResult1.id, nextResult1);
        continue;
      }
      const arr = Array.from(map.values());
      const sorted = arr.sort((startMessageId, startMessageId2) => {
        const obj = set(closure_1_2[8]);
        return obj.compare(startMessageId.startMessageId, startMessageId2.startMessageId);
      });
      return arr;
    }
    ({ channelId, rawConversations, direction, anchor, isJump, requestKey } = requestId);
    _require = undefined;
    set = undefined;
    let obj = map;
    requestId = requestId.requestId;
    const value = map.get(channelId);
    let value2;
    if (value != null) {
      const requests = value.requests;
      value2 = requests.get(requestKey);
    }
    let flag = value2 === requestId;
    if (flag) {
      const requests2 = value.requests;
      requests2.delete(requestKey);
      flag = true;
      if (0 === value.requests.size) {
        obj.delete(channelId);
        flag = true;
      }
    }
    if (flag) {
      const mapped = rawConversations.map((id) => ConversationStore.getConversation(id.id));
      const found = mapped.filter(require("GlobalUtils").isNotNullish);
      const peekResult = navigation.peek(channelId);
      const peekResult1 = navigation.peek(channelId);
      let conversationIds;
      const obj3 = navigation;
      const tmp5 = _require;
      if (peekResult1 != null) {
        conversationIds = peekResult1.conversationIds;
      }
      if (conversationIds == null) {
        conversationIds = [];
      }
      const mapped1 = conversationIds.map((item) => ConversationStore.getConversation(item));
      const found1 = mapped1.filter(tmp5(1258).isNotNullish);
      _require = SelectedConversationStore.getSelectedConversationId(channelId);
      let found2 = found1;
      if (isJump) {
        found2 = found1.filter((id) => id.id === closure_0);
      }
      let timestamp = null;
      if (!isJump) {
        let reachedOldest;
        if (peekResult != null) {
          reachedOldest = peekResult.reachedOldest;
        }
        if (reachedOldest == null) {
          reachedOldest = null;
        }
        timestamp = reachedOldest;
      }
      let tmp12 = null;
      if (!isJump) {
        let reachedNewest;
        if (peekResult != null) {
          reachedNewest = peekResult.reachedNewest;
        }
        if (reachedNewest == null) {
          reachedNewest = null;
        }
        tmp12 = reachedNewest;
      }
      const _Set = Set;
      const self = this;
      const self2 = this;
      set = new Set(found2.map((id) => id.id));
      let timestamp2 = tmp12;
      let tmp19 = timestamp;
      const tmp17 = found.some((id) => !set.has(id.id)) || null == anchor;
      if (!tmp17) {
        let timestamp1;
        if ("before" === direction) {
          const _Date2 = Date;
          timestamp = Date.now();
          timestamp1 = tmp12;
        } else {
          timestamp1 = tmp12;
          if ("after" === direction) {
            const _Date = Date;
            timestamp1 = Date.now();
          }
        }
        timestamp2 = timestamp1;
        tmp19 = timestamp;
      }
      const tmp22 = "before" === direction && null == anchor;
      if (tmp22) {
        const _Date3 = Date;
        timestamp2 = Date.now();
      }
      const arr6 = mergeConversations(found2, found);
      let tmp24 = timestamp2;
      let tmp25 = tmp19;
      let substr = arr6;
      if (arr6.length > closure_10) {
        if ("after" === direction) {
          substr = arr6.slice(arr6.length - tmp23);
          tmp24 = timestamp2;
          tmp25 = null;
        } else if ("before" === direction) {
          substr = arr6.slice(0, tmp23);
          tmp24 = null;
          tmp25 = tmp19;
        } else {
          let num3 = 0;
          if (null != anchor) {
            length = arr6.findIndex((startMessageId) => {
              const obj = set(dependencyMap[8]);
              return obj.compare(startMessageId.startMessageId, anchor) >= 0;
            });
            if (-1 === length) {
              length = arr6.length;
            }
            const _Math = Math;
            const _Math2 = Math;
            const _Math3 = Math;
            num3 = Math.max(0, Math.min(length - Math.floor(tmp23 / 2), arr6.length - tmp23));
          }
          let tmp26 = tmp19;
          if (num3 > 0) {
            tmp26 = null;
          }
          let tmp27 = timestamp2;
          if (num3 + closure_10 < arr6.length) {
            tmp27 = null;
          }
          substr = arr6.slice(num3, num3 + tmp23);
          tmp24 = tmp27;
          tmp25 = tmp26;
        }
      }
      let guildId;
      if (peekResult != null) {
        guildId = peekResult.guildId;
      }
      if (guildId == null) {
        const first = substr[0];
        let guildId1;
        if (first != null) {
          guildId1 = first.guildId;
        }
        guildId = guildId1;
      }
      if (guildId == null) {
        const channel = ChannelStore.getChannel(channelId);
        let guild_id;
        if (channel != null) {
          guild_id = channel.guild_id;
        }
        guildId = guild_id;
      }
      if (guildId == null) {
        guildId = null;
      }
      const obj2 = { guildId, conversationIds: substr.map((id) => id.id), recentFeedbackRatingsByConversationId: prop, reachedOldest: tmp25, reachedNewest: tmp24 };
      prop = undefined;
      if (peekResult != null) {
        prop = peekResult.recentFeedbackRatingsByConversationId;
      }
      if (prop == null) {
        const self3 = this;
        const self4 = this;
        const obj4 = { max };
        prop = new set(1460)(obj4);
      }
      if (null != peekResult) {
        const _Object = Object;
        const merged = Object.assign(peekResult, obj2);
      } else {
        let result = obj3.set(channelId, obj2);
      }
      return true;
    } else {
      return false;
    }
  },
  CHANNEL_CONVERSATIONS_FETCH_FAILURE: function handleFetchFailure(requestId) {
    let channelId;
    let requestKey;
    ({ channelId, requestKey } = requestId);
    requestId = requestId.requestId;
    const value = map.get(channelId);
    let value2;
    const obj = map;
    if (value != null) {
      const requests = value.requests;
      value2 = requests.get(requestKey);
    }
    let flag = value2 === requestId;
    if (flag) {
      const requests2 = value.requests;
      requests2.delete(requestKey);
      flag = true;
      if (0 === value.requests.size) {
        obj.delete(channelId);
        flag = true;
      }
    }
    return flag;
  },
  CHANNEL_SELECT: function handleChannelSelect(channelId) {
    channelId = channelId.channelId;
    const hasItem = null != channelId && navigation.has(channelId);
    if (hasItem) {
      const value = navigation.get(channelId);
    }
    return false;
  },
  CHANNEL_DELETE: function handleChannelDelete(channel) {
    const id = channel.channel.id;
    let hasItem = navigation.has(id);
    navigation.del(id);
    if (!hasItem) {
      hasItem = map.delete(id);
    }
    return hasItem;
  },
  GUILD_DELETE: function handleGuildDelete(guild) {
    guild = guild.guild;
    if ("unavailable" in guild) {
      if (true === guild.unavailable) {
        return false;
      }
    }
    let flag2 = false;
    const keys = navigation.keys();
    const iter = keys[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp3 = nextResult;
      let peekResult = navigation.peek(nextResult);
      let guildId;
      if (peekResult != null) {
        guildId = peekResult.guildId;
      }
      let tmp7 = guildId === guild.id;
      if (tmp7) {
        tmp7 = evictChannel(tmp3);
      }
      if (tmp7) {
        flag2 = true;
      }
      continue;
    }
    const tmp11 = map[Symbol.iterator]();
    while (tmp11 !== undefined) {
      let tmp14 = _slicedToArray(tmp12, 2);
      let first = tmp14[0];
      let tmp16 = tmp14[1].guildId === guild.id;
      if (tmp16) {
        tmp16 = evictChannel(first);
      }
      if (tmp16) {
        flag2 = true;
      }
      continue;
    }
    return flag2;
  },
  LOAD_MESSAGES_SUCCESS: function handleLoadMessagesSuccess(channelId) {
    channelId = channelId.channelId;
    if (null != channelId.jump) {
      if (SelectedChannelStore.getChannelId() === channelId) {
        const peekResult = navigation.peek(channelId);
        let flag = null != peekResult;
        if (flag) {
          peekResult.reachedOldest = null;
          peekResult.reachedNewest = null;
          flag = true;
        }
        return flag;
      }
    }
    return false;
  },
  SET_CONVERSATION_FEEDBACK_RATING: function handleSetConversationFeedbackRating(channelId) {
    let conversationId;
    let rating;
    ({ conversationId, rating } = channelId);
    const peekResult = navigation.peek(channelId.channelId);
    let flag = null != peekResult;
    if (flag) {
      const recentFeedbackRatingsByConversationId = peekResult.recentFeedbackRatingsByConversationId;
      const result = recentFeedbackRatingsByConversationId.set(conversationId, rating);
      flag = true;
    }
    return flag;
  },
  CONNECTION_OPEN: resetState,
  LOGOUT: resetState
};
const channelConversationsStore = new ChannelConversationsStore(DispatcherDefault, obj2);
let result = size.fileFinishedImporting("modules/conversations/ChannelConversationsStore.tsx");

export default channelConversationsStore;
