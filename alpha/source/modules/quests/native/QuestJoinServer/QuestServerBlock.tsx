// Module ID: 17403
// Function ID: 17404
// Name: QuestServerBlock
// Dependencies: [32, 19, 17, 1390, 1071, 21, 5310, 575, 5822, 8435, 8778, 8181, 6120, 9468, 5858, 9466, 5183, 17404, 1417, 504, 5831, 6027, 6778, 9473, 1114, 2]
// Exports: default

// Module 17403 (QuestServerBlock)
import nativeDefault from "native" /* 575 */;
import AvatarUtilsDefault from "AvatarUtils" /* 1417 */;
import GuildRecordUtils from "GuildRecordUtils" /* 5183 */;
import useToken from "useToken" /* 5822 */;
import Text_Text from "Text/Text" /* 5831 */;
import LinearGradientDefault from "LinearGradient" /* 5858 */;
import FastImageDefault from "FastImage" /* 6027 */;
import useThemeDefault from "useTheme" /* 6120 */;
import GuildIconDefault from "GuildIcon" /* 6778 */;
import inlineStyles from "inlineStyles" /* 8181 */;
import _modDef8435 from "module_8435" /* 8435 */;
import useAvatarColorDefault from "useAvatarColor" /* 8778 */;
import GuildProfileView from "GuildProfileView" /* 9466 */;
import guild_profile_GuildProfileUtils from "guild_profile/GuildProfileUtils" /* 9468 */;
import GuildBadgeV2Default from "GuildBadgeV2" /* 9473 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import UserStore from "UserStore" /* 1390 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5310 */;
import size_mod from "module_2" /* 2 */;

let dependencyMap, importDefault;

let c10;
let c9;
let hasOwnProperty;
let metroImportAll;
let metroRequire;
let unpackModuleId;
function IconGlow(iconUrl) {
  let h;
  let items;
  let items1;
  let items2;
  let items3;
  let min;
  let obj4;
  let s;
  iconUrl = iconUrl.iconUrl;
  const tmp = closure_12(false);
  const obj = useToken;
  const token = obj.useToken(nativeDefault.colors.CARD_BACKGROUND_DEFAULT);
  const tmp3 = _modDef8435;
  const tmp3Result = tmp3(useAvatarColorDefault(iconUrl, token));
  ({ h, s } = tmp3Result.toHsl());
  const obj2 = { h, s: Math.min(s, 0.5), l: min(obj4.toHsl().l, 0.8) };
  tmp3Result.toHsl();
  min = Math.min;
  const tmp5 = _modDef8435;
  obj4 = _modDef8435(token);
  const tmp5Result = tmp5(obj2);
  const toHexStringResult = tmp5Result.toHexString();
  const id = react.useId();
  const id1 = react.useId();
  size = { style: tmp.glow, width: "100%", height: 72, accessible: false, importantForAccessibility: "no-hide-descendants", children: items3 };
  const Svg = inlineStyles.Svg;
  const obj3 = { children: items1 };
  const Defs = inlineStyles.Defs;
  const obj5 = { id, cx: "50%", cy: "0%", rx: "45%", ry: "100%", gradientUnits: "objectBoundingBox", children: items };
  const RadialGradient = inlineStyles.RadialGradient;
  items = [authStore(inlineStyles.Stop, { offset: "0", stopColor: toHexStringResult, stopOpacity: 0.45 }), authStore(inlineStyles.Stop, { offset: "1", stopColor: toHexStringResult, stopOpacity: 0 })];
  items1 = [unpackModuleId(RadialGradient, obj5), ];
  const obj6 = { id: id1, cx: "50%", cy: "0%", rx: "45%", ry: "100%", gradientUnits: "objectBoundingBox", children: items2 };
  const RadialGradient2 = inlineStyles.RadialGradient;
  items2 = [authStore(inlineStyles.Stop, { offset: "0", stopColor: "#808080", stopOpacity: 0.06 }), authStore(inlineStyles.Stop, { offset: "1", stopColor: "#808080", stopOpacity: 0 })];
  items1[1] = unpackModuleId(RadialGradient2, obj6);
  items3 = [unpackModuleId(Defs, obj3), , ];
  const size1 = { width: "100%", height: "100%", fill: "url(#" + id1 + ")" };
  const Rect = inlineStyles.Rect;
  items3[1] = authStore(Rect, size1);
  const size2 = { width: "100%", height: "100%", fill: "url(#" + id + ")" };
  const Rect2 = inlineStyles.Rect;
  items3[2] = authStore(Rect2, size2);
  return unpackModuleId(Svg, size);
}
function BannerGradient(profile) {
  let obj4;
  profile = profile.profile;
  const tmp = closure_12(true);
  const tmp2 = useThemeDefault();
  const obj = useToken;
  const token = obj.useToken(nativeDefault.colors.BACKGROUND_BASE_LOWEST);
  const obj2 = guild_profile_GuildProfileUtils;
  const profilePrimaryColor = obj2.useProfilePrimaryColor(profile, token);
  const obj3 = { style: tmp.bannerGradient, start: GuildProfileView.DiagonalGradient.START, end: GuildProfileView.DiagonalGradient.END, colors: obj4.getBackgroundForProfile(tmp2, profilePrimaryColor) };
  const tmp5 = LinearGradientDefault;
  obj4 = GuildProfileView;
  return authStore(tmp5, obj3);
}
({ StyleSheet: hasOwnProperty, View: metroRequire } = react_native);
({ Fonts: metroImportAll, GuildFeatures: c9 } = Constants);
({ jsx: c10, jsxs: unpackModuleId } = Fragment);
let closure_12 = createStyles.createStyles((arg0) => {
  let PX_24;
  let obj5;
  let rect;
  let size1;
  let size2;
  let size3;
  const obj = { tile: { borderRadius: nativeDefault.space.PX_20, backgroundColor: nativeDefault.colors.CARD_BACKGROUND_DEFAULT, overflow: "hidden" }, banner: { position: "absolute", top: 0, left: 0, right: 0, height: 100, resizeMode: "cover" }, bannerGradient: { position: "absolute", top: 0, left: 0, right: 0, height: 100 }, body: { paddingTop: PX_24, paddingHorizontal: nativeDefault.space.PX_20, gap: nativeDefault.space.PX_10 + nativeDefault.space.PX_4 }, icon: { borderRadius: nativeDefault.radii.lg, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_SUBTLE }, name: obj5, description: { fontSize: 15 }, countText: { fontSize: 13 }, nameRow: { flexDirection: "row", gap: nativeDefault.space.PX_6, alignItems: "center" }, badge: size, footer: { marginTop: nativeDefault.space.PX_20, paddingHorizontal: nativeDefault.space.PX_20, paddingVertical: nativeDefault.space.PX_10 + nativeDefault.space.PX_4, justifyContent: "center" }, footerLine: { position: "absolute", top: 0, left: 0 }, counts: { flexDirection: "row", flexWrap: "wrap", rowGap: nativeDefault.space.PX_4, columnGap: nativeDefault.space.PX_16 }, count: { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 }, dot: size1, onlineDot: { backgroundColor: nativeDefault.colors.TEXT_STATUS_ONLINE }, member: { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 }, avatars: { flexDirection: "row", alignItems: "center" }, smallIcon: { borderRadius: nativeDefault.space.PX_10, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_SUBTLE }, avatar: size2, avatarImage: size3, glow: rect, edge: hasOwnProperty.absoluteFillObject };
  ({ borderRadius: nativeDefault.space.PX_20, backgroundColor: nativeDefault.colors.CARD_BACKGROUND_DEFAULT, overflow: "hidden" });
  const space = nativeDefault.space;
  const tmp3 = arg0;
  if (tmp3) {
    PX_24 = space.PX_80 - tmp(575).space.PX_6;
  } else {
    PX_24 = space.PX_24;
  }
  ({ paddingTop: PX_24, paddingHorizontal: nativeDefault.space.PX_20, gap: nativeDefault.space.PX_10 + nativeDefault.space.PX_4 });
  obj5 = { flexShrink: 1, fontSize: 18, fontFamily: metroImportAll.PRIMARY_BOLD };
  ({ borderRadius: nativeDefault.radii.lg, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_SUBTLE });
  ({ flexDirection: "row", gap: nativeDefault.space.PX_6, alignItems: "center" });
  size = { width: tmp(575).space.PX_16, height: tmp(575).space.PX_16 };
  ({ marginTop: nativeDefault.space.PX_20, paddingHorizontal: nativeDefault.space.PX_20, paddingVertical: nativeDefault.space.PX_10 + nativeDefault.space.PX_4, justifyContent: "center" });
  ({ flexDirection: "row", flexWrap: "wrap", rowGap: nativeDefault.space.PX_4, columnGap: nativeDefault.space.PX_16 });
  ({ flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 });
  size1 = { width: tmp(575).space.PX_8, height: tmp(575).space.PX_8, borderRadius: tmp(575).radii.round, backgroundColor: tmp(575).colors.TEXT_MUTED };
  ({ backgroundColor: nativeDefault.colors.TEXT_STATUS_ONLINE });
  ({ flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 });
  ({ borderRadius: nativeDefault.space.PX_10, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_SUBTLE });
  size2 = { width: tmp(575).space.PX_32, height: tmp(575).space.PX_32, marginLeft: -tmp(575).space.PX_12 };
  size3 = { position: "absolute", top: -3, left: -3, width: tmp(575).space.PX_32 + 6, height: tmp(575).space.PX_32 + 6, borderRadius: tmp(575).radii.round, borderWidth: 3, borderColor: tmp(575).colors.CARD_BACKGROUND_DEFAULT };
  rect = { position: "absolute", top: 0, left: 0, right: 0, height: tmp(575).space.PX_64 + tmp(575).space.PX_8 };
  return obj;
});
let size = size_mod;
const result = size.fileFinishedImporting("modules/quests/native/QuestJoinServer/QuestServerBlock.tsx");

export default function QuestServerBlock(profile) {
  let LinearGradient;
  let RadialGradient;
  let _undefined;
  let c2;
  let countText;
  let currentUser;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let items10;
  let items12;
  let items13;
  let items15;
  let items2;
  let items3;
  let items4;
  let items5;
  let items6;
  let items7;
  let items8;
  let items9;
  let obj13;
  let obj20;
  let obj27;
  let obj35;
  let obj38;
  let obj41;
  let obj43;
  let obj46;
  let obj9;
  let tmp18;
  let tmp33;
  let tmp8Result;
  let tmp8Result5;
  let tmp8Result6;
  profile = profile.profile;
  importDefault = undefined;
  dependencyMap = undefined;
  let obj = react;
  const items = [profile];
  const joined = profile.joined;
  const memo = react.useMemo(() => {
    const obj = GuildRecordUtils;
    return obj.fromGuildProfile(profile);
  }, items);
  const QuestJoinServerBannerExperiment = profile(17404).QuestJoinServerBannerExperiment;
  const showBanner = QuestJoinServerBannerExperiment.useConfig({ location: "quest_join_server_mobile_sheet" }).showBanner;
  let guildDiscoverySplashURL = null;
  if (showBanner) {
    const features = memo.features;
    guildDiscoverySplashURL = null;
    if (features.has(constants2.DISCOVERABLE)) {
      guildDiscoverySplashURL = null;
      if (null != profile.customBanner) {
        const obj5 = { id: null, splash: null, size: 1024 };
        ({ id: obj3.id, customBanner: obj3.splash } = profile);
        const obj2 = AvatarUtilsDefault;
        guildDiscoverySplashURL = obj2.getGuildDiscoverySplashURL(obj5);
      }
    }
  }
  const tmp7 = closure_12(showBanner);
  importDefault = tmp7;
  const obj4 = AvatarUtilsDefault;
  const obj6 = { id: profile.id, icon: profile.icon, size: 64 };
  const guildIconURL = obj4.getGuildIconURL(obj6);
  const items1 = [UserStore];
  const tmp2Result = profile(504);
  const stateFromStores = tmp2Result.useStateFromStores(items1, () => currentUser.getCurrentUser());
  const tmp2Result3 = profile(5822);
  const token = tmp2Result3.useToken(nativeDefault.colors.BORDER_STRONG);
  const tmp2Result4 = profile(5822);
  const token1 = tmp2Result4.useToken(nativeDefault.colors.BORDER_SUBTLE);
  const id = obj.useId();
  const id1 = obj.useId();
  [size, c2] = obj.useState({ width: 0, height: 0 });
  const obj7 = {
    style: tmp7.tile,
    onLayout(nativeEvent) {
      return _undefined(nativeEvent.nativeEvent.layout);
    },
    children: items2
  };
  _slicedToArray(obj.useState({ width: 0, height: 0 }), 2);
  if (showBanner) {
    let tmp23;
    if (null != guildDiscoverySplashURL) {
      const obj8 = { source: obj9, style: tmp7.banner, accessible: false, importantForAccessibility: "no-hide-descendants" };
      obj9 = { uri: guildDiscoverySplashURL };
      tmp23 = closure_10(tmp8(6027), obj8);
    } else {
      const obj10 = { profile };
      tmp23 = closure_10(BannerGradient, obj10);
    }
    tmp18 = tmp23;
  } else {
    tmp18 = null != profile.icon && null != guildIconURL;
    if (tmp18) {
      const obj11 = { iconUrl: guildIconURL };
      tmp18 = closure_10(IconGlow, obj11);
    }
  }
  items2 = [tmp18, , , ];
  let tmp16Result = size.width > 0 && size.height > 0;
  if (tmp16Result) {
    const size1 = { style: tmp7.edge, width: null, height: null, accessible: false, importantForAccessibility: "no-hide-descendants", children: items4 };
    ({ width: obj14.width, height: obj14.height } = size);
    const Svg = tmp2(8181).Svg;
    const obj12 = { children: closure_11(RadialGradient, obj13) };
    const Defs = tmp2(8181).Defs;
    obj13 = { id, cx: "50%", cy: "0%", rx: "75%", ry: "55%", children: items3 };
    RadialGradient = tmp2(8181).RadialGradient;
    const obj15 = { offset: "0", stopColor: token, stopOpacity: 0.5 };
    items3 = [closure_10(profile(8181).Stop, obj15), , ];
    const obj16 = { offset: "0.6", stopColor: token, stopOpacity: 0.2 };
    items3[1] = closure_10(profile(8181).Stop, obj16);
    const obj17 = { offset: "1", stopColor: token, stopOpacity: 0 };
    items3[2] = closure_10(profile(8181).Stop, obj17);
    items4 = [closure_10(Defs, obj12), , ];
    const size2 = { x: 0.5, y: 0.5, width: Math.max(0, size.width - 1), height: Math.max(0, size.height - 1), rx: nativeDefault.space.PX_20 - 0.5, stroke: token1, strokeWidth: 1, fill: "none" };
    const _Math = Math;
    const Rect = tmp2(8181).Rect;
    const _Math2 = Math;
    items4[1] = closure_10(Rect, size2);
    const size3 = { x: 0.5, y: 0.5, width: Math.max(0, size.width - 1), height: Math.max(0, size.height - 1), rx: nativeDefault.space.PX_20 - 0.5, stroke: "url(#" + id + ")", strokeWidth: 1, fill: "none" };
    const _Math3 = Math;
    const Rect2 = tmp2(8181).Rect;
    const _Math4 = Math;
    const _HermesInternal = HermesInternal;
    items4[2] = closure_10(Rect2, size3);
    tmp16Result = tmp16(Svg, size1);
  }
  items2[1] = tmp16Result;
  const obj18 = { style: tmp7.body, children: items5 };
  const obj19 = { accessible: false, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: closure_10(tmp8Result, obj20) };
  obj20 = { icon: guildIconURL, size: profile(6778).GuildIconSizes.LARGE, value: profile.name, selected: false, style: tmp7.icon };
  tmp8Result = GuildIconDefault;
  items5 = [closure_10(closure_6, obj19), , ];
  const obj21 = { style: tmp7.nameRow, children: items6 };
  items6 = [, ];
  const obj22 = { variant: "heading-lg/semibold", color: "text-strong", lineClamp: 2, style: tmp7.name, children: profile.name };
  items6[0] = closure_10(profile(5831).Text, obj22);
  const obj23 = { guild: memo, style: tmp7.badge };
  items6[1] = closure_10(GuildBadgeV2Default, obj23);
  items5[1] = closure_11(closure_6, obj21);
  let tmp28Result = "" !== profile.description;
  if (tmp28Result) {
    const obj24 = { variant: "body-md/normal", color: "text-subtle", lineClamp: 3, style: tmp7.description, children: profile.description };
    tmp28Result = tmp28(tmp2(5831).Text, obj24);
  }
  items5[2] = tmp28Result;
  items2[2] = closure_11(closure_6, obj18);
  let tmp16Result2 = size.width > 0;
  const obj25 = { style: tmp7.footer, children: items9 };
  if (tmp16Result2) {
    const size4 = { style: tmp7.footerLine, width: size.width, height: 1, accessible: false, importantForAccessibility: "no-hide-descendants", children: items8 };
    const Svg2 = tmp2(8181).Svg;
    const obj26 = { children: closure_11(LinearGradient, obj27) };
    const Defs2 = tmp2(8181).Defs;
    obj27 = { id: id1, x1: "0", y1: "0", x2: "1", y2: "0", children: items7 };
    LinearGradient = tmp2(8181).LinearGradient;
    const obj28 = { offset: "0", stopColor: token1, stopOpacity: 0 };
    items7 = [closure_10(profile(8181).Stop, obj28), , ];
    const obj29 = { offset: "0.5", stopColor: token1, stopOpacity: 0.6 };
    items7[1] = closure_10(profile(8181).Stop, obj29);
    const obj30 = { offset: "1", stopColor: token1, stopOpacity: 0 };
    items7[2] = closure_10(profile(8181).Stop, obj30);
    items8 = [closure_10(Defs2, obj26), ];
    const size5 = { width: "100%", height: 0.3, fill: "url(#" + id1 + ")" };
    const _HermesInternal2 = HermesInternal;
    const Rect3 = tmp2(8181).Rect;
    items8[1] = closure_10(Rect3, size5);
    tmp16Result2 = tmp16(Svg2, size4);
  }
  items9 = [tmp16Result2, ];
  const obj31 = { style: null, children: null };
  if (joined) {
    obj31.style = tmp7.member;
    const obj32 = { style: tmp7.avatars, accessible: false, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: items10 };
    const obj33 = { icon: guildIconURL, size: profile(6778).GuildIconSizes.SMALL_32, value: profile.name, selected: false, style: tmp7.smallIcon };
    const tmp8Result4 = GuildIconDefault;
    items10 = [closure_10(tmp8Result4, obj33), ];
    let tmp28Result2 = null != stateFromStores;
    if (tmp28Result2) {
      const obj34 = { style: tmp7.avatar, children: closure_10(tmp8Result5, obj35) };
      obj35 = { source: tmp8Result6.getUserAvatarSource(stateFromStores, false, 32), style: tmp7.avatarImage };
      tmp8Result5 = FastImageDefault;
      tmp8Result6 = AvatarUtilsDefault;
      tmp28Result2 = tmp28(tmp17, obj34);
    }
    items10[1] = tmp28Result2;
    const items11 = [closure_11(closure_6, obj32), ];
    const obj36 = { variant: "body-sm/semibold", color: "text-feedback-positive", lineClamp: 1, children: intl5.string(profile(1114).t.IlqtL9) };
    const Text3 = tmp2(5831).Text;
    intl5 = tmp2(1114).intl;
    items11[1] = closure_10(Text3, obj36);
    obj31.children = items11;
    tmp33 = obj31;
  } else {
    function renderCount(children) {
      const obj = { variant: "body-xs/semibold", color: "text-default", style: countText.countText, children };
      return authStore(Text_Text.Text, obj);
    }
    obj31.style = tmp7.counts;
    const obj37 = { style: tmp7.count, accessible: true, accessibilityLabel: intl.formatToPlainString(profile(1114).t["LC+S+m"], obj38), children: items13 };
    intl = tmp2(1114).intl;
    const obj39 = { style: items12 };
    items12 = [, ];
    obj38 = { membersOnline: profile.onlineCount };
    ({ dot: arr11[0], onlineDot: arr11[1] } = tmp7);
    items13 = [closure_10(closure_6, obj39), ];
    const obj40 = { variant: "body-xs/medium", color: "text-muted", style: tmp7.countText, children: intl2.format(profile(1114).t["4q108g"], obj41) };
    const Text = tmp2(5831).Text;
    intl2 = tmp2(1114).intl;
    obj41 = { count: profile.onlineCount, countHook: renderCount };
    items13[1] = closure_10(Text, obj40);
    const items14 = [closure_11(closure_6, obj37), ];
    const obj42 = { style: tmp7.count, accessible: true, accessibilityLabel: intl3.formatToPlainString(profile(1114).t.zRl6XR, obj43), children: items15 };
    intl3 = tmp2(1114).intl;
    obj43 = { count: profile.memberCount };
    const obj44 = { style: tmp7.dot };
    items15 = [closure_10(closure_6, obj44), ];
    const obj45 = { variant: "body-xs/medium", color: "text-muted", style: tmp7.countText, children: intl4.format(profile(1114).t["1DuiGd"], obj46) };
    const Text2 = tmp2(5831).Text;
    intl4 = tmp2(1114).intl;
    obj46 = { count: profile.memberCount, countHook: renderCount };
    items15[1] = closure_10(Text2, obj45);
    items14[1] = closure_11(closure_6, obj42);
    obj31.children = items14;
    tmp33 = obj31;
  }
  items9[1] = closure_11(closure_6, tmp33);
  items2[3] = closure_11(closure_6, obj25);
  return closure_11(closure_6, obj7);
};
