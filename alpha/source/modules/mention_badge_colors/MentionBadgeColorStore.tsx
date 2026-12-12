// Module ID: 15697
// Function ID: 15698
// Name: MentionBadgeColorStore
// Dependencies: [9093, 5093, 5156, 9092, 6168, 5432, 5186, 6100, 1389, 15698, 15700, 15699, 11, 5068, 15701, 504, 572, 2]

// Module 15697 (MentionBadgeColorStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import UserSettings from "UserSettings" /* 5068 */;
import ReadStateStore2 from "ReadStateStore" /* 5432 */;
import MentionBadgeIndex from "MentionBadgeIndex" /* 15698 */;
import _slicedToArray from "_slicedToArray" /* 15700 */;
import RecentMentionsStore from "RecentMentionsStore" /* 9093 */;
import ChannelStore_mod from "ChannelStore" /* 5093 */;
import GuildMemberStore from "GuildMemberStore" /* 5156 */;
import GuildReadStateStore_mod from "GuildReadStateStore" /* 9092 */;
import MessageStore from "MessageStore" /* 6168 */;
import RelationshipStore from "RelationshipStore" /* 5186 */;
import UserGuildSettingsStore from "UserGuildSettingsStore" /* 6100 */;
import UserStore from "UserStore" /* 1389 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
const ReadStateStore_mod = ReadStateStore2;
let _require, set;

function updateChannel(arg0) {
  let closure_0;
  let deleteResult1;
  let messages;
  let result1;
  let value;
  let obj = ReadStateStore;
  if (0 === ReadStateStore.getMentionCount(arg0)) {
    mentionBadgeCache.delete(arg0);
    deleteResult1 = mentionBadgeIndex.delete(arg0);
  } else {
    set = mentionBadgeIndex.set;
    const channel = ChannelStore.getChannel(arg0);
    let guildId;
    if (channel != null) {
      guildId = channel.getGuildId();
    }
    if (guildId == null) {
      guildId = null;
    }
    let obj2 = { guildId, kind: value };
    _require = arg0;
    const isMentionLowImportance = obj.getIsMentionLowImportance(arg0);
    const tmp3 = UserStore;
    const currentUser = UserStore.getCurrentUser();
    if (null == currentUser) {
      const MentionBadgeKind = require("MentionBadgeKind").MentionBadgeKind;
      value = isMentionLowImportance ? MentionBadgeKind.LOW_IMPORTANCE : MentionBadgeKind.UNKNOWN;
    } else {
      let roles;
      const channel1 = obj3.getChannel(arg0);
      let guildId1;
      if (channel1 != null) {
        guildId1 = channel1.getGuildId();
      }
      let tmp6;
      if (null != guildId1) {
        let tmp7 = result1;
        const selfMember = result1.getSelfMember(guildId1);
        roles = undefined;
        if (selfMember != null) {
          roles = selfMember.roles;
        }
        tmp6 = roles;
      }
      roles = tmp6;
      let tmp10 = UserGuildSettingsStore;
      const result = UserGuildSettingsStore.isSuppressEveryoneEnabled(guildId1);
      ChannelStore = result;
      result1 = UserGuildSettingsStore.isSuppressRolesEnabled(guildId1);
      const ackMessageIdResult = obj.ackMessageId(arg0);
      GuildReadStateStore = ackMessageIdResult;
      let tmp14 = messages;
      messages = messages.getMessages(arg0);
      const recentForResult = mentionBadgeCache.recentFor(arg0, roles.getMentions());
      ReadStateStore = recentForResult;
      let items = [messages, recentForResult, , , , , , , ];
      const get = mentionBadgeCache.get;
      items[2] = obj.getMentionCount(arg0);
      items[3] = ackMessageIdResult;
      items[4] = tmp6;
      items[5] = ChannelStore.getChannel(arg0);
      items[6] = isMentionLowImportance;
      items[7] = result;
      items[8] = result1;
      value = get(arg0, items, () => {
        let id;
        let num3;
        let num4;
        set = new Set(roles);
        const _Map = Map;
        let items = [...messages.toArray()];
        let items1 = closure_8;
        if (closure_8 == null) {
          items1 = [];
        }
        HermesBuiltin.arraySpread(items, items1, tmp2);
        const found = items.filter((channel_id) => {
          let tmp = channel_id.channel_id === set && channel_id.author.id !== id.id;
          if (tmp) {
            let tmp5 = null == closure_1_6;
            if (!tmp5) {
              const obj = isMentionLowImportance(currentUser[12]);
              tmp5 = obj.compare(channel_id.id, tmp3) > 0;
            }
            tmp = tmp5;
          }
          if (tmp) {
            tmp = shouldBadgeMessage(channel_id, id);
          }
          return tmp;
        });
        const _Map1 = new _Map(found.map((id) => {
          const items = [id.id, id];
          return items;
        }));
        let num = 0;
        if (isMentionLowImportance) {
          num = 1;
        }
        let obj = { lowImportance: num, unknown: Math.max(0, ReadStateStore.getMentionCount(set) - _Map1.size) };
        const values = _Map1.values();
        const iter = values[Symbol.iterator]();
        const nextResult = iter.next();
        while (iter !== undefined) {
          let tmp6 = nextResult;
          let tmp9 = closure_0(currentUser[11]);
          let mentions = nextResult.mentions;
          let getMentionBadgeKind = tmp9.getMentionBadgeKind;
          let num2 = 0;
          if (mentions.includes(currentUser.id)) {
            num2 = 1;
          }
          let obj2 = { direct: num2, everyone: num3, role: num4 };
          num3 = 0;
          if (tmp6.mentionEveryone) {
            num3 = 0;
            if (!closure_4) {
              num3 = 1;
            }
          }
          num4 = 0;
          if (!result1) {
            let mentionRoles = tmp6.mentionRoles;
            num4 = 0;
            if (mentionRoles.some((item) => set.has(item))) {
              num4 = 1;
            }
          }
          let mentionBadgeKind = getMentionBadgeKind(obj2);
          let num5 = obj[mentionBadgeKind];
          if (num5 == null) {
            num5 = 0;
          }
          obj[mentionBadgeKind] = num5 + 1;
          continue;
        }
        const obj4 = closure_0(currentUser[11]);
        return obj4.getMentionBadgeKind(obj);
      });
    }
    deleteResult1 = set(arg0, obj2);
  }
  return deleteResult1;
}
function scan() {
  const storeChangeSentinel = GuildReadStateStore.getStoreChangeSentinel();
  const mentions = RecentMentionsStore.getMentions();
  let flag = false;
  const items = [...mentionBadgeIndex.keys(), ...ReadStateStore.getMentionChannelIds()];
  set = new Set(items);
  for (const item10031 of set) {
    let tmp3 = updateChannel(item10031) || flag;
    flag = tmp3;
    continue;
  }
  return flag;
}
function reset() {
  c15 = false;
  c16 = null;
  c17 = null;
  mentionBadgeIndex.clear();
  mentionBadgeCache.clear();
  return c15;
}
function rebuild() {
  let tmp = c15;
  if (tmp) {
    let tmp4 = c16 !== GuildReadStateStore.getStoreChangeSentinel() || c17 !== RecentMentionsStore.getMentions();
    if (tmp4) {
      let flag;
      const EnableContextualMentionBadgeColors = UserSettings.EnableContextualMentionBadgeColors;
      let enabled = EnableContextualMentionBadgeColors.getSetting();
      const tmp7 = require;
      if (enabled) {
        const tmp7Result = tmp7(15701);
        enabled = tmp7Result.getMentionBadgeColorsConfig("mention_badge_color_store").enabled;
      }
      if (enabled) {
        flag = scan();
      } else {
        flag = false;
        c15 = false;
        c16 = null;
        c17 = null;
        mentionBadgeIndex.clear();
        mentionBadgeCache.clear();
      }
      tmp4 = flag;
    }
    tmp = tmp4;
  }
  return tmp;
}
let ChannelStore = ChannelStore_mod;
let GuildReadStateStore = GuildReadStateStore_mod;
let ReadStateStore = ReadStateStore_mod;
const shouldBadgeMessage = ReadStateStore2.shouldBadgeMessage;
const mentionBadgeIndex = new MentionBadgeIndex.MentionBadgeIndex();
const mentionBadgeCache = new _slicedToArray.MentionBadgeCache();
let c15 = false;
let c16 = null;
let c17 = null;
const Store = get_initializedDefault.Store;
class MentionBadgeColorStore extends Store {
  initialize() {
    this.waitFor(ChannelStore, GuildMemberStore, GuildReadStateStore, MessageStore, ReadStateStore, RecentMentionsStore, RelationshipStore, UserGuildSettingsStore, UserStore);
    const items = [GuildReadStateStore, ReadStateStore, RecentMentionsStore];
    this.syncWith(items, rebuild);
  }
  getChannelKind(arg0) {
    const tmp = c15;
    if (!tmp) {
      c15 = true;
      scan();
    }
    return mentionBadgeIndex.getChannel(arg0);
  }
  getGuildsKind(arg0) {
    const tmp = c15;
    if (!tmp) {
      c15 = true;
      scan();
    }
    return mentionBadgeIndex.getGuilds(arg0);
  }
}
const prototype = MentionBadgeColorStore.prototype;
MentionBadgeColorStore.displayName = "MentionBadgeColorStore";
let obj = { CONNECTION_OPEN: reset, LOGOUT: reset };
const mentionBadgeColorStore = new MentionBadgeColorStore(DispatcherDefault, obj);
let result = size.fileFinishedImporting("modules/mention_badge_colors/MentionBadgeColorStore.tsx");

export default mentionBadgeColorStore;
