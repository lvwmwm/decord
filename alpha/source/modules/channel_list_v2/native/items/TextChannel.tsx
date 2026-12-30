// Module ID: 19055
// Function ID: 19056
// Name: TextChannel
// Dependencies: [19, 17, 5249, 5303, 5250, 5330, 5577, 6266, 5963, 21, 5398, 575, 18941, 6966, 6921, 13888, 504, 6904, 8191, 19056, 5966, 1112, 10879, 18940, 11255, 14399, 19058, 11440, 6023, 9457, 5926, 19060, 19061, 6877, 13889, 9363, 5547, 8273, 7107, 1114, 14369, 2]

// Module 19055 (TextChannel)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import RoutingSourcesDefault from "RoutingSources" /* 1112 */;
import transitionToChannel2 from "transitionToChannel" /* 5966 */;
import useChannelRoleSubscriptionStatus from "useChannelRoleSubscriptionStatus" /* 6904 */;
import ChannelActionCreatorsDefault from "ChannelActionCreators" /* 8191 */;
import openChannelLongPressActionSheet from "openChannelLongPressActionSheet" /* 10879 */;
import closeAndExitAppChannelDefault from "closeAndExitAppChannel" /* 14369 */;
import preloadChannelAppFrame from "preloadChannelAppFrame" /* 19056 */;
import react from "react" /* 19 */;
import EmbeddedActivitiesStore from "EmbeddedActivitiesStore" /* 5249 */;
import GatedChannelStore from "GatedChannelStore" /* 5303 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import PermissionStore from "PermissionStore" /* 5330 */;
import ReadStateStore from "ReadStateStore" /* 5577 */;
import UserGuildSettingsStore from "UserGuildSettingsStore" /* 6266 */;
import RedesignChannelListConstants from "RedesignChannelListConstants" /* 5963 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

let closure_12;
let closure_14;
let map1;
let unpackModuleId;
const View = react_native.View;
({ CHANNEL_MARGIN_VERTICAL: unpackModuleId, CHANNEL_TITLE_LINE_HEIGHT: closure_12 } = RedesignChannelListConstants);
({ jsx: map1, jsxs: closure_14 } = Fragment);
let closure_15 = createStyles.createStyles((arg0, arg1) => {
  let num;
  let obj7;
  let rect;
  const obj = { container: { position: "relative", marginVertical: unpackModuleId, marginHorizontal: 8, borderRadius: nativeDefault.modules.mobile.CHANNEL_ITEM_RADIUS, flexGrow: 1 }, selected: { backgroundColor: nativeDefault.colors.MOBILE_CHANNEL_ITEM_BACKGROUND_SELECTED }, selectedBorder: rect, row: { padding: 8, flexDirection: "row", alignItems: "center" }, rowWithSubtitle: { flexGrow: 1, paddingVertical: 6 }, containerWithClose: { flexDirection: "row", alignItems: "center" }, pressableWithClose: { flex: 1, borderRadius: nativeDefault.modules.mobile.CHANNEL_ITEM_RADIUS }, appCloseButton: { marginEnd: nativeDefault.space.PX_4 }, appSoundIcon: { marginStart: nativeDefault.space.PX_4 }, channelLabel: { flexDirection: "column", flex: 1 }, channelLabelText: obj7 };
  ({ position: "relative", marginVertical: unpackModuleId, marginHorizontal: 8, borderRadius: nativeDefault.modules.mobile.CHANNEL_ITEM_RADIUS, flexGrow: 1 });
  ({ backgroundColor: nativeDefault.colors.MOBILE_CHANNEL_ITEM_BACKGROUND_SELECTED });
  rect = { position: "absolute", top: 0, bottom: 0, left: 0, right: 0, borderRadius: nativeDefault.modules.mobile.CHANNEL_ITEM_RADIUS };
  ({ flex: 1, borderRadius: nativeDefault.modules.mobile.CHANNEL_ITEM_RADIUS });
  ({ marginEnd: nativeDefault.space.PX_4 });
  obj7 = { textAlign: "left", flex: 1, lineHeight, opacity: num };
  num = 1;
  ({ marginStart: nativeDefault.space.PX_4 });
  if (arg0) {
    num = 1;
    if (!arg1) {
      num = 0.5;
    }
  }
  return obj;
});
const memoResult = react.memo(function TextChannel(channel) {
  let BookCheckIcon;
  let WaveformSlashIcon;
  let channelIcon;
  let combined;
  let combined1;
  let frameId;
  let hasUnread;
  let isSubscriptionGated;
  let isSuggestedSection;
  let items10;
  let items12;
  let items13;
  let items6;
  let items7;
  let mentionCount;
  let muted;
  let needSubscriptionToAccess;
  let num;
  let obj13;
  let obj15;
  let obj18;
  let obj20;
  let resolvedUnreadSetting;
  let runningLabel;
  let selected;
  let subtitle;
  let tmp2Result14;
  let userMuted;
  channel = channel.channel;
  ({ muted, selected, subtitle, isSuggestedSection } = channel);
  const isRulesChannel = channel.isRulesChannel;
  const tmp = closure_15(muted, selected);
  const id = channel.id;
  const guild_id = channel.guild_id;
  const tmp2 = channel;
  let tmp3 = id;
  let obj = channel(id[16]);
  const items = [ChannelStore, GatedChannelStore, PermissionStore, ReadStateStore, UserGuildSettingsStore, EmbeddedActivitiesStore];
  const items1 = [channel, id];
  const stateFromStoresObject = obj.useStateFromStoresObject(items, () => {
    let isSubscriptionGated;
    let needSubscriptionToAccess;
    let num;
    const obj = useChannelRoleSubscriptionStatus;
    const channelRoleSubscriptionStatus = obj.getChannelRoleSubscriptionStatus(id, ChannelStore, GatedChannelStore, PermissionStore);
    const obj2 = { hasUnread: ReadStateStore.hasUnread(id), mentionCount: ReadStateStore.getMentionCount(id), resolvedUnreadSetting: UserGuildSettingsStore.resolveUnreadSetting(channel), embeddedActivitiesCount: num, isSubscriptionGated, needSubscriptionToAccess };
    ({ isSubscriptionGated, needSubscriptionToAccess } = channelRoleSubscriptionStatus);
    num = 0;
    if (null != channel) {
      num = 0;
      if (null != channel.id) {
        num = 0;
        if ("" !== channel.id) {
          const embeddedActivitiesForChannel = EmbeddedActivitiesStore.getEmbeddedActivitiesForChannel(tmp2.id);
          let num2;
          if (embeddedActivitiesForChannel != null) {
            num2 = embeddedActivitiesForChannel.length;
          }
          if (num2 == null) {
            num2 = 0;
          }
          num = num2;
        }
      }
    }
    return obj2;
  }, items1);
  ({ hasUnread, mentionCount, isSubscriptionGated, needSubscriptionToAccess, resolvedUnreadSetting } = stateFromStoresObject);
  const items2 = [id, guild_id];
  const embeddedActivitiesCount = stateFromStoresObject.embeddedActivitiesCount;
  const callback = guild_id.useCallback(() => {
    const obj = ChannelActionCreatorsDefault;
    obj.preload(guild_id, id);
    const obj2 = preloadChannelAppFrame;
    const result = obj2.preloadChannelAppFrame(id);
  }, items2);
  const items3 = [id, isSuggestedSection];
  const callback1 = guild_id.useCallback(() => {
    let tmp4;
    const transitionToChannel = transitionToChannel2.transitionToChannel;
    transitionToChannel2;
    const tmp3 = id;
    if (isSuggestedSection) {
      tmp4 = { source: RoutingSourcesDefault.CHANNEL_LIST_SUGGESTED_SECTION };
      const obj = { source: RoutingSourcesDefault.CHANNEL_LIST_SUGGESTED_SECTION };
    }
    transitionToChannel(tmp3, tmp4);
  }, items3);
  const items4 = [id];
  const callback2 = guild_id.useCallback(() => {
    const obj = openChannelLongPressActionSheet;
    const result = obj.openChannelLongPressActionSheet(id);
  }, items4);
  const tmp2Result = tmp2(tmp3[23]);
  const channelMode = tmp2Result.getChannelMode({ muted, selected, unread: tmp8, resolvedUnreadSetting, mentionCount, locked: false, channel });
  const tmp2Result8 = tmp2(tmp3[24]);
  const isActivitiesInTextEnabled = tmp2Result8.useIsActivitiesInTextEnabled(id);
  ({ frameId, runningLabel, userMuted } = isSuggestedSection(tmp3[25])(channel));
  isSuggestedSection(tmp3[25])(channel);
  if (userMuted) {
    WaveformSlashIcon = tmp2(tmp3[26]).WaveformSlashIcon;
  } else {
    WaveformSlashIcon = null;
    if (tmp13) {
      WaveformSlashIcon = tmp2(tmp3[27]).WaveformIcon;
    }
  }
  const tmp15 = null != runningLabel;
  if (isRulesChannel) {
    channelIcon = tmp11(tmp3[12]);
    BookCheckIcon = tmp2(tmp3[13]).BookCheckIcon;
  } else {
    const tmp2Result9 = tmp2(tmp3[14]);
    channelIcon = tmp2Result9.getChannelIcon(channel, { isRulesChannel: false });
    const tmp2Result10 = tmp2(tmp3[14]);
    BookCheckIcon = tmp2Result10.getChannelIconComponent(channel, { isRulesChannel: false });
  }
  const tmp2Result11 = tmp2(tmp3[15]);
  let obj2 = { channel, unread: hasUnread, mentionCount, embeddedActivitiesCount: num, isSubscriptionGated, needSubscriptionToAccess };
  num = 0;
  const BaseChannelIconResult = tmp2Result11.BaseChannelIcon({ mode: channelMode, source: channelIcon, IconComponent: BookCheckIcon, isChannelLive: tmp15 });
  const tmp18 = isSuggestedSection(tmp3[28])(channel);
  const tmp11Result3 = isSuggestedSection(tmp3[29]);
  if (isActivitiesInTextEnabled) {
    num = embeddedActivitiesCount;
  }
  const tmp11Result1Result = tmp11Result3(obj2);
  const obj3 = { experimental_useNativeText: true, lineClamp: 1, style: tmp.channelLabelText, children: tmp18 };
  const Text = tmp2(tmp3[30]).Text;
  const tmp2Result12 = tmp2(tmp3[15]);
  const merged = Object.assign(tmp2Result12.useChannelNameTextProps(channelMode));
  const tmp23 = closure_13(Text, obj3);
  const items5 = [tmp.row, ];
  const obj4 = { style: items5, children: items6 };
  const tmp26 = null != subtitle && tmp.rowWithSubtitle;
  items5[1] = tmp26;
  items6 = [BaseChannelIconResult, , , ];
  let tmp24Result = tmp23;
  if (null != subtitle) {
    const obj5 = { style: tmp.channelLabel, children: items7 };
    items7 = [tmp23, ];
    const obj6 = { experimental_useNativeText: true, lineClamp: 1, children: tmp2Result14.getChannelSubtitleData(subtitle).subtitle };
    const Text2 = tmp2(tmp3[30]).Text;
    const tmp2Result13 = tmp2(tmp3[15]);
    const merged1 = Object.assign(tmp2Result13.getChannelSubtitleTextProps(channelMode));
    tmp2Result14 = tmp2(tmp3[31]);
    items7[1] = closure_13(Text2, obj6);
    tmp24Result = tmp24(tmp25, obj5);
  }
  items6[1] = tmp24Result;
  let tmp21Result = null;
  if (null != WaveformSlashIcon) {
    const colors = tmp11(tmp3[11]).colors;
    const obj7 = { size: "xs", color: userMuted ? colors.ICON_MUTED : colors.ICON_FEEDBACK_POSITIVE, style: tmp.appSoundIcon };
    tmp21Result = tmp21(WaveformSlashIcon, obj7);
  }
  items6[2] = tmp21Result;
  items6[3] = closure_13(isSuggestedSection(tmp3[32]), { channel, isChannelSelected: selected, muted, isSubscriptionGated, needSubscriptionToAccess, enableActivities: isActivitiesInTextEnabled });
  const tmp24Result2 = closure_14(View, obj4);
  const tmp11Result4 = isSuggestedSection(tmp3[33]);
  if (null != frameId) {
    const obj8 = { unread: hasUnread && !muted, resolvedUnreadSetting };
    const items8 = [closure_13(isSuggestedSection(tmp3[34]), obj8), ];
    const items9 = [, , ];
    ({ container: arr10[0], containerWithClose: arr10[1] } = tmp);
    const obj9 = { style: items9, children: items10 };
    items9[2] = channelMode === tmp2(tmp3[15]).ChannelModes.SELECTED && tmp.selected;
    channelMode === tmp2(tmp3[15]).ChannelModes.SELECTED && tmp.selected;
    let tmp21Result3 = channelMode === tmp2(tmp3[15]).ChannelModes.SELECTED;
    if (tmp21Result3) {
      const obj10 = { style: tmp.selectedBorder };
      tmp21Result3 = tmp21(tmp25, obj10);
    }
    items10 = [tmp21Result3, , ];
    const obj11 = { onPressIn: callback, onPress: callback1, onLongPress: callback2, style: tmp.pressableWithClose, accessible: true, accessibilityRole: "button", accessibilityLabel: combined, accessibilityState: obj13, children: tmp24Result2 };
    combined = tmp11Result1Result;
    const AnimatedPressableHighlight = tmp2(tmp3[35]).AnimatedPressableHighlight;
    if (null != runningLabel) {
      const _HermesInternal2 = HermesInternal;
      combined = "" + tmp11Result1Result + ", " + runningLabel;
    }
    const obj12 = { children: items8 };
    obj13 = { selected };
    items10[1] = closure_13(AnimatedPressableHighlight, obj11);
    const obj14 = { style: tmp.appCloseButton, children: closure_13(closure_16, obj15) };
    obj15 = { channel, frameId };
    items10[2] = closure_13(View, obj14);
    items8[1] = closure_14(View, obj9);
    obj20 = obj12;
  } else {
    const obj16 = { unread: hasUnread && !muted, resolvedUnreadSetting };
    const items11 = [closure_13(isSuggestedSection(tmp3[34]), obj16), ];
    const obj17 = { onPressIn: callback, onPress: callback1, onLongPress: callback2, style: items12, accessible: true, accessibilityRole: "button", accessibilityLabel: combined1, accessibilityState: obj18, children: items13 };
    items12 = [tmp.container, ];
    const AnimatedPressableHighlight2 = tmp2(tmp3[35]).AnimatedPressableHighlight;
    items12[1] = channelMode === tmp2(tmp3[15]).ChannelModes.SELECTED && tmp.selected;
    combined1 = tmp11Result1Result;
    channelMode === tmp2(tmp3[15]).ChannelModes.SELECTED && tmp.selected;
    if (null != runningLabel) {
      const _HermesInternal = HermesInternal;
      combined1 = "" + tmp11Result1Result + ", " + runningLabel;
    }
    obj18 = { selected };
    let tmp21Result4 = channelMode === tmp2(tmp3[15]).ChannelModes.SELECTED;
    if (tmp21Result4) {
      const obj19 = { style: tmp.selectedBorder };
      tmp21Result4 = tmp21(tmp25, obj19);
    }
    obj20 = { children: items11 };
    items13 = [tmp21Result4, tmp24Result2];
    items11[1] = closure_14(AnimatedPressableHighlight2, obj17);
  }
  return closure_14(tmp11Result4, obj20);
});
let closure_16 = react.memo(function AppChannelListCloseButton(arg0) {
  let frameId;
  let intl;
  ({ channel: require, frameId: importDefault } = arg0);
  let isChatBesideChannelList;
  isChatBesideChannelList = require("useChatLayout")().isChatBesideChannelList;
  let obj = {
    variant: "tertiary",
    size: "sm",
    icon: closure_13(require("XSmallIcon").XSmallIcon, { size: "sm" }),
    accessibilityLabel: intl.string(require("intl").t.VkMnR2),
    onPress() {
      const obj = { frameId: importDefault, exitIfSelected: isChatBesideChannelList };
      return closeAndExitAppChannelDefault(require, obj);
    }
  };
  const IconButton = require("IconButton").IconButton;
  intl = require("intl").intl;
  return closure_13(IconButton, obj);
});
let result = size.fileFinishedImporting("modules/channel_list_v2/native/items/TextChannel.tsx");

export default memoResult;
