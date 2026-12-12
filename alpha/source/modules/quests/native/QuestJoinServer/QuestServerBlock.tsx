// Module ID: 17307
// Function ID: 17308
// Name: QuestServerBlock
// Dependencies: [32, 19, 17, 1389, 1071, 21, 5244, 575, 5753, 8361, 8702, 8108, 5762, 5107, 1416, 504, 5958, 6708, 9394, 1113, 2]
// Exports: default

// Module 17307 (QuestServerBlock)
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import AvatarUtilsDefault from "AvatarUtils" /* 1416 */;
import GuildRecordUtils from "GuildRecordUtils" /* 5107 */;
import useToken from "useToken" /* 5753 */;
import Text_Text from "Text/Text" /* 5762 */;
import FastImageDefault from "FastImage" /* 5958 */;
import GuildIconDefault from "GuildIcon" /* 6708 */;
import inlineStyles from "inlineStyles" /* 8108 */;
import _modDef8361 from "module_8361" /* 8361 */;
import useAvatarColorDefault from "useAvatarColor" /* 8702 */;
import GuildBadgeV2Default from "GuildBadgeV2" /* 9394 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import UserStore from "UserStore" /* 1389 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5244 */;
import size_mod from "module_2" /* 2 */;

let dependencyMap, importDefault;

let c10;
let c9;
let hasOwnProperty;
let metroRequire;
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
  const tmp = closure_11(false);
  const obj = useToken;
  const token = obj.useToken(nativeDefault.colors.CARD_BACKGROUND_DEFAULT);
  const tmp3 = _modDef8361;
  const tmp3Result = tmp3(useAvatarColorDefault(iconUrl, token));
  ({ h, s } = tmp3Result.toHsl());
  const obj2 = { h, s: Math.min(s, 0.5), l: min(obj4.toHsl().l, 0.8) };
  tmp3Result.toHsl();
  min = Math.min;
  const tmp5 = _modDef8361;
  obj4 = _modDef8361(token);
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
  items = [React4(inlineStyles.Stop, { offset: "0", stopColor: toHexStringResult, stopOpacity: 0.45 }), React4(inlineStyles.Stop, { offset: "1", stopColor: toHexStringResult, stopOpacity: 0 })];
  items1 = [authStore(RadialGradient, obj5), ];
  const obj6 = { id: id1, cx: "50%", cy: "0%", rx: "45%", ry: "100%", gradientUnits: "objectBoundingBox", children: items2 };
  const RadialGradient2 = inlineStyles.RadialGradient;
  items2 = [React4(inlineStyles.Stop, { offset: "0", stopColor: "#808080", stopOpacity: 0.06 }), React4(inlineStyles.Stop, { offset: "1", stopColor: "#808080", stopOpacity: 0 })];
  items1[1] = authStore(RadialGradient2, obj6);
  items3 = [authStore(Defs, obj3), , ];
  const size1 = { width: "100%", height: "100%", fill: "url(#" + id1 + ")" };
  const Rect = inlineStyles.Rect;
  items3[1] = React4(Rect, size1);
  const size2 = { width: "100%", height: "100%", fill: "url(#" + id + ")" };
  const Rect2 = inlineStyles.Rect;
  items3[2] = React4(Rect2, size2);
  return authStore(Svg, size);
}
function renderCount(children) {
  const obj = { variant: "body-xs/semibold", color: "text-default", children };
  return React4(Text_Text.Text, obj);
}
({ StyleSheet: hasOwnProperty, View: metroRequire } = react_native);
const GuildFeatures = Constants.GuildFeatures;
({ jsx: c9, jsxs: c10 } = Fragment);
let closure_11 = createStyles.createStyles((arg0) => {
  let PX_24;
  let rect;
  let size1;
  let size2;
  const obj = { tile: { borderRadius: nativeDefault.space.PX_20, backgroundColor: nativeDefault.colors.CARD_BACKGROUND_DEFAULT, overflow: "hidden" }, banner: { position: "absolute", top: 0, left: 0, right: 0, height: 100, resizeMode: "cover" }, body: { paddingTop: PX_24, paddingHorizontal: nativeDefault.space.PX_20, gap: nativeDefault.space.PX_10 + nativeDefault.space.PX_4 }, name: { flexShrink: 1 }, nameRow: { flexDirection: "row", gap: nativeDefault.space.PX_6, alignItems: "center" }, badge: size, footer: { marginTop: nativeDefault.space.PX_20, paddingHorizontal: nativeDefault.space.PX_20, paddingVertical: nativeDefault.space.PX_10 + nativeDefault.space.PX_4, borderTopWidth: 1, borderTopColor: nativeDefault.colors.BORDER_SUBTLE, justifyContent: "center" }, counts: { flexDirection: "row", flexWrap: "wrap", gap: nativeDefault.space.PX_16 }, count: { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 }, dot: size1, onlineDot: { backgroundColor: nativeDefault.colors.TEXT_STATUS_ONLINE }, member: { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 }, avatars: { flexDirection: "row", alignItems: "center" }, smallIcon: { borderRadius: nativeDefault.space.PX_10, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_SUBTLE }, avatar: size2, glow: rect, edge: hasOwnProperty.absoluteFillObject };
  ({ borderRadius: nativeDefault.space.PX_20, backgroundColor: nativeDefault.colors.CARD_BACKGROUND_DEFAULT, overflow: "hidden" });
  const space = nativeDefault.space;
  const tmp3 = arg0;
  if (tmp3) {
    PX_24 = space.PX_80 - tmp(575).space.PX_6;
  } else {
    PX_24 = space.PX_24;
  }
  ({ paddingTop: PX_24, paddingHorizontal: nativeDefault.space.PX_20, gap: nativeDefault.space.PX_10 + nativeDefault.space.PX_4 });
  ({ flexDirection: "row", gap: nativeDefault.space.PX_6, alignItems: "center" });
  size = { width: tmp(575).space.PX_16, height: tmp(575).space.PX_16 };
  ({ marginTop: nativeDefault.space.PX_20, paddingHorizontal: nativeDefault.space.PX_20, paddingVertical: nativeDefault.space.PX_10 + nativeDefault.space.PX_4, borderTopWidth: 1, borderTopColor: nativeDefault.colors.BORDER_SUBTLE, justifyContent: "center" });
  ({ flexDirection: "row", flexWrap: "wrap", gap: nativeDefault.space.PX_16 });
  ({ flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 });
  size1 = { width: tmp(575).space.PX_8, height: tmp(575).space.PX_8, borderRadius: tmp(575).radii.round, backgroundColor: tmp(575).colors.TEXT_MUTED };
  ({ backgroundColor: nativeDefault.colors.TEXT_STATUS_ONLINE });
  ({ flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 });
  ({ borderRadius: nativeDefault.space.PX_10, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_SUBTLE });
  size2 = { width: tmp(575).space.PX_32, height: tmp(575).space.PX_32, marginLeft: -tmp(575).space.PX_12, borderRadius: tmp(575).radii.round, borderWidth: 3, borderColor: tmp(575).colors.CARD_BACKGROUND_DEFAULT };
  rect = { position: "absolute", top: 0, left: 0, right: 0, height: tmp(575).space.PX_64 + tmp(575).space.PX_8 };
  return obj;
});
let size = size_mod;
const result = size.fileFinishedImporting("modules/quests/native/QuestJoinServer/QuestServerBlock.tsx");

export default function QuestServerBlock(profile) {
  let LinearGradient;
  let _undefined;
  let c1;
  let closure_2;
  let currentUser;
  let first;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let items10;
  let items11;
  let items12;
  let items13;
  let items2;
  let items3;
  let items4;
  let items5;
  let items6;
  let items7;
  let items8;
  let items9;
  let joined;
  let obj11;
  let obj15;
  let obj20;
  let obj32;
  let obj34;
  let obj37;
  let obj39;
  let obj42;
  let showBanner;
  let tmp19;
  let tmp7Result;
  let tmp7Result6;
  profile = profile.profile;
  importDefault = undefined;
  dependencyMap = undefined;
  let obj = react;
  const items = [profile];
  ({ joined, showBanner } = profile);
  const memo = react.useMemo(() => {
    const obj = GuildRecordUtils;
    return obj.fromGuildProfile(profile);
  }, items);
  let guildDiscoverySplashURL = null;
  if (showBanner) {
    const features = memo.features;
    guildDiscoverySplashURL = null;
    if (features.has(GuildFeatures.DISCOVERABLE)) {
      guildDiscoverySplashURL = null;
      if (null != profile.customBanner) {
        const obj5 = { id: null, splash: null, size: 1024 };
        ({ id: obj3.id, customBanner: obj3.splash } = profile);
        const obj2 = AvatarUtilsDefault;
        guildDiscoverySplashURL = obj2.getGuildDiscoverySplashURL(obj5);
      }
    }
  }
  const tmp6 = closure_11(null != guildDiscoverySplashURL);
  const obj4 = AvatarUtilsDefault;
  const obj8 = { id: profile.id, icon: profile.icon, size: 64 };
  const guildIconURL = obj4.getGuildIconURL(obj8);
  const items1 = [UserStore];
  const obj6 = profile(504);
  const stateFromStores = obj6.useStateFromStores(items1, () => currentUser.getCurrentUser());
  const obj7 = profile(5753);
  const token = obj7.useToken(nativeDefault.colors.BORDER_STRONG);
  const id = obj.useId();
  [size, c1] = obj.useState({ width: 0, height: 0 });
  _slicedToArray(obj.useState({ width: 0, height: 0 }), 2);
  [first, dependencyMap] = obj.useState(nativeDefault.space.PX_32);
  const obj9 = {
    style: tmp6.tile,
    onLayout(nativeEvent) {
      return _undefined(nativeEvent.nativeEvent.layout);
    },
    children: items2
  };
  if (null != guildDiscoverySplashURL) {
    const obj10 = { source: obj11, style: tmp6.banner, accessible: false, importantForAccessibility: "no-hide-descendants" };
    obj11 = { uri: guildDiscoverySplashURL };
    tmp19 = closure_9(tmp7(5958), obj10);
  } else {
    tmp19 = null != profile.icon && null != guildIconURL;
    if (tmp19) {
      const obj13 = { iconUrl: guildIconURL };
      tmp19 = closure_9(IconGlow, obj13);
    }
  }
  items2 = [tmp19, , , ];
  let tmp17Result = size.width > 0 && size.height > 0;
  if (tmp17Result) {
    const size1 = { style: tmp6.edge, width: null, height: null, accessible: false, importantForAccessibility: "no-hide-descendants", children: items4 };
    ({ width: obj12.width, height: obj12.height } = size);
    const Svg = tmp10(8108).Svg;
    const obj14 = { children: closure_10(LinearGradient, obj15) };
    const Defs = tmp10(8108).Defs;
    obj15 = { id, x1: "0", y1: "0", x2: "0", y2: "1", children: items3 };
    LinearGradient = tmp10(8108).LinearGradient;
    const obj16 = { offset: "0", stopColor: token };
    items3 = [closure_9(profile(8108).Stop, obj16), ];
    const obj17 = { offset: "1", stopColor: token, stopOpacity: 0 };
    items3[1] = closure_9(profile(8108).Stop, obj17);
    items4 = [closure_9(Defs, obj14), ];
    const size2 = { x: 0.5, y: 0.5, width: Math.max(0, size.width - 1), height: Math.max(0, size.height - 1), rx: nativeDefault.space.PX_20 - 0.5, stroke: "url(#" + id + ")", strokeWidth: 1, fill: "none" };
    const _Math = Math;
    const Rect = tmp10(8108).Rect;
    const _Math2 = Math;
    const _HermesInternal = HermesInternal;
    items4[1] = closure_9(Rect, size2);
    tmp17Result = tmp17(Svg, size1);
  }
  items2[1] = tmp17Result;
  const obj18 = { style: tmp6.body, children: items5 };
  const obj19 = { accessible: false, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: closure_9(tmp7Result, obj20) };
  obj20 = { icon: guildIconURL, size: profile(6708).GuildIconSizes.LARGE, value: profile.name, selected: false };
  tmp7Result = GuildIconDefault;
  items5 = [closure_9(closure_6, obj19), , ];
  const obj21 = { style: tmp6.nameRow, children: items6 };
  items6 = [, ];
  const obj22 = { variant: "heading-lg/semibold", color: "text-strong", lineClamp: 2, style: tmp6.name, children: profile.name };
  items6[0] = closure_9(profile(5762).Text, obj22);
  const obj23 = { guild: memo, style: tmp6.badge };
  items6[1] = closure_9(GuildBadgeV2Default, obj23);
  items5[1] = closure_10(closure_6, obj21);
  let tmp26Result = "" !== profile.description;
  if (tmp26Result) {
    const obj24 = { variant: "body-md/normal", color: "text-muted", lineClamp: 3, children: profile.description };
    tmp26Result = tmp26(tmp10(5762).Text, obj24);
  }
  items5[2] = tmp26Result;
  items2[2] = closure_10(closure_6, obj18);
  const obj25 = { style: items7, children: closure_10(closure_6, obj32) };
  items7 = [tmp6.footer, { minHeight: first + 2 * (nativeDefault.space.PX_10 + nativeDefault.space.PX_4) }];
  ({ minHeight: first + 2 * (nativeDefault.space.PX_10 + nativeDefault.space.PX_4) });
  if (joined) {
    const obj27 = { style: tmp6.member, children: items9 };
    const obj28 = { style: tmp6.avatars, accessible: false, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: items8 };
    const obj29 = { icon: guildIconURL, size: profile(6708).GuildIconSizes.SMALL_32, value: profile.name, selected: false, style: tmp6.smallIcon };
    const tmp7Result4 = GuildIconDefault;
    items8 = [closure_9(tmp7Result4, obj29), ];
    let tmp26Result2 = null != stateFromStores;
    if (tmp26Result2) {
      const obj30 = { source: tmp7Result6.getUserAvatarSource(stateFromStores, false, 32), style: tmp6.avatar };
      const tmp7Result5 = FastImageDefault;
      tmp7Result6 = AvatarUtilsDefault;
      tmp26Result2 = tmp26(tmp7Result5, obj30);
    }
    items8[1] = tmp26Result2;
    items9 = [closure_10(closure_6, obj28), ];
    const obj31 = { variant: "body-sm/semibold", color: "text-feedback-positive", lineClamp: 1, children: intl5.string(profile(1113).t.IlqtL9) };
    const Text3 = tmp10(5762).Text;
    intl5 = tmp10(1113).intl;
    items9[1] = closure_9(Text3, obj31);
    obj32 = obj27;
  } else {
    obj32 = {
      style: tmp6.counts,
      onLayout(nativeEvent) {
          return closure_2(Math.max(nativeDefault.space.PX_32, nativeEvent.nativeEvent.layout.height));
        },
      children: items12
    };
    const obj33 = { style: tmp6.count, accessible: true, accessibilityLabel: intl.formatToPlainString(profile(1113).t["LC+S+m"], obj34), children: items11 };
    intl = tmp10(1113).intl;
    const obj35 = { style: items10 };
    items10 = [, ];
    obj34 = { membersOnline: profile.onlineCount };
    ({ dot: arr9[0], onlineDot: arr9[1] } = tmp6);
    items11 = [closure_9(closure_6, obj35), ];
    const obj36 = { variant: "body-xs/medium", color: "text-muted", children: intl2.format(profile(1113).t["4q108g"], obj37) };
    const Text = tmp10(5762).Text;
    intl2 = tmp10(1113).intl;
    obj37 = { count: profile.onlineCount, countHook: renderCount };
    items11[1] = closure_9(Text, obj36);
    items12 = [closure_10(closure_6, obj33), ];
    const obj38 = { style: tmp6.count, accessible: true, accessibilityLabel: intl3.formatToPlainString(profile(1113).t.zRl6XR, obj39), children: items13 };
    intl3 = tmp10(1113).intl;
    obj39 = { count: profile.memberCount };
    const obj40 = { style: tmp6.dot };
    items13 = [closure_9(closure_6, obj40), ];
    const obj41 = { variant: "body-xs/medium", color: "text-muted", children: intl4.format(profile(1113).t["1DuiGd"], obj42) };
    const Text2 = tmp10(5762).Text;
    intl4 = tmp10(1113).intl;
    obj42 = { count: profile.memberCount, countHook: renderCount };
    items13[1] = closure_9(Text2, obj41);
    items12[1] = closure_10(closure_6, obj38);
  }
  items2[3] = closure_9(closure_6, obj25);
  return closure_10(closure_6, obj9);
};
