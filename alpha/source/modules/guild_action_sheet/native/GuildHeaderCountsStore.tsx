// Module ID: 15775
// Function ID: 15776
// Name: GuildHeaderCountsStore
// Dependencies: [7871, 5151, 5668, 1391, 5491, 504, 572, 2]

// Module 15775 (GuildHeaderCountsStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import ChannelMemberStore from "ChannelMemberStore" /* 7871 */;
import ChannelStore from "ChannelStore" /* 5151 */;
import GuildMemberCountStore from "GuildMemberCountStore" /* 5668 */;
import UserStore from "UserStore" /* 1391 */;
import VoiceStateStore from "VoiceStateStore" /* 5491 */;
import size from "module_2" /* 2 */;

let closure_6;

const obj = {};
const metroRequire = obj;
const PersistedStore = get_initializedDefault.PersistedStore;
class GuildHeaderCountsStore extends PersistedStore {
  initialize() {
    let tmp = arg0;
    if (arg0 === undefined) {
      tmp = obj;
    }
    this.waitFor(GuildMemberCountStore, ChannelMemberStore, UserStore, ChannelStore, VoiceStateStore, ChannelMemberStore);
    if (tmp == null) {
      tmp = obj;
    }
    closure_6 = tmp;
  }
  getState() {
    return closure_6;
  }
  getActiveChannelsCount(arg0) {
    let activeChannelsCount;
    if (closure_6[arg0] != null) {
      activeChannelsCount = tmp.activeChannelsCount;
    }
    return activeChannelsCount;
  }
  getOnlineCount(arg0) {
    let onlineCount;
    if (closure_6[arg0] != null) {
      onlineCount = tmp.onlineCount;
    }
    return onlineCount;
  }
  getMemberCount(arg0) {
    let memberCount;
    if (closure_6[arg0] != null) {
      memberCount = tmp.memberCount;
    }
    return memberCount;
  }
}
const prototype = GuildHeaderCountsStore.prototype;
GuildHeaderCountsStore.displayName = "GuildHeaderCountsStore";
GuildHeaderCountsStore.persistKey = "GuildHeaderCountsStore";
const obj2 = {
  GUILD_HEADER_MEMBER_COUNT: function handleMemberCount(guildId) {
    guildId = guildId.guildId;
    const count = guildId.count;
    if (null == closure_6[guildId]) {
      closure_6[guildId] = { activeChannelsCount: "fileBytes", onlineCount: "AnalyticEvents", memberCount: "AnalyticEvents" };
    }
    closure_6[guildId].memberCount = count;
  },
  GUILD_HEADER_ONLINE_COUNT: function handleOnlineCount(guildId) {
    guildId = guildId.guildId;
    const count = guildId.count;
    if (null == closure_6[guildId]) {
      closure_6[guildId] = { activeChannelsCount: "fileBytes", onlineCount: "AnalyticEvents", memberCount: "AnalyticEvents" };
    }
    closure_6[guildId].onlineCount = count;
  },
  GUILD_HEADER_ACTIVE_CHANNELS_COUNT: function handleActiveChannelsCount(guildId) {
    guildId = guildId.guildId;
    const count = guildId.count;
    if (null == closure_6[guildId]) {
      closure_6[guildId] = { activeChannelsCount: "fileBytes", onlineCount: "AnalyticEvents", memberCount: "AnalyticEvents" };
    }
    closure_6[guildId].activeChannelsCount = count;
  }
};
const guildHeaderCountsStore = new GuildHeaderCountsStore(DispatcherDefault, obj2);
const result = size.fileFinishedImporting("modules/guild_action_sheet/native/GuildHeaderCountsStore.tsx");

export default guildHeaderCountsStore;
