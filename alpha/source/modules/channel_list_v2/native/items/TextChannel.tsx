// Module ID: 19088
// Function ID: 19089
// Name: TextChannel
// Dependencies: [19, 17, 5249, 5303, 5250, 5330, 5577, 6266, 5963, 21, 5398, 575, 18974, 6966, 6921, 13988, 1092, 504, 6904, 8192, 19089, 12325, 5966, 1112, 10881, 18973, 11259, 14495, 19091, 11645, 6023, 9459, 5926, 19093, 19094, 6877, 13989, 9365, 5547, 8274, 7107, 1114, 14465, 2]

// Module 19088 (TextChannel)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import RoutingSourcesDefault from "RoutingSources" /* 1112 */;
import transitionToChannel2 from "transitionToChannel" /* 5966 */;
import useChannelRoleSubscriptionStatus from "useChannelRoleSubscriptionStatus" /* 6904 */;
import ChannelActionCreatorsDefault from "ChannelActionCreators" /* 8192 */;
import openChannelLongPressActionSheet from "openChannelLongPressActionSheet" /* 10881 */;
import closeAndExitAppChannelDefault from "closeAndExitAppChannel" /* 14465 */;
import preloadChannelAppFrame from "preloadChannelAppFrame" /* 19089 */;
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
let tmp4;
let unpackModuleId;
const AppChannelTransition = tmp4(12325);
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
  let frameId;
  let hasUnread;
  let isSubscriptionGated;
  let isSuggestedSection;
  let items10;
  let items12;
  let items13;
  let items5;
  let items6;
  let items7;
  let mentionCount;
  let muted;
  let needSubscriptionToAccess;
  let num;
  let obj13;
  let obj15;
  let resolvedUnreadSetting;
  let runningLabel;
  let selected;
  let subtitle;
  let tmp2Result14;
  let userMuted;
  channel = channel.channel;
  ({ muted, selected, subtitle, isSuggestedSection } = channel);
  const isRulesChannel = channel.isRulesChannel;
  let tmp = closure_15(muted, selected);
  const id = channel.id;
  const guild_id = channel.guild_id;
  let tmp2 = channel;
  let tmp4 = channel.type === channel(id[16]).ChannelTypes.GUILD_APP;
  let closure_4 = tmp4;
  const ref = guild_id.useRef(null);
  let obj = channel(id[17]);
  const items = [ChannelStore, GatedChannelStore, PermissionStore, ReadStateStore, UserGuildSettingsStore, ref];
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
  const items2 = [id, guild_id, tmp4];
  const embeddedActivitiesCount = stateFromStoresObject.embeddedActivitiesCount;
  const callback = guild_id.useCallback(() => {
    const obj = ChannelActionCreatorsDefault;
    obj.preload(guild_id, id);
    const obj2 = preloadChannelAppFrame;
    const result = obj2.preloadChannelAppFrame(id);
    const tmp2 = id;
    const tmp6 = closure_4;
    if (tmp6) {
      const tmp4Result = AppChannelTransition;
      const result1 = tmp4Result.measureAppChannelTransitionOrigin(tmp2, ref.current);
    }
  }, items2);
  const items3 = [id, tmp4, isSuggestedSection];
  const callback1 = guild_id.useCallback(() => {
    const tmp = closure_4;
    if (tmp) {
      const obj = AppChannelTransition;
      const result = obj.measureAppChannelTransitionOrigin(id, ref.current);
    }
    let tmp9;
    const transitionToChannel = transitionToChannel2.transitionToChannel;
    transitionToChannel2;
    const tmp8 = id;
    if (isSuggestedSection) {
      tmp9 = { source: RoutingSourcesDefault.CHANNEL_LIST_SUGGESTED_SECTION };
      const obj2 = { source: RoutingSourcesDefault.CHANNEL_LIST_SUGGESTED_SECTION };
    }
    transitionToChannel(tmp8, tmp9);
  }, items3);
  const items4 = [id];
  const callback2 = guild_id.useCallback(() => {
    const obj = openChannelLongPressActionSheet;
    const result = obj.openChannelLongPressActionSheet(id);
  }, items4);
  const tmp2Result = tmp2(id[25]);
  const channelMode = tmp2Result.getChannelMode({ muted, selected, unread: tmp10, resolvedUnreadSetting, mentionCount, locked: false, channel });
  const tmp2Result8 = tmp2(id[26]);
  const isActivitiesInTextEnabled = tmp2Result8.useIsActivitiesInTextEnabled(id);
  ({ frameId, runningLabel, userMuted } = isSuggestedSection(id[27])(channel));
  isSuggestedSection(id[27])(channel);
  if (userMuted) {
    WaveformSlashIcon = tmp2(tmp3[28]).WaveformSlashIcon;
  } else {
    WaveformSlashIcon = null;
    if (tmp15) {
      WaveformSlashIcon = tmp2(tmp3[29]).WaveformIcon;
    }
  }
  const tmp17 = null != runningLabel;
  if (isRulesChannel) {
    channelIcon = tmp13(tmp3[12]);
    BookCheckIcon = tmp2(tmp3[13]).BookCheckIcon;
  } else {
    const tmp2Result9 = tmp2(id[14]);
    channelIcon = tmp2Result9.getChannelIcon(channel, { isRulesChannel: false });
    const tmp2Result10 = tmp2(id[14]);
    BookCheckIcon = tmp2Result10.getChannelIconComponent(channel, { isRulesChannel: false });
  }
  const tmp2Result11 = tmp2(id[15]);
  let obj2 = { channel, unread: hasUnread, mentionCount, embeddedActivitiesCount: num, isSubscriptionGated, needSubscriptionToAccess };
  num = 0;
  const BaseChannelIconResult = tmp2Result11.BaseChannelIcon({ mode: channelMode, source: channelIcon, IconComponent: BookCheckIcon, isChannelLive: tmp17 });
  const tmp20 = isSuggestedSection(id[30])(channel);
  const tmp13Result2 = isSuggestedSection(id[31]);
  if (isActivitiesInTextEnabled) {
    num = embeddedActivitiesCount;
  }
  const tmp13Result1Result = tmp13Result2(obj2);
  const obj3 = { experimental_useNativeText: true, lineClamp: 1, style: tmp.channelLabelText, children: tmp20 };
  const Text = tmp2(tmp3[32]).Text;
  const tmp2Result12 = tmp2(id[15]);
  const merged = Object.assign(tmp2Result12.useChannelNameTextProps(channelMode));
  const tmp25 = closure_13(Text, obj3);
  let tmp28;
  if (tmp4) {
    tmp28 = ref;
  }
  const obj4 = { ref: tmp28, collapsable: !tmp4 && undefined, style: items5, children: items6 };
  items5 = [tmp.row, null != subtitle && tmp.rowWithSubtitle];
  items6 = [BaseChannelIconResult, , , ];
  let tmp26Result = tmp25;
  if (null != subtitle) {
    const obj5 = { style: tmp.channelLabel, children: items7 };
    items7 = [tmp25, ];
    const obj6 = { experimental_useNativeText: true, lineClamp: 1, children: tmp2Result14.getChannelSubtitleData(subtitle).subtitle };
    const Text2 = tmp2(tmp3[32]).Text;
    const tmp2Result13 = tmp2(id[15]);
    const merged1 = Object.assign(tmp2Result13.getChannelSubtitleTextProps(channelMode));
    tmp2Result14 = tmp2(id[33]);
    items7[1] = closure_13(Text2, obj6);
    tmp26Result = tmp26(tmp27, obj5);
  }
  items6[1] = tmp26Result;
  let tmp23Result = null;
  if (null != WaveformSlashIcon) {
    const colors = tmp13(tmp3[11]).colors;
    const obj7 = { size: "xs", color: userMuted ? colors.ICON_MUTED : colors.ICON_FEEDBACK_POSITIVE, style: tmp.appSoundIcon };
    tmp23Result = tmp23(WaveformSlashIcon, obj7);
  }
  items6[2] = tmp23Result;
  items6[3] = closure_13(isSuggestedSection(id[34]), { channel, isChannelSelected: selected, muted, isSubscriptionGated, needSubscriptionToAccess, enableActivities: isActivitiesInTextEnabled });
  const tmp26Result2 = closure_14(closure_4, obj4);
  if (null != frameId) {
    let obj18;
    if (null != runningLabel) {
      const obj8 = { unread: hasUnread && !muted, resolvedUnreadSetting };
      const items8 = [closure_13(isSuggestedSection(tmp3[36]), obj8), ];
      const items9 = [, , ];
      ({ container: arr12[0], containerWithClose: arr12[1] } = tmp);
      const obj9 = { style: items9, children: items10 };
      items9[2] = channelMode === tmp2(id[15]).ChannelModes.SELECTED && tmp.selected;
      channelMode === tmp2(id[15]).ChannelModes.SELECTED && tmp.selected;
      let tmp23Result3 = channelMode === tmp2(tmp3[15]).ChannelModes.SELECTED;
      if (tmp23Result3) {
        const obj10 = { style: tmp.selectedBorder };
        tmp23Result3 = tmp23(tmp27, obj10);
      }
      items10 = [tmp23Result3, , ];
      const obj11 = { children: items8 };
      const _HermesInternal = HermesInternal;
      const obj12 = { onPressIn: callback, onPress: callback1, onLongPress: callback2, style: tmp.pressableWithClose, accessible: true, accessibilityRole: "button", accessibilityLabel: "" + tmp13Result1Result + ", " + runningLabel, accessibilityState: obj13, children: tmp26Result2 };
      const AnimatedPressableHighlight2 = tmp2(tmp3[37]).AnimatedPressableHighlight;
      obj13 = { selected };
      items10[1] = closure_13(AnimatedPressableHighlight2, obj12);
      const obj14 = { style: tmp.appCloseButton, children: closure_13(closure_16, obj15) };
      obj15 = { channel, frameId };
      items10[2] = closure_13(closure_4, obj14);
      items8[1] = closure_14(closure_4, obj9);
      obj18 = obj11;
    }
    return closure_14(tmp32, obj18);
  }
  const items11 = [closure_13(isSuggestedSection(tmp3[36]), { unread: tmp10, resolvedUnreadSetting }), ];
  const obj16 = { onPressIn: callback, onPress: callback1, onLongPress: callback2, style: items12, accessible: true, accessibilityRole: "button", accessibilityLabel: tmp13Result1Result, accessibilityState: { selected }, children: items13 };
  items12 = [tmp.container, ];
  const AnimatedPressableHighlight = tmp2(tmp3[37]).AnimatedPressableHighlight;
  items12[1] = channelMode === tmp2(id[15]).ChannelModes.SELECTED && tmp.selected;
  channelMode === tmp2(id[15]).ChannelModes.SELECTED && tmp.selected;
  let tmp23Result4 = channelMode === tmp2(tmp3[15]).ChannelModes.SELECTED;
  if (tmp23Result4) {
    const obj17 = { style: tmp.selectedBorder };
    tmp23Result4 = tmp23(tmp27, obj17);
  }
  obj18 = { children: items11 };
  items13 = [tmp23Result4, tmp26Result2];
  items11[1] = closure_14(AnimatedPressableHighlight, obj16);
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
