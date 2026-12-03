// Module ID: 18272
// Function ID: 18273
// Name: DiscoverConnectionCard
// Dependencies: [19, 17, 21, 5154, 575, 9266, 7380, 5663, 18254, 5875, 1112, 2711, 5699, 5866, 1415, 5672, 7824, 18273, 5686, 9401, 2]
// Exports: default

// Module 18272 (DiscoverConnectionCard)
import nativeDefault from "native" /* 575 */;
import intl6 from "intl" /* 1112 */;
import AvatarUtils from "AvatarUtils" /* 1415 */;
import _modDef2711 from "module_2711" /* 2711 */;
import useToken2 from "useToken" /* 5663 */;
import Text_Text from "Text/Text" /* 5672 */;
import LinearGradientDefault from "LinearGradient" /* 5699 */;
import FastImageDefault from "FastImage" /* 5866 */;
import PlatformsDefault from "Platforms" /* 7380 */;
import useGame from "useGame" /* 9266 */;
import WaterwheelsSectionLabelDefault from "WaterwheelsSectionLabel" /* 18254 */;
import AssetRegistry from "AssetRegistry" /* 18273 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5154 */;
import size_mod from "module_2" /* 2 */;

let StyleSheet;
let c3;
let closure_4;
let hasOwnProperty;
let items;
let items1;
let items2;
let items3;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let rect;
let rect1;
let rect2;
let size;
let size1;
let size2;
let size3;
let size4;
let size5;
let size6;
({ View: c3, StyleSheet } = react_native);
({ jsx: closure_4, jsxs: hasOwnProperty } = Fragment);
let createStyles = createStyles_mod;
let obj = { section: obj2, card: obj3, art: { height: 108, alignItems: "center", justifyContent: "center", overflow: "hidden" }, gradient: obj4, platforms: size, platform: size1, playstation: rect, steam: rect1, platformIcon: { width: 36, height: 36 }, activityArt: size2, activity: size3, game: size4, badge: size5, badgeIcon: size6, playtime: obj5, friends: rect2, friendImage: { width: 67, height: 27 }, content: obj6, copy: obj7 };
obj2 = { gap: nativeDefault.space.PX_8 };
createStyles = createStyles.createStyles;
obj3 = { borderRadius: nativeDefault.radii.lg, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_SUBTLE, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW, overflow: "hidden" };
obj4 = {};
const merged = Object.assign(StyleSheet.absoluteFillObject);
size = { width: 121, height: nativeDefault.space.PX_80 };
size1 = { position: "absolute", width: 62, height: 62, alignItems: "center", justifyContent: "center" };
const merged1 = Object.assign(nativeDefault.shadows.SHADOW_MEDIUM);
rect = { left: nativeDefault.space.PX_4, top: nativeDefault.space.PX_4, borderRadius: nativeDefault.radii.md, transform: items, zIndex: 1 };
items = [{ rotate: "-10deg" }];
rect1 = { left: nativeDefault.space.PX_48 + nativeDefault.space.PX_8, top: nativeDefault.space.PX_12 + nativeDefault.space.PX_4 / 2, borderRadius: nativeDefault.radii.round };
size2 = { width: 216, height: 88, transform: items1 };
items1 = [{ scale: 0.9 }];
size3 = { position: "absolute", left: nativeDefault.space.PX_4 / 2, top: nativeDefault.space.PX_6, width: 162, height: nativeDefault.space.PX_64, padding: nativeDefault.space.PX_10, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, transform: items2, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH, borderColor: nativeDefault.colors.BORDER_SUBTLE, borderWidth: 1, borderRadius: nativeDefault.radii.xl - 3 };
items2 = [{ rotate: "-4deg" }];
const merged2 = Object.assign(nativeDefault.shadows.SHADOW_MEDIUM);
size4 = { width: 44, height: 44, borderRadius: nativeDefault.radii.sm, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
size5 = { position: "absolute", right: -2, bottom: -2, width: nativeDefault.space.PX_16, height: nativeDefault.space.PX_16, borderRadius: nativeDefault.radii.xs, backgroundColor: nativeDefault.colors.BACKGROUND_BRAND, alignItems: "center", justifyContent: "center" };
size6 = { width: nativeDefault.space.PX_12, height: nativeDefault.space.PX_12 };
obj5 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
rect2 = { position: "absolute", left: nativeDefault.space.PX_128 - nativeDefault.space.PX_4 / 2, top: nativeDefault.space.PX_40 - nativeDefault.space.PX_4 / 4, paddingHorizontal: nativeDefault.space.PX_10, paddingVertical: nativeDefault.space.PX_8, borderWidth: 1, borderRadius: nativeDefault.radii.round, borderColor: nativeDefault.colors.BORDER_SUBTLE, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST, transform: items3 };
items3 = [{ rotate: "4deg" }];
const merged3 = Object.assign(nativeDefault.shadows.SHADOW_MEDIUM);
obj6 = { padding: nativeDefault.space.PX_12, gap: nativeDefault.space.PX_12 };
obj7 = { gap: nativeDefault.space.PX_4 };
let closure_6 = createStyles(obj);
size = size_mod;
const result = size.fileFinishedImporting("modules/waterwheels/discover/native/DiscoverConnectionCard.tsx");

export default function DiscoverConnectionCard(onPress) {
  let ExperimentalGameControllerLinkIcon;
  let LinkIcon;
  let iconURL;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let items;
  let items1;
  let items11;
  let items12;
  let items13;
  let items14;
  let items2;
  let items5;
  let items6;
  let items7;
  let items9;
  let obj14;
  let obj18;
  let obj25;
  let obj28;
  let obj31;
  let obj37;
  let obj7;
  let post;
  let provider;
  let string;
  let tmp25;
  let tmp2Result6;
  let tmp2Result7;
  let tmp2Result8;
  let tmp6Result10;
  let tmp6Result6;
  let tmp6Result7;
  let tmp6Result8;
  let tmp6Result9;
  ({ post, provider } = onPress);
  onPress = onPress.onPress;
  const tmp = closure_6();
  const obj = useGame;
  const data = obj.useGame(post.gameId).data;
  let value = null;
  if (null != provider) {
    const obj2 = PlatformsDefault;
    value = obj2.get(provider);
  }
  const obj3 = PlatformsDefault;
  const value3 = obj3.get("playstation");
  const obj4 = PlatformsDefault;
  const value4 = obj4.get("steam");
  const useToken = useToken2.useToken;
  useToken2;
  const colors = tmp6(575).colors;
  const token = useToken(tmp9 ? colors.EXPRESSIVE_GRADIENT_PINK_START : colors.EXPRESSIVE_GRADIENT_PURPLE_START);
  const tmp2Result5 = useToken2;
  const token1 = tmp2Result5.useToken(tmp6(575).colors.BACKGROUND_BASE_LOW);
  if (data != null) {
    iconURL = data.getIconURL(128);
  }
  const obj5 = { style: tmp.section, children: items };
  const obj6 = { icon: React3(LinkIcon, obj7), text: string(null != post.gameId && null != value ? tmp6Result6["M+GlVV"] : tmp6Result6["0JwYUQ"]) };
  obj7 = { size: "sm", color: nativeDefault.colors.ICON_MUTED, accessible: false };
  const tmp6Result = WaterwheelsSectionLabelDefault;
  LinkIcon = tmp2(5875).LinkIcon;
  const intl = tmp2(1112).intl;
  string = intl.string;
  tmp6Result6 = _modDef2711;
  items = [React3(tmp6Result, obj6), ];
  const obj10 = { colors: items1, style: tmp.gradient };
  items1 = [token, token1];
  const obj8 = { style: tmp.card, children: items12 };
  const obj9 = { style: tmp.art, accessible: false, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: items2 };
  items2 = [React3(LinearGradientDefault, obj10), ];
  const obj11 = { style: null, children: null };
  if (null != post.gameId && null != value) {
    let tmp16Result;
    obj11.style = tmp.activityArt;
    const obj12 = { style: tmp.activity, children: items5 };
    if (null != iconURL) {
      const obj13 = { accessible: false, source: obj14, style: tmp.game };
      obj14 = { uri: iconURL };
      tmp16Result = tmp16(tmp6(5866), obj13);
    } else {
      const obj15 = { style: tmp.game };
      tmp16Result = tmp16(tmp15, obj15);
    }
    const items3 = [tmp16Result, ];
    let tmp16Result4 = null;
    if (null != value.icon) {
      const items4 = [tmp.badge, ];
      let tmp28 = null != value.color;
      if (tmp28) {
        tmp28 = { backgroundColor: value.color };
        const obj16 = { backgroundColor: value.color };
      }
      items4[1] = tmp28;
      const obj17 = { style: items4, children: React3(tmp6Result7, obj18) };
      obj18 = { accessible: false, source: tmp2Result6.makeSource(value.icon.whitePNG), style: tmp.badgeIcon };
      tmp6Result7 = FastImageDefault;
      tmp2Result6 = AvatarUtils;
      tmp16Result4 = tmp16(tmp15, obj17);
    }
    const obj19 = { children: items3 };
    items3[1] = tmp16Result4;
    items5 = [hasOwnProperty(_false, obj19), ];
    const obj20 = { children: items6 };
    const obj21 = { variant: "body-lg/medium", color: "text-default", children: intl2.string(intl6.t.BMTj28) };
    const Text = tmp2(5672).Text;
    intl2 = tmp2(1112).intl;
    items6 = [React3(Text, obj21), ];
    const obj22 = { style: tmp.playtime, children: items7 };
    const obj23 = { size: "xs", color: nativeDefault.colors.ICON_STATUS_ONLINE };
    const GameControllerIcon = tmp2(7824).GameControllerIcon;
    items7 = [React3(GameControllerIcon, obj23), React3(Text_Text.Text, { variant: "body-md/medium", color: "text-feedback-positive", children: "16:12" })];
    items6[1] = hasOwnProperty(_false, obj22);
    items5[1] = hasOwnProperty(_false, obj20);
    const items8 = [hasOwnProperty(_false, obj12), ];
    const obj24 = { style: tmp.friends, children: React3(tmp6Result8, obj25) };
    obj25 = { accessible: false, source: AssetRegistry, style: tmp.friendImage, resizeMode: "contain" };
    tmp6Result8 = FastImageDefault;
    items8[1] = React3(_false, obj24);
    obj11.children = items8;
    tmp25 = obj11;
  } else {
    obj11.style = tmp.platforms;
    let icon;
    if (value3 != null) {
      icon = value3.icon;
    }
    let tmp16Result5 = null;
    if (null != icon) {
      const obj26 = { style: items9, children: React3(tmp6Result9, obj28) };
      items9 = [, , ];
      ({ platform: arr4[0], playstation: arr4[1] } = tmp);
      const obj27 = { backgroundColor: value3.color };
      items9[2] = obj27;
      obj28 = { accessible: false, source: tmp2Result7.makeSource(value3.icon.whitePNG), style: tmp.platformIcon };
      tmp6Result9 = FastImageDefault;
      tmp2Result7 = AvatarUtils;
      tmp16Result5 = tmp16(tmp15, obj26);
    }
    const items10 = [tmp16Result5, ];
    let icon1;
    if (value4 != null) {
      icon1 = value4.icon;
    }
    let tmp16Result6 = null;
    if (null != icon1) {
      const obj29 = { style: items11, children: React3(tmp6Result10, obj31) };
      items11 = [, , ];
      ({ platform: arr6[0], steam: arr6[1] } = tmp);
      const obj30 = { backgroundColor: value4.color };
      items11[2] = obj30;
      obj31 = { accessible: false, source: tmp2Result8.makeSource(value4.icon.whitePNG), style: tmp.platformIcon };
      tmp6Result10 = FastImageDefault;
      tmp2Result8 = AvatarUtils;
      tmp16Result6 = tmp16(tmp15, obj29);
    }
    items10[1] = tmp16Result6;
    obj11.children = items10;
    tmp25 = obj11;
  }
  items2[1] = hasOwnProperty(_false, tmp25);
  items12 = [hasOwnProperty(_false, obj9), ];
  const obj32 = { style: tmp.content, children: items14 };
  const obj33 = { style: tmp.copy, children: items13 };
  const obj34 = { variant: "body-md/medium", color: "text-strong", children: intl3.string(_modDef2711["8mRFUA"]) };
  const Text2 = tmp2(5672).Text;
  intl3 = tmp2(1112).intl;
  items13 = [React3(Text2, obj34), ];
  const obj35 = { variant: "body-sm/normal", color: "text-subtle", children: intl4.string(_modDef2711["Y3JHC/"]) };
  const Text3 = tmp2(5672).Text;
  intl4 = tmp2(1112).intl;
  items13[1] = React3(Text3, obj35);
  items14 = [hasOwnProperty(_false, obj33), ];
  const obj36 = { size: "sm", variant: "secondary", grow: true, text: intl5.string(_modDef2711.sbvN6F), icon: React3(ExperimentalGameControllerLinkIcon, obj37), onPress };
  const Button = tmp2(5686).Button;
  intl5 = tmp2(1112).intl;
  obj37 = { size: "sm", color: nativeDefault.colors.INTERACTIVE_ICON_DEFAULT };
  ExperimentalGameControllerLinkIcon = tmp2(9401).ExperimentalGameControllerLinkIcon;
  items14[1] = React3(Button, obj36);
  items12[1] = hasOwnProperty(_false, obj32);
  items[1] = hasOwnProperty(_false, obj8);
  return hasOwnProperty(_false, obj5);
};
