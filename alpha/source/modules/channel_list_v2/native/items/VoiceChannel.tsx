// Module ID: 18786
// Function ID: 18787
// Name: VoiceChannel
// Dependencies: [5, 19, 17, 9901, 5259, 5506, 6195, 5524, 5892, 1071, 21, 575, 6879, 6780, 2127, 9234, 9248, 18785, 18787, 10034, 504, 18778, 10742, 18789, 6819, 8553, 9367, 1259, 18779, 18668, 10789, 1114, 5943, 18679, 18673, 13277, 2]

// Module 18786 (VoiceChannel)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import SortedVoiceStateStore2 from "SortedVoiceStateStore" /* 5524 */;
import getChannelA11yLabelDefault from "getChannelA11yLabel" /* 9367 */;
import openChannelLongPressActionSheet from "openChannelLongPressActionSheet" /* 10789 */;
import useEmbeddedAppsForChannelDefault from "useEmbeddedAppsForChannel" /* 13277 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react_mod from "react" /* 19 */;
import CollapsedVoiceChannelStore from "CollapsedVoiceChannelStore" /* 9901 */;
import PermissionStore from "PermissionStore" /* 5259 */;
import ReadStateStore from "ReadStateStore" /* 5506 */;
import UserGuildSettingsStore from "UserGuildSettingsStore" /* 6195 */;
import RedesignChannelListConstants from "RedesignChannelListConstants" /* 5892 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
const SortedVoiceStateStore = SortedVoiceStateStore2;

let CHANNEL_MARGIN_VERTICAL;
let closure_12;
let closure_14;
let closure_15;
let closure_16;
let closure_17;
let map1;
let obj2;
let obj3;
let obj = function _handleVoiceChannelPress() {
  let paths;
  obj = _asyncToGenerator(async (arg0) => {
    let closure_1;
    let guildId = arg0;
    let c2 = 0;
    let c3 = 0;
    return (async (arg0, value) => {
      guildId = guildId.getGuildId();
      if (null != guildId) {
        const obj4 = require("useShowMemberVerificationGate");
        const tmp9 = require;
        if (obj4.shouldShowMembershipVerificationGate(guildId)) {
          c2 = 1;
          c3 = 1;
          const obj5 = { value: tmp9(paths[14])(paths[13], paths.paths), done: false };
          return obj5;
        }
      }
      await require("asyncRequire")(paths[15], paths.paths);
      value.openGuildVoiceModal(guildId, "Channel List");
      await "JSON";
      return value.openMemberVerificationModal(guildId);
    })();
  });
  return obj(...arguments);
};
let react = react_mod;
const View = react_native.View;
const NO_VOICE_STATES = SortedVoiceStateStore2.NO_VOICE_STATES;
({ CHANNEL_SUBTITLE_TEXT_VARIANT: closure_12, CHANNEL_MARGIN_VERTICAL } = RedesignChannelListConstants);
({ AnalyticEvents: map1, Permissions: closure_14 } = Constants);
({ Fragment: closure_15, jsxs: closure_16, jsx: closure_17 } = Fragment);
obj = { channelInfo: obj2, voiceStates: { marginLeft: 36, marginTop: -4, marginBottom: 2 }, voiceStatesCollapsed: { marginLeft: 16 }, container: obj3 };
obj2 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, maxHeight: 1 };
obj3 = { marginVertical: CHANNEL_MARGIN_VERTICAL, marginHorizontal: 8, borderRadius: nativeDefault.radii.md };
let closure_20 = react.memo(function VoiceChannel(channel) {
  let c4;
  let collapsed;
  let embeddedActivitiesCount;
  let intl;
  let items2;
  let items4;
  let locked;
  let mentionCount;
  let obj12;
  let obj14;
  let obj16;
  let resolvedUnreadSetting;
  let selected;
  let subtitle;
  let tmp24Result;
  let tmp26;
  let voiceStates;
  channel = channel.channel;
  ({ selected, collapsed, subtitle, embeddedActivitiesCount: importDefault } = channel);
  let ensureSyncedChannelVoiceStates;
  react = undefined;
  let gameMentionsAsPlainText;
  ({ locked, voiceStates } = channel);
  obj = channel(ensureSyncedChannelVoiceStates[16]);
  const activeEvent = obj.useActiveEvent(channel.id);
  const obj2 = channel(ensureSyncedChannelVoiceStates[17]);
  const startTime = obj2.useStartTime(channel);
  let obj3 = channel(ensureSyncedChannelVoiceStates[18]);
  ensureSyncedChannelVoiceStates = obj3.useEnsureSyncedChannelVoiceStates(channel.id, voiceStates);
  const obj4 = channel(ensureSyncedChannelVoiceStates[19]);
  const isConnectedToVoiceChannel = obj4.useIsConnectedToVoiceChannel(channel);
  const items = [ReadStateStore, UserGuildSettingsStore];
  const items1 = [channel];
  const obj5 = channel(ensureSyncedChannelVoiceStates[20]);
  const stateFromStoresObject = obj5.useStateFromStoresObject(items, () => {
    obj = { hasUnread: ReadStateStore.hasUnread(channel.id), mentionCount: ReadStateStore.getMentionCount(channel.id), resolvedUnreadSetting: UserGuildSettingsStore.resolveUnreadSetting(channel) };
    return obj;
  }, items1);
  let hasUnread = stateFromStoresObject.hasUnread;
  ({ mentionCount: c4, resolvedUnreadSetting } = stateFromStoresObject);
  const obj6 = channel(ensureSyncedChannelVoiceStates[21]);
  const channelSubtitleData = obj6.getChannelSubtitleData(subtitle);
  let type;
  if (subtitle != null) {
    type = subtitle.type;
  }
  let text = null;
  if ("voice" === type) {
    text = null;
    if (subtitle.text.length > 0) {
      text = subtitle.text;
    }
  }
  const tmpResult = channel(ensureSyncedChannelVoiceStates[22]);
  gameMentionsAsPlainText = tmpResult.useGameMentionsAsPlainText(text);
  const tmpResult4 = channel(ensureSyncedChannelVoiceStates[23]);
  const inlineCustomEmojiLayout = tmpResult4.useInlineCustomEmojiLayout(textVariant);
  let tmp13 = null;
  if (null != gameMentionsAsPlainText) {
    const obj7 = { children: items2 };
    items2 = [tmp(tmp2[23]).INLINE_CUSTOM_EMOJI_LINE_ANCHOR, ];
    const obj8 = { channelId: channel.id, linkVariant: textVariant, textVariant };
    const parseVoiceChannelStatus = require("MarkupUtils").parseVoiceChannelStatus;
    require("MarkupUtils");
    const merged = Object.assign(inlineCustomEmojiLayout);
    items2[1] = parseVoiceChannelStatus(gameMentionsAsPlainText, true, obj8);
    tmp13 = closure_16(closure_15, obj7);
  }
  const items3 = [, , ];
  const obj9 = {
    expensive() {
      obj = { channel, unread: hasUnread, mentionCount, voiceStates: ensureSyncedChannelVoiceStates, embeddedActivitiesCount: importDefault };
      return getChannelA11yLabelDefault(obj);
    },
    cheap: channel.name
  };
  ({ id: arr5[0], guild_id: arr5[1] } = channel);
  items3[2] = gameMentionsAsPlainText;
  const tmpResult5 = channel(ensureSyncedChannelVoiceStates[25]);
  const accessibilityLabelOrCheapFallbackUnsafe = tmpResult5.getAccessibilityLabelOrCheapFallbackUnsafe(obj9);
  const effect = react.useEffect(() => {
    if (null !== gameMentionsAsPlainText) {
      const obj3 = { guild_id: null, channel_id: null };
      ({ guild_id: obj2.guild_id, id: obj2.channel_id } = channel);
      obj = AnalyticsUtilsDefault;
      obj.track(map1.VOICE_CHANNEL_TOPIC_VIEWED, obj3);
    }
  }, items3);
  if (tmp13 == null) {
    let subtitle1;
    if (channelSubtitleData != null) {
      subtitle1 = channelSubtitleData.subtitle;
    }
    tmp13 = subtitle1;
  }
  const obj10 = {
    onPress() {
      function handleVoiceChannelPress() {
        return closure_1_19(...arguments);
      }
      return handleVoiceChannelPress(channel);
    },
    onLongPress() {
      obj = openChannelLongPressActionSheet;
      const result = obj.openChannelLongPressActionSheet(channel.id);
    },
    style: obj.container,
    accessible: true,
    accessibilityRole: "button",
    accessibilityLabel: accessibilityLabelOrCheapFallbackUnsafe,
    accessibilityHint: intl.string(channel(ensureSyncedChannelVoiceStates[31]).t["9C444m"]),
    channel,
    selected,
    locked,
    unread: hasUnread,
    resolvedUnreadSetting,
    subtitle: tmp13,
    isChannelLive: null != activeEvent || null != startTime,
    channelInfo: tmp26,
    children: tmp24Result
  };
  tmp26 = closure_17(require("ChannelInfo"), { channel, isChannelSelected: selected, isChannelCollapsed: collapsed, voiceStates: ensureSyncedChannelVoiceStates, enableConnectedUserLimit: true, enableActivities: true });
  const tmp27 = require("ChannelItem");
  intl = tmp(tmp2[31]).intl;
  if (hasUnread) {
    hasUnread = isConnectedToVoiceChannel;
  }
  tmp24Result = null;
  if (0 !== ensureSyncedChannelVoiceStates.length) {
    if (collapsed) {
      const obj11 = { channels: items4, selectedChannelId: null, selectedVoiceChannelId: null, voiceStates: obj12 };
      items4 = [channel];
      obj12 = {};
      obj12[channel.id] = ensureSyncedChannelVoiceStates;
      const obj13 = { style: obj.voiceStatesCollapsed, children: closure_17(require("VoiceUserSummary"), obj14) };
      const tmpResult6 = channel(ensureSyncedChannelVoiceStates[32]);
      const summarizedVoiceUsers = tmpResult6.computeSummarizedVoiceUsers(obj11);
      obj14 = { users: summarizedVoiceUsers, max: 8, guildId: channel.guild_id, renderIcon: false };
      tmp24Result = tmp24(gameMentionsAsPlainText, obj13);
    } else {
      const obj15 = { style: obj.voiceStates, children: closure_17(require("VoiceUsers"), obj16) };
      obj16 = { channel, collapsed, voiceStates: ensureSyncedChannelVoiceStates };
      tmp24Result = tmp24(gameMentionsAsPlainText, obj15);
    }
  }
  return closure_17(tmp27, obj10);
});
const memoResult = react.memo(function ConnectedVoiceChannel(channel) {
  let bypassLimit;
  let collapsed;
  let locked;
  let num;
  let selected;
  let subtitle;
  let tmp5;
  channel = channel.channel;
  ({ selected, subtitle } = channel);
  obj = channel(504);
  const items = [SortedVoiceStateStore];
  const items1 = [channel.guild_id];
  const stateFromStores = obj.useStateFromStores(items, () => SortedVoiceStateStore.getVoiceStates(channel.guild_id), items1);
  const arr3 = useEmbeddedAppsForChannelDefault(channel);
  const items2 = [PermissionStore, CollapsedVoiceChannelStore];
  const obj2 = channel(504);
  const stateFromStoresObject = obj2.useStateFromStoresObject(items2, () => {
    obj = { locked: !PermissionStore.can(constants.CONNECT, channel), bypassLimit: PermissionStore.can(constants.MOVE_MEMBERS, channel), collapsed: CollapsedVoiceChannelStore.isCollapsed(channel.id) };
    return obj;
  });
  const obj3 = { channel, embeddedActivitiesCount: num, collapsed, voiceStates: tmp5, selected, locked, bypassLimit, subtitle };
  num = undefined;
  ({ locked, bypassLimit, collapsed } = stateFromStoresObject);
  const tmp3 = closure_17;
  const tmp4 = closure_20;
  if (arr3 != null) {
    num = arr3.length;
  }
  if (num == null) {
    num = 0;
  }
  tmp5 = stateFromStores[channel.id];
  if (tmp5 == null) {
    tmp5 = NO_VOICE_STATES;
  }
  return tmp3(tmp4, obj3);
});
let result = size.fileFinishedImporting("modules/channel_list_v2/native/items/VoiceChannel.tsx");

export default memoResult;
export const VOICE_USERS_MARGIN_TOP = -4;
export const VOICE_USERS_MARGIN_BOTTOM = 2;
