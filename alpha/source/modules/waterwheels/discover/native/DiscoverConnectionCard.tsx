// Module ID: 18479
// Function ID: 18480
// Name: DiscoverConnectionCard
// Dependencies: [19, 17, 21, 5189, 575, 1381, 7424, 5702, 18459, 5916, 1113, 2684, 5738, 671, 5907, 1416, 18480, 5711, 5725, 9446, 2]
// Exports: default

// Module 18479 (DiscoverConnectionCard)
import nativeDefault from "native" /* 575 */;
import _modDef671 from "module_671" /* 671 */;
import intl5 from "intl" /* 1113 */;
import AvatarUtils from "AvatarUtils" /* 1416 */;
import _modDef2684 from "module_2684" /* 2684 */;
import useToken from "useToken" /* 5702 */;
import LinearGradientDefault from "LinearGradient" /* 5738 */;
import FastImageDefault from "FastImage" /* 5907 */;
import LinkIcon2 from "LinkIcon" /* 5916 */;
import PlatformsDefault from "Platforms" /* 7424 */;
import WaterwheelsSectionLabelDefault from "WaterwheelsSectionLabel" /* 18459 */;
import AssetRegistry from "AssetRegistry" /* 18480 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5189 */;
import PlatformUtils from "PlatformUtils" /* 1381 */;
import size_mod from "module_2" /* 2 */;

let PixelRatio;
let Platform;
let StyleSheet;
let c3;
let closure_4;
let hasOwnProperty;
let items;
let items1;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let obj8;
let obj9;
let rect;
let rect1;
let size;
let size1;
({ PixelRatio, Platform, StyleSheet, View: c3 } = react_native);
({ jsx: closure_4, jsxs: hasOwnProperty } = Fragment);
let createStyles = createStyles_mod;
let obj = { shadow: obj2, section: obj3, card: obj4, art: obj5, gradient: obj6, gradientBackground: obj7, platforms: size, platform: size1, playstation: rect, steam: rect1, platformIcon: { width: 36, height: 36 }, steamIcon: { width: 62, height: 62 }, content: obj8, copy: obj9 };
obj2 = { borderRadius: nativeDefault.radii.lg, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH };
createStyles = createStyles.createStyles;
const merged = Object.assign(nativeDefault.shadows.SHADOW_MEDIUM);
obj3 = { gap: nativeDefault.space.PX_8 };
obj4 = { borderRadius: nativeDefault.radii.lg, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_SUBTLE, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH, overflow: "hidden" };
let num = 108;
if (PlatformUtils.isAndroid()) {
  num = PixelRatio.roundToNearestPixel(108);
}
obj5 = { height: num, alignItems: "center", justifyContent: "center", paddingTop: nativeDefault.space.PX_24, paddingBottom: nativeDefault.space.PX_4 };
obj6 = {};
const merged1 = Object.assign(StyleSheet.absoluteFillObject);
obj7 = { bottom: 1 / PixelRatio.get() };
const merged2 = Object.assign(StyleSheet.absoluteFillObject);
size = { width: 121, height: nativeDefault.space.PX_80 };
size1 = { position: "absolute", width: 62, height: 62, alignItems: "center", justifyContent: "center" };
const merged3 = Object.assign(nativeDefault.shadows.SHADOW_MEDIUM);
rect = { left: nativeDefault.space.PX_4, top: nativeDefault.space.PX_4, borderRadius: nativeDefault.radii.md, transform: items, zIndex: 1 };
items = [{ rotate: "-10deg" }];
rect1 = { left: nativeDefault.space.PX_48 + nativeDefault.space.PX_6, top: nativeDefault.space.PX_12 + nativeDefault.space.PX_4 / 2, borderRadius: nativeDefault.radii.round, transform: items1 };
items1 = [{ rotate: "10deg" }];
obj8 = { padding: nativeDefault.space.PX_12, gap: nativeDefault.space.PX_12 };
obj9 = { gap: nativeDefault.space.PX_4 };
let closure_6 = createStyles(obj);
size = size_mod;
const result = size.fileFinishedImporting("modules/waterwheels/discover/native/DiscoverConnectionCard.tsx");

export default function DiscoverConnectionCard(onPress) {
  let ExperimentalGameControllerLinkIcon;
  let LinkIcon;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let items;
  let items1;
  let items2;
  let items3;
  let items4;
  let items5;
  let items7;
  let items8;
  let items9;
  let obj10;
  let obj18;
  let obj20;
  let obj26;
  let obj8;
  let tmp2Result;
  let tmp2Result2;
  let tmp6Result;
  onPress = onPress.onPress;
  const tmp = closure_6();
  const obj = PlatformsDefault;
  const value = obj.get("playstation");
  const obj2 = PlatformsDefault;
  const value2 = obj2.get("steam");
  const obj3 = useToken;
  const token = obj3.useToken(nativeDefault.colors.EXPRESSIVE_GRADIENT_PURPLE_START);
  const obj4 = useToken;
  const token1 = obj4.useToken(nativeDefault.colors.EXPRESSIVE_GRADIENT_PURPLE_END);
  const obj5 = useToken;
  const token2 = obj5.useToken(nativeDefault.colors.BACKGROUND_SURFACE_HIGH);
  const obj6 = { style: tmp.section, children: items };
  const obj7 = { icon: React3(LinkIcon, obj8), text: intl.string(_modDef2684["0JwYUQ"]) };
  obj8 = { size: "sm", color: nativeDefault.colors.ICON_MUTED, accessible: false };
  const tmp13 = WaterwheelsSectionLabelDefault;
  LinkIcon = LinkIcon2.LinkIcon;
  intl = intl5.intl;
  items = [React3(tmp13, obj7), ];
  const obj9 = { style: tmp.shadow, children: hasOwnProperty(_false, obj10) };
  const obj12 = { pointerEvents: "none", colors: items1, start: { x: 0, y: 0 }, end: { x: 1, y: 0 }, style: tmp.gradientBackground };
  items1 = [token, token1];
  obj10 = { style: tmp.card, children: items7 };
  const obj11 = { style: tmp.art, accessible: false, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: items2 };
  items2 = [React3(LinearGradientDefault, obj12), , ];
  const obj13 = { pointerEvents: "none", colors: items3, locations: [0, 0.6666666666666666], style: tmp.gradient };
  const tmp14 = LinearGradientDefault;
  items3 = [, ];
  const obj14 = _modDef671(token2);
  const alphaResult = obj14.alpha(0);
  items3[0] = alphaResult.hex();
  items3[1] = token2;
  items2[1] = React3(tmp14, obj13);
  let icon;
  const obj15 = { style: tmp.platforms, children: items5 };
  if (value != null) {
    icon = value.icon;
  }
  let tmp12Result = null;
  if (null != icon) {
    const obj16 = { style: items4, children: React3(tmp2Result, obj18) };
    items4 = [, , ];
    ({ platform: arr5[0], playstation: arr5[1] } = tmp);
    const obj17 = { backgroundColor: value.color };
    items4[2] = obj17;
    obj18 = { accessible: false, source: tmp6Result.makeSource(value.icon.whitePNG), style: tmp.platformIcon };
    tmp2Result = FastImageDefault;
    tmp6Result = AvatarUtils;
    tmp12Result = tmp12(tmp11, obj16);
  }
  items5 = [tmp12Result, ];
  const items6 = [, , ];
  ({ platform: arr7[0], steam: arr7[1] } = tmp);
  let color;
  if (value2 != null) {
    color = value2.color;
  }
  items6[2] = { backgroundColor: color };
  const obj19 = { style: items6, children: React3(tmp2Result2, obj20) };
  obj20 = { accessible: false, source: AssetRegistry, style: tmp.steamIcon };
  tmp2Result2 = FastImageDefault;
  items5[1] = React3(_false, obj19);
  items2[2] = hasOwnProperty(_false, obj15);
  items7 = [hasOwnProperty(_false, obj11), ];
  const obj21 = { style: tmp.content, children: items9 };
  const obj22 = { style: tmp.copy, children: items8 };
  const obj23 = { variant: "body-md/medium", color: "text-default", children: intl2.string(_modDef2684["8mRFUA"]) };
  const Text = tmp6(5711).Text;
  intl2 = tmp6(1113).intl;
  items8 = [React3(Text, obj23), ];
  const obj24 = { variant: "body-sm/normal", color: "text-subtle", children: intl3.string(_modDef2684["Y3JHC/"]) };
  const Text2 = tmp6(5711).Text;
  intl3 = tmp6(1113).intl;
  items8[1] = React3(Text2, obj24);
  items9 = [hasOwnProperty(_false, obj22), ];
  const obj25 = { size: "sm", variant: "secondary", grow: true, text: intl4.string(_modDef2684.sbvN6F), icon: React3(ExperimentalGameControllerLinkIcon, obj26), onPress };
  const Button = tmp6(5725).Button;
  intl4 = tmp6(1113).intl;
  obj26 = { size: "sm", color: nativeDefault.colors.INTERACTIVE_ICON_DEFAULT };
  ExperimentalGameControllerLinkIcon = tmp6(9446).ExperimentalGameControllerLinkIcon;
  items9[1] = React3(Button, obj25);
  items7[1] = hasOwnProperty(_false, obj21);
  items[1] = React3(_false, obj9);
  return hasOwnProperty(_false, obj6);
};
