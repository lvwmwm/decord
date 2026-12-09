// Module ID: 15559
// Function ID: 15560
// Name: HomeRecentMessagesStore
// Dependencies: [502, 5130, 1389, 15560, 559, 1088, 6118, 11, 15561, 504, 572, 2]

// Module 15559 (HomeRecentMessagesStore)
import SnowflakeUtilsDefault from "SnowflakeUtils" /* 11 */;
import get_initializedDefault from "get initialized" /* 504 */;
import BackoffDefault from "Backoff" /* 559 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import DurationsDefault from "Durations" /* 1088 */;
import MessageRecordUtils from "MessageRecordUtils" /* 6118 */;
import uniqByDefault from "uniqBy" /* 15561 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import RelationshipStore from "RelationshipStore" /* 5130 */;
import UserStore from "UserStore" /* 1389 */;
import HomeConstants from "HomeConstants" /* 15560 */;
import size from "module_2" /* 2 */;

let set;

let metroImportDefault;
let metroRequire;
({ RECENT_MESSAGES_FETCH_INTERVAL_MS: metroRequire, RECENT_MESSAGES_PER_CHANNEL: metroImportDefault } = HomeConstants);
let closure_8 = Object.freeze([]);
let map = new Map();
const Store = get_initializedDefault.Store;
class HomeRecentMessagesStore extends Store {
  initialize() {
    this.waitFor(AuthenticationStore, RelationshipStore, UserStore);
  }
  getStatus(arg0) {
    const value = map.get(arg0);
    let status;
    if (value != null) {
      status = value.status;
    }
    if (status == null) {
      status = null;
    }
    return status;
  }
  getRetryBackoff(arg0, arg1) {
    const value = map.get(arg0);
    let status;
    if (value != null) {
      status = value.status;
    }
    let backoff;
    if ("error" === status) {
      if (value.fetchedAt === arg1) {
        backoff = value.backoff;
      }
    }
    return backoff;
  }
  canFetch(arg0, arg1) {
    const value = map.get(arg0);
    let tmp2 = null == value || "stale" === value.status;
    if (!tmp2) {
      tmp2 = "fetched" === value.status && arg1 - value.fetchedAt >= metroRequire;
      const tmp3 = "fetched" === value.status && arg1 - value.fetchedAt >= metroRequire;
    }
    return tmp2;
  }
  getMessages(arg0) {
    const value = map.get(arg0);
    let messages;
    if (value != null) {
      messages = value.messages;
    }
    if (messages == null) {
      messages = closure_8;
    }
    return messages;
  }
}
const prototype = HomeRecentMessagesStore.prototype;
let obj = {
  CONNECTION_OPEN: function handleConnectionOpen() {
    if (0 === map.size) {
      return false;
    } else {
      const tmp = globalThis;
      const _Map = Map;
      const _Array = Array;
      const tmp2 = map;
      const self = this;
      const self2 = this;
      map = new Map(Array.from(map, (arg0) => {
        let tmp;
        let tmp2;
        [tmp, tmp2] = arg0;
        const items = [tmp, ];
        let tmp3 = tmp2;
        if ("error" !== tmp2.status) {
          const obj = { status: "stale" };
          const merged = Object.assign(tmp2);
          tmp3 = obj;
        }
        items[1] = tmp3;
        return items;
      }));
    }
  },
  LOGOUT: function handleLogout() {
    const values = map.values();
    for (const item10007 of values) {
      let backoff = item10007.backoff;
      let cancelResult = backoff.cancel();
      continue;
    }
    map = new Map();
  },
  HOME_RECENT_MESSAGES_FETCH_START: function handleFetchStart(channelId) {
    let backoff;
    channelId = channelId.channelId;
    const startedAt = channelId.startedAt;
    set = map.set;
    const value = map.get(channelId);
    let messages;
    if (value != null) {
      messages = value.messages;
    }
    if (messages == null) {
      messages = closure_8;
    }
    const obj = { status: "fetching", messages, fetchedAt: startedAt, backoff };
    const value2 = map.get(channelId);
    backoff = undefined;
    if (value2 != null) {
      backoff = value2.backoff;
    }
    if (backoff == null) {
      const tmp8 = BackoffDefault;
      const result = 5 * DurationsDefault.Millis.SECOND;
      const self = this;
      const self2 = this;
      backoff = new tmp8(result, 5 * DurationsDefault.Millis.MINUTE, true);
    }
    const result1 = set(channelId, obj);
  },
  HOME_RECENT_MESSAGES_FETCH_SUCCESS: function handleFetchSuccess(startedAt) {
    let channelId;
    let messages;
    let sorted1;
    ({ channelId, messages } = startedAt);
    let id;
    startedAt = startedAt.startedAt;
    const value = map.get(channelId);
    if (null != value) {
      if ("fetching" === value.status) {
        if (value.fetchedAt === startedAt) {
          const backoff = value.backoff;
          backoff.succeed();
          const mapped = messages.map((item) => {
            const obj = id(dependencyMap[6]);
            return obj.createMessageRecord(item);
          });
          const sorted = mapped.sort((id, id2) => {
            const obj = SnowflakeUtilsDefault;
            return obj.compare(id2.id, id.id);
          });
          const first = sorted[0];
          id = undefined;
          if (first != null) {
            id = first.id;
          }
          const messages1 = value.messages;
          const found = messages1.filter((id) => {
            let tmp2 = null != id;
            if (tmp2) {
              const obj = SnowflakeUtilsDefault;
              tmp2 = obj.compare(id.id, tmp) > 0;
            }
            return tmp2;
          });
          let obj = { status: "fetched", messages: sorted1.slice(0, closure_7) };
          set = map.set;
          const merged = Object.assign(value);
          const items = [];
          const tmp11 = uniqByDefault;
          HermesBuiltin.arraySpread(items, sorted, HermesBuiltin.arraySpread(items, found, 0));
          const tmp11Result = tmp11(items, "id");
          sorted1 = tmp11Result.sort((id, id2) => {
            const obj = SnowflakeUtilsDefault;
            return obj.compare(id2.id, id.id);
          });
          const result = set(channelId, obj);
        }
      }
    }
    return false;
  },
  HOME_RECENT_MESSAGES_FETCH_FAILURE: function handleFetchFailure(channelId) {
    channelId = channelId.channelId;
    const startedAt = channelId.startedAt;
    const value = map.get(channelId);
    if (null != value) {
      if ("fetching" === value.status) {
        if (value.fetchedAt === startedAt) {
          const obj = { status: "error" };
          set = map.set;
          const merged = Object.assign(value);
          const result = set(channelId, obj);
        }
      }
    }
    return false;
  },
  HOME_RECENT_MESSAGES_FETCH_RETRY: function handleFetchRetry(channelId) {
    channelId = channelId.channelId;
    const startedAt = channelId.startedAt;
    const value = map.get(channelId);
    if (null != value) {
      if ("error" === value.status) {
        if (value.fetchedAt === startedAt) {
          const obj = { status: "stale" };
          set = map.set;
          const merged = Object.assign(value);
          const result = set(channelId, obj);
        }
      }
    }
    return false;
  },
  MESSAGE_CREATE: function handleMessageCreate(optimistic) {
    let channelId;
    let items;
    let message;
    ({ channelId, message } = optimistic);
    if (!optimistic.optimistic) {
      if (!optimistic.isPushNotification) {
        const value = map.get(channelId);
        if (null != value) {
          const messages = value.messages;
          if (!messages.some((id) => id.id === message.id)) {
            const obj = { messages: items.slice(0, metroImportDefault) };
            set = map.set;
            const merged = Object.assign(value);
            items = [];
            const obj2 = MessageRecordUtils;
            items[0] = obj2.createMessageRecord(message);
            HermesBuiltin.arraySpread(items, value.messages, 1);
            const result = set(channelId, obj);
          }
        }
        return false;
      }
    }
    return false;
  },
  MESSAGE_UPDATE: function handleMessageUpdate(message) {
    let channel_id;
    let id;
    message = message.message;
    id = undefined;
    ({ channel_id, id } = message);
    if (null != channel_id) {
      if (null != id) {
        const value = map.get(channel_id);
        let num;
        if (value != null) {
          const messages = value.messages;
          num = messages.findIndex((id) => id.id === id);
        }
        if (num == null) {
          num = -1;
        }
        if (null != value) {
          if (-1 !== num) {
            const messages1 = value.messages;
            const substr = messages1.slice();
            const obj = MessageRecordUtils;
            substr[num] = obj.updateMessageRecord(substr[num], message);
            const obj2 = { messages: substr };
            set = map.set;
            const merged = Object.assign(value);
            const result = set(channel_id, obj2);
          }
        }
        return false;
      }
    }
    return false;
  },
  MESSAGE_DELETE: function handleMessageDelete(channelId) {
    let messages1;
    channelId = channelId.channelId;
    const items = [channelId.id];
    new Set(items);
    const value = map.get(channelId);
    let flag = false;
    if (null != value) {
      const messages = value.messages;
      flag = false;
      if (messages.some((id) => set1.has(id.id))) {
        const obj = { messages: messages1.filter((id) => !set1.has(id.id)) };
        set = map.set;
        const merged = Object.assign(value);
        messages1 = value.messages;
        const result = set(channelId, obj);
      }
    }
    return flag;
  },
  MESSAGE_DELETE_BULK: function handleMessageDeleteBulk(channelId) {
    let messages1;
    channelId = channelId.channelId;
    const set1 = new Set(channelId.ids);
    const value = map.get(channelId);
    let flag = false;
    if (null != value) {
      const messages = value.messages;
      flag = false;
      if (messages.some((id) => set1.has(id.id))) {
        const obj = { messages: messages1.filter((id) => !set1.has(id.id)) };
        set = map.set;
        const merged = Object.assign(value);
        messages1 = value.messages;
        const result = set(channelId, obj);
      }
    }
    return flag;
  },
  CHANNEL_DELETE: function handleChannelDelete(channel) {
    channel = channel.channel;
    const value = map.get(channel.id);
    if (value != null) {
      const backoff = value.backoff;
      backoff.cancel();
    }
    const tmp3 = map.delete(channel.id) && undefined;
    return tmp3;
  }
};
const homeRecentMessagesStore = new HomeRecentMessagesStore(DispatcherDefault, obj);
let result = size.fileFinishedImporting("modules/home/HomeRecentMessagesStore.tsx");

export default homeRecentMessagesStore;
