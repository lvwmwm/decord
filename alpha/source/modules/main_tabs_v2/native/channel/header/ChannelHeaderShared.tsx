// Module ID: 12081
// Function ID: 12082
// Name: ChannelHeaderShared
// Dependencies: [32, 19, 17, 5241, 1391, 21, 5299, 575, 5827, 6933, 1382, 1189, 12082, 10550, 10137, 5818, 6822, 12083, 1114, 5924, 12084, 2]
// Exports: AppChannelTitle, renderChannelIcon, renderChannelIconRaw, renderChannelTitle, renderEmptyIcon, renderGroupDMIcon, renderMemberCountText, renderParentChannelSubTitle, renderTitleWrapper, renderUserAvatar

// Module 12081 (ChannelHeaderShared)
import nativeDefault from "native" /* 575 */;
import intl2 from "intl" /* 1114 */;
import native from "native" /* 1189 */;
import PlatformUtils from "PlatformUtils" /* 1382 */;
import useToken from "useToken" /* 5818 */;
import Text_Text from "Text/Text" /* 5827 */;
import useChannelName from "useChannelName" /* 5924 */;
import utils_ChannelUtils from "utils/ChannelUtils" /* 6822 */;
import Pressables from "Pressables" /* 6933 */;
import GroupDMAvatarDefault from "GroupDMAvatar" /* 10137 */;
import UsernameWithEffectsDefault from "UsernameWithEffects" /* 10550 */;
import AssetRegistryDefault from "AssetRegistry" /* 12082 */;
import GuildActionSheetMemberCount from "GuildActionSheetMemberCount" /* 12083 */;
import AppChannelIconDefault from "AppChannelIcon" /* 12084 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import RelationshipStore from "RelationshipStore" /* 5241 */;
import UserStore from "UserStore" /* 1391 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5299 */;
import size from "module_2" /* 2 */;

const GuildActionSheetMemberCountDefault = GuildActionSheetMemberCount;

let Platform;
let c10;
let c9;
let hasOwnProperty;
let metroImportAll;
function TitleWrapper(headerAccessibilityLabel) {
  let c1;
  let children;
  let onPress;
  let titleContentHeight;
  let tmp3;
  let tmp6Result;
  ({ children, onPress, titleContentHeight } = headerAccessibilityLabel);
  c1 = undefined;
  headerAccessibilityLabel = headerAccessibilityLabel.headerAccessibilityLabel;
  const tmp = closure_11();
  [tmp3, c1] = react.useState(undefined);
  [][0] = titleContentHeight;
  _slicedToArray(react.useState(undefined), 2);
  const callback = react.useCallback((nativeEvent) => {
    const obj = { borderless: true, radius: nativeEvent.nativeEvent.layout.width };
    _undefined(obj);
  }, []);
  if (null == onPress) {
    const obj2 = { style: tmp.wrapper, accessibilityRole: "header", children };
    tmp6Result = metroImportAll(hasOwnProperty, obj2);
  } else {
    const PressableOpacity = Pressables.PressableOpacity;
    let obj = PlatformUtils;
    let tmp9;
    const tmp6 = metroImportAll;
    if (obj.isAndroid()) {
      tmp9 = callback;
    }
    const obj3 = { onLayout: tmp9, onPress, androidRippleConfig: tmp3, accessibilityRole: "header", accessibilityLabel: headerAccessibilityLabel, hitSlop: tmp5, style: tmp.wrapper, children };
    tmp6Result = tmp6(PressableOpacity, obj3);
  }
  return tmp6Result;
}
function ChannelTitleArrow() {
  let tmp;
  const obj = { source: AssetRegistryDefault, size: native.Icon.Sizes.REFRESH_SMALL_16, style: tmp.arrowIcon };
  tmp = closure_11();
  const Icon = native.Icon;
  return metroImportAll(Icon, obj);
}
function ChannelTitle(guildId) {
  let accessibleTitle;
  let disableArrow;
  let icon;
  let items;
  let items1;
  let subtitle;
  let title;
  let tmp5;
  let tmp8;
  let userId;
  ({ title, accessibleTitle, subtitle, disableArrow } = guildId);
  if (disableArrow === undefined) {
    disableArrow = false;
  }
  ({ userId, icon } = guildId);
  guildId = guildId.guildId;
  const tmp = closure_11();
  let tmp4 = null;
  const obj = { style: tmp.channelContent, children: items1 };
  const obj2 = { style: tmp.nameWithArrow, children: items };
  if (null != icon) {
    tmp4 = icon;
  }
  items = [tmp4, , ];
  if (null != userId) {
    const obj3 = { userId, guildId, userName: title, variant: "heading-md/semibold", defaultColor: "mobile-text-heading-primary", lineClamp: 1, style: null, containerStyle: null, accessibilityLabel: accessibleTitle, accessibilityRole: "header", maxFontSizeMultiplier: 2 };
    ({ channelName: obj4.style, channelNameContainer: obj4.containerStyle } = tmp);
    tmp8 = metroImportAll(UsernameWithEffectsDefault, obj3);
    tmp5 = metroImportAll;
  } else {
    tmp5 = metroImportAll;
    const obj5 = { variant: "heading-md/semibold", color: "mobile-text-heading-primary", lineClamp: 1, style: tmp.channelName, accessibilityLabel: accessibleTitle, accessibilityRole: "header", maxFontSizeMultiplier: 2, children: title };
    tmp8 = metroImportAll(Text_Text.Text, obj5);
  }
  items[1] = tmp8;
  items[2] = !disableArrow && tmp5(ChannelTitleArrow, {});
  const tmp5Result = !disableArrow && tmp5(ChannelTitleArrow, {});
  items1 = [React4(hasOwnProperty, obj2), ];
  let tmp5Result2 = null != subtitle;
  if (tmp5Result2) {
    const obj9 = { style: tmp.subTitleContainer, children: subtitle };
    tmp5Result2 = tmp5(tmp3, obj9);
  }
  items1[1] = tmp5Result2;
  return React4(hasOwnProperty, obj);
}
function GroupDMIcon(channel) {
  channel = channel.channel;
  const obj = { size: native.AvatarSizes.REFRESH_MEDIUM_32, channel };
  const tmp = GroupDMAvatarDefault;
  return metroImportAll(tmp, obj);
}
function UserAvatar(user) {
  let isMobileOnline;
  let isVROnline;
  let status;
  let tmp;
  let tmp3;
  user = user.user;
  ({ status, isMobileOnline, isVROnline } = user);
  const obj = { user, avatarDecoration: user.avatarDecoration, guildId: "Boolean", size: native.AvatarSizes.REFRESH_MEDIUM_32, status: tmp3, isMobileOnline, isVROnline, style: tmp.channelIcon, autoStatusCutout: null };
  tmp = closure_11();
  const Avatar = native.Avatar;
  tmp3 = null;
  const tmp2 = metroImportAll;
  if (!user.isSystemUser()) {
    tmp3 = status;
  }
  return tmp2(Avatar, obj);
}
function ChannelIconRaw(IconComponent) {
  let tmp6;
  IconComponent = IconComponent.IconComponent;
  const icon = IconComponent.icon;
  const obj = useToken;
  const token = obj.useToken(nativeDefault.modules.mobile.CHANNEL_HEADER_ICON_SIZE);
  if (null != IconComponent) {
    const obj2 = { size: token, color: "icon-strong", style: { marginEnd: 4 } };
    tmp6 = metroImportAll(IconComponent, obj2);
  } else {
    const obj3 = { size: native.Icon.Sizes.SMALL_20, source: icon, color: tmp4.guildChannelIcon.tintColor };
    const Icon = tmp(1189).Icon;
    tmp6 = metroImportAll(Icon, obj3);
  }
  return tmp6;
}
function MemberCountText(arg0) {
  let leadingAccessoryWidth;
  let memberCount;
  let presenceCount;
  let withSeparator;
  ({ presenceCount, memberCount } = arg0);
  let str = "online";
  ({ withSeparator, leadingAccessoryWidth } = arg0);
  if (0 === presenceCount) {
    str = "online";
    if (null !== memberCount) {
      str = "total";
    }
  }
  const obj = { type: str, count: memberCount, color: "text-subtle", dotContainerWidth: leadingAccessoryWidth, textVariant: "body-xs/normal" };
  const tmp2 = React4;
  const tmp3 = authStore;
  const tmp6 = GuildActionSheetMemberCountDefault;
  if ("online" === str) {
    memberCount = presenceCount;
  }
  const children = [metroImportAll(tmp6, obj), ];
  let tmp4Result = null;
  if (withSeparator) {
    tmp4Result = tmp4(Text_Text.Text, { variant: "body-xs/normal", color: "text-subtle", children: "\u2022" });
  }
  children[1] = tmp4Result;
  return tmp2(tmp3, { children });
}
class SubtitleText {
  constructor(arg0) {
    const obj = { variant: "body-sm/medium", color: "text-subtle", maxFontSizeMultiplier: 2 };
    const Text = Text_Text.Text;
    const merged = Object.assign(arg0);
    return metroImportAll(Text, obj);
  }
}
function ParentChannelSubTitle(channel) {
  let BjYvHO;
  let formatToPlainString;
  let obj2;
  let obj3;
  let obj4;
  let tmp;
  channel = channel.channel;
  const obj = { lineClamp: 1, accessibilityLabel: formatToPlainString(BjYvHO, obj2), style: tmp.parentChannelName, children: obj4.computeChannelName(channel, UserStore, RelationshipStore) };
  tmp = closure_11();
  const intl = intl2.intl;
  formatToPlainString = intl.formatToPlainString;
  obj2 = { channelName: obj3.computeChannelName(channel, UserStore, RelationshipStore) };
  BjYvHO = intl2.t.BjYvHO;
  obj3 = useChannelName;
  obj4 = useChannelName;
  return metroImportAll(SubtitleText, obj);
}
function EmptyIcon() {
  const obj = { style: closure_11().channelIconWrapper };
  return metroImportAll(hasOwnProperty, obj);
}
({ View: hasOwnProperty, Platform } = react_native);
({ jsx: metroImportAll, jsxs: c9, Fragment: c10 } = Fragment);
let closure_11 = createStyles.createStyles(() => {
  const obj = { wrapper: { flex: 1, alignItems: "center", flexShrink: 1, flexDirection: "row", paddingEnd: 8 }, channelContent: { flex: 1, flexShrink: 1, justifyContent: "center", marginTop: 4 }, nameWithArrow: { flexDirection: "row", alignItems: "center", flexShrink: 1 }, channelNameContainer: { flexShrink: 1 }, channelName: { flexShrink: 1 }, arrowIcon: { tintColor: nativeDefault.colors.INTERACTIVE_TEXT_DEFAULT, flexShrink: 0, flexGrow: 0, marginTop: 2, marginLeft: 2 }, channelIcon: { marginRight: 12, flexShrink: 0 }, channelIconWrapper: { width: 32, height: 32, justifyContent: "center", alignItems: "center" }, guildChannelIcon: { tintColor: nativeDefault.colors.TEXT_STRONG }, subTitleContainer: { flexDirection: "row", alignItems: "center", gap: 4, marginBottom: 4 }, appTitle: { flexDirection: "row", alignItems: "center", flex: 1, gap: nativeDefault.space.PX_8 }, appNameWithArrow: { minHeight: Text_Text.TextStyleSheet["heading-md/semibold"].lineHeight, flexDirection: "row", alignItems: "center" }, appSubtitle: { marginTop: -2 }, parentChannelName: { lineHeight: 20, flexShrink: 1 } };
  ({ tintColor: nativeDefault.colors.INTERACTIVE_TEXT_DEFAULT, flexShrink: 0, flexGrow: 0, marginTop: 2, marginLeft: 2 });
  ({ tintColor: nativeDefault.colors.TEXT_STRONG });
  ({ flexDirection: "row", alignItems: "center", flex: 1, gap: nativeDefault.space.PX_8 });
  ({ minHeight: Text_Text.TextStyleSheet["heading-md/semibold"].lineHeight, flexDirection: "row", alignItems: "center" });
  return obj;
});
const result = size.fileFinishedImporting("modules/main_tabs_v2/native/channel/header/ChannelHeaderShared.tsx");

export function renderTitleWrapper(tmp31Result, callback, joined, titleContentHeight) {
  const obj = { onPress: callback, headerAccessibilityLabel: joined, titleContentHeight, children: tmp31Result };
  return metroImportAll(TitleWrapper, obj);
}
export function renderChannelTitle(channelName, arg1) {
  let accessibleTitle;
  let subtitle;
  let obj = arg1;
  if (arg1 === undefined) {
    obj = {};
  }
  const disableArrow = obj.disableArrow;
  let tmp = undefined !== disableArrow;
  ({ accessibleTitle, subtitle } = obj);
  if (tmp) {
    tmp = disableArrow;
  }
  const obj2 = { title: channelName, accessibleTitle, subtitle, disableArrow: tmp, userId: obj.userId, guildId: obj.guildId, icon: obj.icon };
  return metroImportAll(ChannelTitle, obj2);
}
export function renderGroupDMIcon(stateFromStores) {
  const obj = { channel: stateFromStores };
  return metroImportAll(GroupDMIcon, obj);
}
export function renderUserAvatar(stateFromStores1, status, isMobileOnline, isVROnline) {
  const obj = { user: stateFromStores1, status, isMobileOnline, isVROnline };
  return metroImportAll(UserAvatar, obj);
}
export function renderChannelIconRaw(icon, IconComponent) {
  const obj = { icon, IconComponent };
  return metroImportAll(ChannelIconRaw, obj);
}
export function renderChannelIcon(id, rulesChannelId) {
  const obj = utils_ChannelUtils;
  const channelIconWithGuild = obj.getChannelIconWithGuild(id, rulesChannelId);
  rulesChannelId = undefined;
  const getChannelIconComponent = utils_ChannelUtils.getChannelIconComponent;
  utils_ChannelUtils;
  if (rulesChannelId != null) {
    rulesChannelId = rulesChannelId.rulesChannelId;
  }
  const obj2 = { isRulesChannel: rulesChannelId === id.id };
  const obj3 = { icon: channelIconWithGuild, IconComponent: getChannelIconComponent(id, obj2) };
  return metroImportAll(ChannelIconRaw, obj3);
}
export function renderMemberCountText(online, memberCount, flag, leadingAccessoryWidth) {
  let tmp;
  if (flag === undefined) {
    flag = false;
  }
  if (null != online) {
    const obj = { presenceCount: online, memberCount, withSeparator: flag, leadingAccessoryWidth };
    tmp = metroImportAll(MemberCountText, obj);
  } else {
    tmp = null;
  }
  return tmp;
}
export { SubtitleText };
export function renderParentChannelSubTitle(stateFromStores2) {
  const obj = { channel: stateFromStores2 };
  return metroImportAll(ParentChannelSubTitle, obj);
}
export function AppChannelTitle(arg0) {
  let accessibleTitle;
  let application;
  let disableArrow;
  let items;
  let items1;
  let items2;
  let items3;
  let subtitle;
  let title;
  let tmp10Result2;
  ({ application, subtitle, disableArrow } = arg0);
  ({ title, accessibleTitle } = arg0);
  const tmp = closure_11();
  let tmp7 = null;
  const obj2 = { style: tmp.appTitle, children: items };
  const obj = GuildActionSheetMemberCount;
  const memberCountTextStyle = obj.useMemberCountTextStyle();
  if (null != application) {
    const obj3 = { application, variant: "header" };
    tmp7 = metroImportAll(AppChannelIconDefault, obj3);
  }
  items = [tmp7, ];
  const obj5 = { style: tmp.appNameWithArrow, children: items1 };
  items1 = [, ];
  const obj4 = { style: tmp.channelContent, children: items2 };
  const obj6 = { variant: "body-md/medium", color: "text-default", accessibilityLabel: accessibleTitle, accessibilityRole: "header", lineClamp: 1, maxFontSizeMultiplier: 2, style: tmp.channelName, children: title };
  items1[0] = metroImportAll(Text_Text.Text, obj6);
  items1[1] = !disableArrow && tmp10(ChannelTitleArrow, {});
  const tmp10Result = !disableArrow && tmp10(ChannelTitleArrow, {});
  items2 = [React4(hasOwnProperty, obj5), ];
  const obj7 = { style: tmp.subTitleContainer, children: tmp10Result2 };
  tmp10Result2 = null;
  if (null != subtitle) {
    const obj8 = { variant: "body-xs/normal", color: "text-subtle", lineClamp: 1, maxFontSizeMultiplier: 2, style: items3, children: subtitle };
    items3 = [memberCountTextStyle, , ];
    ({ channelNameContainer: arr4[1], appSubtitle: arr4[2] } = tmp);
    tmp10Result2 = tmp10(tmp2(5827).Text, obj8);
  }
  items2[1] = metroImportAll(hasOwnProperty, obj7);
  items[1] = React4(hasOwnProperty, obj4);
  return React4(hasOwnProperty, obj2);
}
export function renderEmptyIcon() {
  return metroImportAll(EmptyIcon, {});
}
