// Module ID: 5258
// Function ID: 5259
// Name: GuildChannelStore
// Dependencies: [5232, 5182, 502, 5179, 5240, 5191, 5259, 5269, 1391, 1071, 5199, 12, 5952, 1083, 5264, 504, 572, 2]

// Module 5258 (GuildChannelStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import BigFlagUtilsAll from "BigFlagUtils" /* 1083 */;
import PseudoGuildLookup from "PseudoGuildLookup" /* 5199 */;
import PermissionUtilsAll from "PermissionUtils" /* 5264 */;
import GatedChannelStore from "GatedChannelStore" /* 5232 */;
import ChannelRecord from "ChannelRecord" /* 5182 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import ChannelStore from "ChannelStore" /* 5179 */;
import GuildMemberStore from "GuildMemberStore" /* 5240 */;
import GuildStore from "GuildStore" /* 5191 */;
import PermissionStore from "PermissionStore" /* 5259 */;
import RelationshipStore from "RelationshipStore" /* 5269 */;
import UserStore from "UserStore" /* 1391 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

let closure_22, closure_23;

let closure_16;
let closure_17;
let createChannelRecord;
let hasOwnProperty;
let metroImportDefault;
let metroRequire;
let obj2;
function comparator(comparator, comparator2) {
  return comparator.comparator - comparator2.comparator;
}
function resetAllGuildChannels() {
  closure_21 = {};
  closure_25 = {};
  closure_22 = {};
  closure_23 = {};
  if (null != c20) {
    rebuildGuildChannels(c20);
  }
}
function rebuildGuildChannels(guildId) {
  let tmp7;
  function getChannelsForPseudoGuild(reservedPseudoGuild) {
    let channel;
    obj = {};
    const availability = reservedPseudoGuild.availability;
    if (availability.isAvailable()) {
      const channels = reservedPseudoGuild.channels;
      const channelRecords = channels.getChannelRecords((arg0) => channel.getChannel(arg0));
      for (const item10013 of channelRecords) {
        let obj2 = { channel: item10013, comparator: item10013.position };
        obj[item10013.id] = obj2;
        continue;
      }
      return obj;
    } else {
      return obj;
    }
  }
  function calculateGuildHasElevatedPermissions(currentUser, guildId) {
    guild = guild.getGuild(guildId);
    if (null != guild) {
      if (hasElevatedPermissions(currentUser, guild)) {
        return true;
      }
    }
    let tmp3 = closure_1_21[guildId];
    if (null == tmp3) {
      tmp3 = rebuildGuildChannels(guildId);
    }
    const tmp5 = tmp3[VOCAL];
    obj = tmp3[SELECTABLE][Symbol.iterator]();
    while (obj !== undefined) {
      if (hasElevatedPermissions(currentUser, tmp6.channel)) {
        obj.return();
        let flag = true;
        return true;
      }
    }
    for (const item10033 of tmp5) {
      if (hasElevatedPermissions(currentUser, item10033.channel)) {
        obj2.return();
        let flag2 = true;
        return true;
      }
    }
    return false;
  }
  obj = { id: guildId, count: 0 };
  obj[SELECTABLE] = [];
  obj[VOCAL] = [];
  const items = [obj];
  obj[ChannelTypes.GUILD_CATEGORY] = items;
  closure_21[guildId] = obj;
  closure_25[guildId] = [];
  const id = obj.id;
  const tmp2 = guildId;
  let obj2 = obj(5199);
  const reservedPseudoGuild = obj2.getReservedPseudoGuild(id);
  if (null != reservedPseudoGuild) {
    tmp7 = getChannelsForPseudoGuild(reservedPseudoGuild);
  } else {
    obj3 = {};
    const mutableGuildChannelsForGuild = ChannelStore.getMutableGuildChannelsForGuild(id);
    const tmp6 = mutableGuildChannelsForGuild;
    tmp7 = obj3;
    const keys = Object.keys();
    if (keys !== undefined) {
      tmp7 = obj3;
      let tmp9 = keys[tmp];
      while (tmp9 !== undefined) {
        let obj7 = { channel: mutableGuildChannelsForGuild[tmp9], comparator: mutableGuildChannelsForGuild[tmp9].position };
        obj3[tmp9] = obj7;
        continue;
      }
    }
  }
  let arr2 = id(12);
  const item = arr2.forEach(tmp7, (channel) => {
    channel = channel.channel;
    obj.count = obj.count + 1;
    let type = channel.type;
    if (hasOwnProperty(type)) {
      type = SELECTABLE;
    } else if (metroImportDefault(type)) {
      type = VOCAL;
    }
    if (channel.type === ChannelTypes.GUILD_DIRECTORY) {
      if (null == closure_25[id]) {
        closure_25[id] = [];
      }
      const arr = closure_25[id];
      arr.push(channel);
    }
    if (null != obj[type]) {
      const arr2 = obj[type];
      arr2.push(channel);
    }
  });
  const obj4 = obj[SELECTABLE];
  const sorted = obj4.sort(comparator);
  const obj5 = obj[VOCAL];
  const sorted1 = obj5.sort(comparator);
  const obj6 = obj[ChannelTypes.GUILD_CATEGORY];
  const sorted2 = obj6.sort(comparator);
  const obj8 = {};
  closure_22[obj.id] = obj8;
  let closure_1 = {};
  const arr3 = obj[SELECTABLE];
  const item1 = arr3.forEach((channel) => {
    let sum;
    channel = channel.channel;
    obj = obj(dependencyMap[12]);
    const channelName = obj.computeChannelName(channel, UserStore, RelationshipStore);
    hasOwnProperty = Object.prototype.hasOwnProperty;
    let tmp3 = null;
    if (hasOwnProperty.call(closure_1, channelName)) {
      tmp3 = tmp2[channelName];
    }
    if (null == tmp3) {
      closure_1[channelName] = 1;
      sum = channelName;
    } else {
      closure_1[channelName] = tmp3 + 1;
      const _HermesInternal = HermesInternal;
      sum = channelName + "~" + tmp3;
    }
    obj8[channel.id] = { id: channel.id, name: sum };
  });
  if (calculateGuildHasElevatedPermissions(UserStore.getCurrentUser(), guildId)) {
    let flag = true;
    closure_23[guildId] = true;
  } else {
    delete closure_23[tmp2];
  }
  return obj;
}
function handleGuildUpdates(guild) {
  const id = guild.guild.id;
  if (null == id) {
    return false;
  } else {
    closure_21[id] = undefined;
    if (c20 === id) {
      rebuildGuildChannels(id);
    }
  }
}
function handleChannelUpdate(channel) {
  const guild_id = channel.channel.guild_id;
  if (null == guild_id) {
    return false;
  } else {
    closure_21[guild_id] = undefined;
    if (guild_id === c20) {
      rebuildGuildChannels(guild_id);
    }
  }
}
function handleGuildRoleUpdate(guildId) {
  guildId = guildId.guildId;
  closure_21[guildId] = undefined;
  if (guildId === c20) {
    rebuildGuildChannels(guildId);
  }
}
function hasElevatedPermissions(user, context) {
  const hasAny = BigFlagUtilsAll.hasAny;
  BigFlagUtilsAll;
  obj = PermissionUtilsAll;
  const obj2 = { user, context, checkElevated: false };
  return hasAny(obj.computePermissions(obj2), authStore4);
}
function handlePseudoGuildsUpdate() {
  obj = PseudoGuildLookup;
  const pseudoGuilds = obj.getPseudoGuilds();
  const tmp2 = pseudoGuilds[Symbol.iterator]();
  while (tmp2 !== undefined) {
    let tmp5 = rebuildGuildChannels(tmp3.identity.id);
    continue;
  }
}
({ isGuildSelectableChannelType: hasOwnProperty, GUILD_NON_CATEGORY_CHANNEL_TYPES: metroRequire, isGuildVocalChannelType: metroImportDefault, createChannelRecord } = ChannelRecord);
const ChannelTypes = Constants.ChannelTypes;
({ Permissions: closure_16, ElevatedPermissions: closure_17 } = Constants);
const SELECTABLE = "SELECTABLE";
const VOCAL = "VOCAL";
let c20 = null;
let closure_21 = {};
const authStore5 = {};
const sidebars = {};
let channelId = null;
let closure_25 = {};
let obj = { comparator: -1, channel: createChannelRecord(obj2) };
obj2 = { id: Constants.NULL_STRING_CHANNEL_ID, type: ChannelTypes.GUILD_CATEGORY, name: "Uncategorized" };
const NULL_STRING_GUILD_ID = Constants.NULL_STRING_GUILD_ID;
let obj3 = { id: NULL_STRING_GUILD_ID, SELECTABLE: [], VOCAL: [], count: 0 };
let items = [obj];
obj3[ChannelTypes.GUILD_CATEGORY] = items;
let closure_28 = [];
let closure_29 = {};
const Store = get_initializedDefault.Store;
class GuildChannelStore extends Store {
  initialize() {
    this.waitFor(AuthenticationStore, ChannelStore, GatedChannelStore, GuildMemberStore, GuildStore, PermissionStore, UserStore);
    const syncWith = this.syncWith;
    obj = PseudoGuildLookup;
    syncWith(obj.getPseudoGuildStores(), handlePseudoGuildsUpdate);
  }
  getAllGuilds() {
    return closure_21;
  }
  getChannels(guildId) {
    let tmp;
    if (null != guildId) {
      let tmp3 = closure_21[guildId];
      if (null == tmp3) {
        tmp3 = rebuildGuildChannels(guildId);
      }
      tmp = tmp3;
    } else {
      tmp = obj3;
    }
    return tmp;
  }
  getFirstChannelOfType(arg0, arg1, arg2) {
    const arr = this.getChannels(arg0)[arg2];
    const found = arr.find(arg1);
    let channel = null;
    if (null != found) {
      channel = found.channel;
    }
    return channel;
  }
  getFirstChannel(id, arg1, flag) {
    if (flag === undefined) {
      flag = false;
    }
    const self = this;
    let firstChannelOfType = this.getFirstChannelOfType(id, arg1, SELECTABLE);
    if (firstChannelOfType == null) {
      let firstChannelOfType1 = null;
      if (flag) {
        firstChannelOfType1 = self.getFirstChannelOfType(id, arg1, VOCAL);
      }
      firstChannelOfType = firstChannelOfType1;
    }
    return firstChannelOfType;
  }
  getDefaultChannel(id, flag, CREATE_INSTANT_INVITE) {
    if (flag === undefined) {
      flag = false;
    }
    let VIEW_CHANNEL = CREATE_INSTANT_INVITE;
    if (CREATE_INSTANT_INVITE === undefined) {
      VIEW_CHANNEL = constants.VIEW_CHANNEL;
    }
    return this.getFirstChannel(id, (channel) => PermissionStore.can(VIEW_CHANNEL, channel.channel), flag);
  }
  getSFWDefaultChannel(id, flag) {
    if (flag === undefined) {
      flag = false;
    }
    let VIEW_CHANNEL = arg2;
    if (arg2 === undefined) {
      let tmp = constants;
      VIEW_CHANNEL = constants.VIEW_CHANNEL;
    }
    return this.getFirstChannel(id, (channel) => {
      const tmp = PermissionStore.can(VIEW_CHANNEL, channel.channel) && !channel.channel.nsfw;
      return tmp;
    }, flag);
  }
  getSelectableChannelIds(guildId) {
    const arr = this.getChannels(guildId)[SELECTABLE];
    return arr.map((channel) => channel.channel.id);
  }
  getSelectableChannels(id) {
    return this.getChannels(id)[SELECTABLE];
  }
  getVocalChannelIds(selfMember) {
    const arr = this.getChannels(selfMember)[VOCAL];
    return arr.map((channel) => channel.channel.id);
  }
  getDirectoryChannelIds(guildId) {
    let mapped;
    if (closure_25[guildId] != null) {
      mapped = arr.map((channel) => channel.channel.id);
    }
    if (mapped == null) {
      mapped = closure_28;
    }
    return mapped;
  }
  hasSelectableChannel(guildId, arg1) {
    const selectableChannelIds = this.getSelectableChannelIds(guildId);
    return selectableChannelIds.includes(arg1);
  }
  hasElevatedPermissions(arg0) {
    return closure_23[arg0] || false;
  }
  hasChannels(arg0) {
    return this.getChannels(arg0).count > 0;
  }
  hasCategories(guild_id) {
    return this.getChannels(guild_id)[ChannelTypes.GUILD_CATEGORY].length > 1;
  }
  getTextChannelNameDisambiguations(guildId) {
    let tmp;
    if (null != guildId) {
      let tmp3 = closure_22[guildId];
      if (tmp3 == null) {
        tmp3 = closure_29;
      }
      tmp = tmp3;
    } else {
      tmp = closure_29;
    }
    return tmp;
  }
}
const prototype = GuildChannelStore.prototype;
GuildChannelStore.displayName = "GuildChannelStore";
let obj4 = {
  BACKGROUND_SYNC: resetAllGuildChannels,
  CHANNEL_SELECT: function handleChannelSelect(guildId) {
    guildId = guildId.guildId;
    let tmp = guildId;
    if (guildId == null) {
      tmp = null;
    }
    c20 = tmp;
    let tmp2 = null != guildId;
    if (tmp2) {
      if (null == closure_21[guildId]) {
        rebuildGuildChannels(guildId);
      }
      tmp2 = tmp4;
    }
    return tmp2;
  },
  CONNECTION_OPEN: resetAllGuildChannels,
  OVERLAY_INITIALIZE: resetAllGuildChannels,
  CACHE_LOADED_LAZY: resetAllGuildChannels,
  GUILD_CREATE: handleGuildUpdates,
  GUILD_UPDATE: handleGuildUpdates,
  GUILD_DELETE: function handleGuildDelete(guild) {
    const id = guild.guild.id;
    delete closure_21[id];
    delete closure_22[id];
    delete closure_23[id];
    delete closure_25[id];
    return true;
  },
  GUILD_MEMBER_UPDATE: function handleGuildMemberUpdate(guildId) {
    guildId = guildId.guildId;
    if (AuthenticationStore.getId() !== guildId.user.id) {
      return false;
    } else {
      closure_21[guildId] = undefined;
      if (guildId === c20) {
        rebuildGuildChannels(guildId);
      }
    }
  },
  CHANNEL_CREATE: handleChannelUpdate,
  CHANNEL_DELETE: handleChannelUpdate,
  CHANNEL_UPDATES: function handleChannelUpdates(arg0) {
    let flag = false;
    const iter = arg0.channels[Symbol.iterator]();
    while (iter !== undefined) {
      let guild_id = iter.next().guild_id;
      let tmp = guild_id;
      if (null != guild_id) {
        closure_21[tmp] = undefined;
        flag = true;
        if (c20 === tmp) {
          let tmp7 = rebuildGuildChannels(tmp);
        }
      }
      continue;
    }
    return flag;
  },
  GUILD_ROLE_CREATE: handleGuildRoleUpdate,
  GUILD_ROLE_UPDATE: handleGuildRoleUpdate,
  GUILD_ROLE_DELETE: handleGuildRoleUpdate,
  IMPERSONATE_UPDATE: handleGuildRoleUpdate,
  IMPERSONATE_STOP: handleGuildRoleUpdate,
  VOICE_CHANNEL_SELECT: function handleVoiceChannelSelect(channelId) {
    let flag;
    channelId = channelId.channelId;
    if (null == channelId) {
      if (null != channelId) {
        const channel = ChannelStore.getChannel(channelId);
        channelId = null;
        let guildId;
        if (channel != null) {
          guildId = channel.getGuildId();
        }
        if (guildId == null) {
          guildId = null;
        }
        let flag2 = null != guildId;
        if (flag2) {
          closure_21[guildId] = undefined;
          flag2 = true;
          if (guildId === c20) {
            rebuildGuildChannels(guildId);
            flag2 = true;
          }
        }
        flag = flag2;
      }
      return flag;
    }
    const channel1 = ChannelStore.getChannel(channelId);
    let guildId1;
    if (channel1 != null) {
      guildId1 = channel1.getGuildId();
    }
    if (guildId1 == null) {
      guildId1 = null;
    }
    flag = null != guildId1;
    if (flag) {
      closure_21[guildId1] = undefined;
      flag = true;
      if (guildId1 === c20) {
        rebuildGuildChannels(guildId1);
        flag = true;
      }
    }
  },
  VOICE_CHANNEL_STATUS_UPDATE: function handleVoiceChannelStatusUpdate(id) {
    const basicChannel = ChannelStore.getBasicChannel(id.id);
    const tmp2 = null != basicChannel && null != basicChannel.guild_id;
    if (tmp2) {
      rebuildGuildChannels(basicChannel.guild_id);
    }
  },
  VOICE_STATE_UPDATES: function handleVoiceStateUpdates(voiceStates) {
    let sessionId;
    voiceStates = voiceStates.voiceStates;
    return voiceStates.reduce((acc, channelId) => {
      channelId = channelId.channelId;
      let tmp = acc;
      if (sessionId.getSessionId() === channelId.sessionId) {
        channel = channel.getChannel(channelId);
        let guildId;
        if (channel != null) {
          guildId = channel.getGuildId();
        }
        if (guildId == null) {
          guildId = null;
        }
        let flag = null != guildId;
        if (flag) {
          closure_1_21[guildId] = undefined;
          flag = true;
          if (guildId === closure_1_20) {
            rebuildGuildChannels(guildId);
            flag = true;
          }
        }
        if (!flag) {
          flag = acc;
        }
        tmp = flag;
      }
      return tmp;
    }, false);
  }
};
const guildChannelStore = new GuildChannelStore(DispatcherDefault, obj4);
const result = size.fileFinishedImporting("stores/GuildChannelStore.tsx");

export default guildChannelStore;
export const GUILD_SELECTABLE_CHANNELS_KEY = "SELECTABLE";
export const GUILD_VOCAL_CHANNELS_KEY = "VOCAL";
