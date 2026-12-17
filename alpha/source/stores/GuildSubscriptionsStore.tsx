// Module ID: 7862
// Function ID: 7863
// Name: GuildSubscriptionsStore
// Dependencies: [32, 5744, 5248, 7863, 502, 7886, 8391, 5167, 6184, 5228, 5179, 5521, 5257, 5219, 5347, 1071, 15346, 572, 5187, 12, 504, 2]

// Module 7862 (GuildSubscriptionsStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import PseudoGuildLookup from "PseudoGuildLookup" /* 5187 */;
import ChannelMemberStore from "ChannelMemberStore" /* 7886 */;
import GuildSubscriptionsDefault from "GuildSubscriptions" /* 15346 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import ExperimentStore from "ExperimentStore" /* 5744 */;
import LurkingStore from "LurkingStore" /* 5248 */;
import SpotifyStore from "SpotifyStore" /* 7863 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import ChannelSectionStore from "ChannelSectionStore" /* 8391 */;
import ChannelStore from "ChannelStore" /* 5167 */;
import GuildAvailabilityStore from "GuildAvailabilityStore" /* 6184 */;
import GuildMemberStore from "GuildMemberStore" /* 5228 */;
import GuildStore from "GuildStore" /* 5179 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5521 */;
import RelationshipStore from "RelationshipStore" /* 5257 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5219 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5347 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, dependencyMap, importDefault, set;

let ChannelSections;
let closure_19;
function getAdditionalGuildSubscriptions(guildId) {
  obj = PseudoGuildLookup;
  const pseudoGuild = obj.getPseudoGuild(guildId);
  let extraGuildIds;
  if (pseudoGuild != null) {
    const subscriptions = pseudoGuild.subscriptions;
    if (subscriptions != null) {
      extraGuildIds = subscriptions.getExtraGuildIds();
    }
  }
  if (extraGuildIds == null) {
    extraGuildIds = [];
  }
  return extraGuildIds;
}
function subscribe(id, arg1) {
  const tmp = getAdditionalGuildSubscriptions(id);
  for (const item10008 of tmp) {
    let subscribeToGuildResult = closure_20.subscribeToGuild(item10008);
    continue;
  }
  let tmp4 = id;
  obj = PseudoGuildLookup;
  if (obj.isPseudoGuildViewId(id)) {
    tmp4 = id;
    if (null != arg1) {
      const channel = ChannelStore.getChannel(arg1);
      let guildId;
      if (channel != null) {
        guildId = channel.getGuildId();
      }
      if (guildId == null) {
        guildId = id;
      }
      tmp4 = guildId;
    }
  }
  closure_20.subscribeToGuild(tmp4);
  return false;
}
function handleConnectionOpenOrResumed(type) {
  let closure_2;
  let obj4;
  set = undefined;
  dependencyMap = undefined;
  if ("CONNECTION_OPEN" === type.type) {
    let c0 = true;
    let c1 = false;
    const obj2 = {};
    const guildId = SelectedGuildStore.getGuildId();
    const obj9 = obj4(5187);
    const pseudoGuild = obj9.getPseudoGuild(guildId);
    let extraGuildIds;
    if (pseudoGuild != null) {
      const subscriptions = pseudoGuild.subscriptions;
      if (subscriptions != null) {
        extraGuildIds = subscriptions.getExtraGuildIds();
      }
    }
    if (extraGuildIds == null) {
      extraGuildIds = [];
    }
    const item = closure_20.forEach((item) => {
      let hasItem = extraGuildIds.includes(item) || item === SelectedGuildStore.getGuildId() || item === RTCConnectionStore.getGuildId();
      if (!hasItem) {
        const channel = ChannelStore.getChannel(SelectedChannelStore.getChannelId());
        let guildId;
        if (channel != null) {
          guildId = channel.getGuildId();
        }
        hasItem = item === guildId;
      }
      if (!hasItem) {
        hasItem = null != obj && obj.guildId === item;
        const tmp10 = null != obj && obj.guildId === item;
      }
      if (!hasItem) {
        closure_20.clearWithoutFlushing(item, c0);
        const obj2 = closure_20;
        const tmp14 = c1;
        if (tmp14) {
          obj[item] = obj2.get(item);
        }
      }
    });
    obj = set(12);
    const tmp3 = set;
    if (!obj.isEmpty(obj2)) {
      const obj3 = { type: "GUILD_SUBSCRIPTIONS_FLUSH", subscriptions: obj2 };
      const tmp3Result = tmp3(572);
      tmp3Result.dispatch(obj3);
    }
  }
  const guildId1 = SelectedGuildStore.getGuildId();
  if (null != guildId1) {
    subscribe(guildId1, SelectedChannelStore.getChannelId(guildId1));
  }
  obj4 = {};
  set = new Set(LurkingStore.lurkingGuildIds());
  dependencyMap = LurkingStore.mostRecentLurkedGuildId();
  const item1 = closure_20.forEach((item) => {
    if (null == GuildStore.getGuild(item)) {
      closure_20.clearWithoutFlushing(item, true);
    } else {
      const hasItem = set.has(item) && item !== closure_2;
      if (!hasItem) {
        obj4[item] = closure_20.get(item);
      }
    }
  });
  const obj5 = set(12);
  const tmp11 = set;
  if (!obj5.isEmpty(obj4)) {
    const obj6 = { type: "GUILD_SUBSCRIPTIONS_FLUSH", subscriptions: obj4 };
    const tmp11Result = tmp11(572);
    tmp11Result.dispatch(obj6);
  }
}
function handleChannelSelect(guildId) {
  guildId = guildId.guildId;
  const channelId = guildId.channelId;
  let flag = !GuildAvailabilityStore.isUnavailable(guildId);
  GuildAvailabilityStore.isUnavailable(guildId);
  if (flag) {
    subscribe(guildId, channelId);
    flag = false;
  }
  return flag;
}
function resubscribe() {
  const guildId = SelectedGuildStore.getGuildId();
  subscribe(guildId, SelectedChannelStore.getChannelId());
  return false;
}
function handlePseudoGuildsUpdate() {
  obj = PseudoGuildLookup;
  const reservedPseudoGuild = obj.getReservedPseudoGuild(SelectedGuildStore.getGuildId());
  let subscriptions;
  const obj2 = SelectedGuildStore;
  if (reservedPseudoGuild != null) {
    subscriptions = reservedPseudoGuild.subscriptions;
  }
  let flag = null != subscriptions;
  if (flag) {
    const guildId = obj2.getGuildId();
    subscribe(guildId, SelectedChannelStore.getChannelId());
    flag = false;
  }
  return flag;
}
function handleSpotifyUpdate() {
  const syncingWith = SpotifyStore.getSyncingWith();
  if (null == syncingWith) {
    if (null != obj) {
      closure_20.unsubscribeUser(obj.guildId, obj.userId);
      obj = null;
    }
  } else {
    const userId = syncingWith.userId;
    if (null != obj) {
      if (obj.userId === userId) {
        return false;
      }
    }
    if (RelationshipStore.isFriend(userId)) {
      return false;
    } else {
      const memberOfResult = GuildMemberStore.memberOf(userId);
      if (0 === memberOfResult.length) {
        return false;
      } else {
        const first = _slicedToArray(memberOfResult, 1)[0];
        obj = { guildId: first, userId };
        closure_20.subscribeUser(first, userId);
      }
    }
  }
  return false;
}
const EVERYONE_CHANNEL_ID = ChannelMemberStore.EVERYONE_CHANNEL_ID;
({ ChannelSections, ChannelTypes: closure_19 } = Constants);
let tmp3 = new GuildSubscriptionsDefault((subscriptions) => {
  for (const key10004 in subscriptions) {
    let tmp5 = key10004;
    let isUnavailableResult = null != GuildStore.getGuild(key10004);
    if (!isUnavailableResult) {
      isUnavailableResult = GuildAvailabilityStore.isUnavailable(key10004);
    }
    if (isUnavailableResult) {
      continue;
    } else {
      delete tmp[tmp5];
      continue;
    }
    continue;
  }
  obj = DispatcherDefault;
  const obj2 = { type: "GUILD_SUBSCRIPTIONS_FLUSH", subscriptions };
  obj.dispatch(obj2);
});
let closure_20 = tmp3;
const Store = get_initializedDefault.Store;
class GuildSubscriptionsStore extends Store {
  initialize() {
    this.waitFor(AuthenticationStore, ChannelSectionStore, ChannelStore, ExperimentStore, GuildAvailabilityStore, GuildMemberStore, GuildStore, LurkingStore, RTCConnectionStore, RelationshipStore, SelectedChannelStore, SelectedGuildStore, SpotifyStore);
    const items = [SpotifyStore];
    this.syncWith(items, handleSpotifyUpdate);
    const items1 = [ChannelSectionStore];
    this.syncWith(items1, resubscribe);
    const syncWith = this.syncWith;
    obj = PseudoGuildLookup;
    syncWith(obj.getPseudoGuildStores(), handlePseudoGuildsUpdate);
  }
  getSubscribedThreadIds() {
    return closure_20.getSubscribedThreadIds();
  }
  isSubscribedToThreads(arg0) {
    return closure_20.isSubscribedToThreads(arg0);
  }
  isSubscribedToAnyMember(arg0) {
    return closure_20.isSubscribedToAnyMember(arg0);
  }
  isSubscribedToMemberUpdates(arg0) {
    return closure_20.isSubscribedToMemberUpdates(arg0);
  }
  isSubscribedToAnyGuildChannel(id) {
    const channels = closure_20.get(id).channels;
    let tmp = null != channels;
    if (tmp) {
      const _Object = Object;
      tmp = Object.keys(channels).length > 0;
    }
    return tmp;
  }
}
const prototype = GuildSubscriptionsStore.prototype;
GuildSubscriptionsStore.displayName = "GuildSubscriptionsStore";
let obj = {
  CONNECTION_OPEN: handleConnectionOpenOrResumed,
  CONNECTION_RESUMED: handleConnectionOpenOrResumed,
  CONNECTION_CLOSED: function handleConnectionClosed() {
    let c0;
    let c1;
    _require = false;
    importDefault = false;
    let subscriptions = {};
    const guildId = SelectedGuildStore.getGuildId();
    const obj2 = require("PseudoGuildLookup");
    const pseudoGuild = obj2.getPseudoGuild(guildId);
    let extraGuildIds;
    if (pseudoGuild != null) {
      subscriptions = pseudoGuild.subscriptions;
      if (subscriptions != null) {
        extraGuildIds = subscriptions.getExtraGuildIds();
      }
    }
    if (extraGuildIds == null) {
      extraGuildIds = [];
    }
    const item = closure_20.forEach((item) => {
      let hasItem = extraGuildIds.includes(item) || item === SelectedGuildStore.getGuildId() || item === RTCConnectionStore.getGuildId();
      if (!hasItem) {
        const channel = ChannelStore.getChannel(SelectedChannelStore.getChannelId());
        let guildId;
        if (channel != null) {
          guildId = channel.getGuildId();
        }
        hasItem = item === guildId;
      }
      if (!hasItem) {
        hasItem = null != obj && obj.guildId === item;
        const tmp10 = null != obj && obj.guildId === item;
      }
      if (!hasItem) {
        closure_20.clearWithoutFlushing(item, c0);
        const obj2 = closure_20;
        const tmp14 = c1;
        if (tmp14) {
          obj[item] = obj2.get(item);
        }
      }
    });
    const obj3 = require("module_12");
    const tmp5 = importDefault;
    if (!obj3.isEmpty(subscriptions)) {
      const obj4 = { type: "GUILD_SUBSCRIPTIONS_FLUSH", subscriptions };
      const tmp5Result = tmp5(subscriptions[17]);
      tmp5Result.dispatch(obj4);
    }
  },
  IDLE: function handleIdle(idle) {
    let c0;
    let c1;
    if (idle.idle) {
      _require = false;
      importDefault = true;
      let subscriptions = {};
      let guildId = SelectedGuildStore.getGuildId();
      let obj2 = require("PseudoGuildLookup");
      const pseudoGuild = obj2.getPseudoGuild(guildId);
      let extraGuildIds;
      if (pseudoGuild != null) {
        subscriptions = pseudoGuild.subscriptions;
        if (subscriptions != null) {
          extraGuildIds = subscriptions.getExtraGuildIds();
        }
      }
      if (extraGuildIds == null) {
        extraGuildIds = [];
      }
      const item = closure_20.forEach((item) => {
        let hasItem = extraGuildIds.includes(item) || item === SelectedGuildStore.getGuildId() || item === RTCConnectionStore.getGuildId();
        if (!hasItem) {
          const channel = ChannelStore.getChannel(SelectedChannelStore.getChannelId());
          let guildId;
          if (channel != null) {
            guildId = channel.getGuildId();
          }
          hasItem = item === guildId;
        }
        if (!hasItem) {
          hasItem = null != obj && obj.guildId === item;
          const tmp10 = null != obj && obj.guildId === item;
        }
        if (!hasItem) {
          closure_20.clearWithoutFlushing(item, c0);
          const obj2 = closure_20;
          const tmp14 = c1;
          if (tmp14) {
            obj[item] = obj2.get(item);
          }
        }
      });
      const obj3 = require("module_12");
      const tmp9 = importDefault;
      if (!obj3.isEmpty(subscriptions)) {
        const obj4 = { type: "GUILD_SUBSCRIPTIONS_FLUSH", subscriptions };
        const tmp9Result = tmp9(subscriptions[17]);
        tmp9Result.dispatch(obj4);
      }
    } else {
      return false;
    }
  },
  LOGOUT: function handleLogout() {
    closure_20.reset();
  },
  VOICE_CHANNEL_SELECT: handleChannelSelect,
  CHANNEL_SELECT: handleChannelSelect,
  GUILD_CREATE: function handleGuildCreate(guild) {
    obj = SelectedGuildStore;
    if (guild.guild.id === SelectedGuildStore.getGuildId()) {
      const guildId = obj.getGuildId();
      subscribe(guildId, SelectedChannelStore.getChannelId());
    }
  },
  GUILD_DELETE: function handleGuildDelete(guild) {
    closure_20.clearWithoutFlushing(guild.guild.id, true);
  },
  GUILD_SUBSCRIPTIONS_MEMBERS_ADD: function handleMembersAdd(arg0) {
    let require;
    let userIds;
    ({ guildId: require, userIds } = arg0);
    const item = userIds.forEach((item) => {
      if (item !== AuthenticationStore.getId()) {
        closure_20.subscribeUser(_require, item);
      }
    });
    return false;
  },
  GUILD_SUBSCRIPTIONS_MEMBERS_REMOVE: function handleMembersRemove(arg0) {
    let require;
    let userIds;
    ({ guildId: require, userIds } = arg0);
    const item = userIds.forEach((item) => {
      closure_20.unsubscribeUser(_require, item);
    });
    return false;
  },
  GUILD_SUBSCRIPTIONS_ADD_MEMBER_UPDATES: function handleAddMemberUpdatesGuildSubscription(guildId) {
    const result = closure_20.subscribeToMemberUpdates(guildId.guildId);
  },
  GUILD_SUBSCRIPTIONS_REMOVE_MEMBER_UPDATES: function handleRemoveMemberUpdatesGuildSubscription(guildId) {
    const result = closure_20.unsubscribeFromMemberUpdates(guildId.guildId);
  },
  GUILD_SUBSCRIPTIONS_CHANNEL: function handleChannel(arg0) {
    let channelId;
    let flag3;
    let guildId;
    let ranges;
    ({ guildId, channelId, ranges } = arg0);
    if (channelId === EVERYONE_CHANNEL_ID) {
      flag3 = closure_20.subscribeChannel(guildId, channelId, ranges, false);
    } else {
      const channel = ChannelStore.getChannel(channelId);
      flag3 = false;
      if (null != channel) {
        let subscribeChannelResult1;
        const guildId1 = channel.getGuildId();
        let isPseudoGuildViewIdResult = guildId1 !== guildId;
        if (isPseudoGuildViewIdResult) {
          obj = PseudoGuildLookup;
          isPseudoGuildViewIdResult = obj.isPseudoGuildViewId(guildId);
        }
        if (isPseudoGuildViewIdResult) {
          closure_20.subscribeToGuild(guildId1);
        }
        let isThreadResult;
        if (channel != null) {
          isThreadResult = channel.isThread();
        }
        if (isThreadResult) {
          let subscribeChannelResult;
          if (channel.type === constants.ANNOUNCEMENT_THREAD) {
            subscribeChannelResult = closure_20.subscribeChannel(guildId1, channel.parent_id, ranges, false);
          } else {
            subscribeChannelResult = channel.isActiveThread() && closure_20.subscribeThreadMemberList(guildId1, channelId, SelectedChannelStore.getChannelId());
          }
          subscribeChannelResult1 = subscribeChannelResult;
        } else {
          subscribeChannelResult1 = closure_20.subscribeChannel(guildId1, channelId, ranges, false);
        }
        flag3 = subscribeChannelResult1;
      }
    }
    return flag3;
  },
  GUILD_SUBSCRIPTIONS: function handleGuild(guildId) {
    return closure_20.subscribeToGuild(guildId.guildId);
  },
  CHANNEL_PRELOAD: function handleChannelPreload(guildId) {
    subscribe(guildId.guildId, guildId.channelId);
    return false;
  },
  OVERLAY_TEXT_CHAT_SELECT_CHANNEL: function handleOverlayTextChatSelectChannel(guildId) {
    subscribe(guildId.guildId, guildId.channelId);
    return false;
  },
  INBOX_OPEN: function handleInboxOpen(arg0) {
    const iter = arg0.guildIds[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      if (null != nextResult) {
        let subscribeToGuildResult = closure_20.subscribeToGuild(tmp2);
      }
      continue;
    }
    return false;
  },
  THREAD_UPDATE: function handleThreadUpdate(channel) {
    let guild_id;
    let id;
    let result;
    channel = channel.channel;
    if (channel.isArchivedThread()) {
      result = closure_20.unsubscribeThreadMemberList(channel.guild_id, channel.id);
    } else {
      const isActiveThreadResult = channel.isActiveThread();
      let tmp2 = !isActiveThreadResult;
      if (isActiveThreadResult) {
        tmp2 = SelectedChannelStore.getChannelId() !== channel.id;
      }
      result = !tmp2;
      if (result) {
        ({ guild_id, id } = channel);
        const result1 = closure_20.subscribeThreadMemberList(guild_id, id, SelectedChannelStore.getChannelId());
      }
    }
    return result;
  },
  THREAD_DELETE: function handleThreadDelete(channel) {
    channel = channel.channel;
    return closure_20.unsubscribeThreadMemberList(channel.guild_id, channel.id);
  },
  THREAD_LIST_SYNC: resubscribe
};
const guildSubscriptionsStore = new GuildSubscriptionsStore(DispatcherDefault, obj);
let result = size.fileFinishedImporting("stores/GuildSubscriptionsStore.tsx");

export default guildSubscriptionsStore;
