// Module ID: 19434
// Function ID: 19435
// Name: MainTabsContentScrim
// Dependencies: [17, 21, 5398, 575, 1662, 2]
// Exports: MainTabsContentScrim

// Module 19434 (MainTabsContentScrim)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import _mod1662 from "module_1662" /* 1662 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

const _modDef1662 = _mod1662;

let obj2;
const StyleSheet = react_native.StyleSheet;
const jsx = Fragment.jsx;
let createStyles = createStyles_mod;
let obj = { scrim: obj2 };
createStyles = createStyles.createStyles;
obj2 = { zIndex: 5, backgroundColor: nativeDefault.colors.BACKGROUND_SCRIM };
const merged = Object.assign(StyleSheet.absoluteFillObject);
let closure_4 = createStyles(obj);
let closure_5 = { code: "(function MainTabsContentScrimTsx1(){let[interpolate,translateX,maxWidth,workletExtrapolationClamp]=this.__closure;return{opacity:interpolate(translateX.get(),[maxWidth,0],[0,0.5],workletExtrapolationClamp)};})" };
const result = size.fileFinishedImporting("modules/main_tabs_v2/native/panels/MainTabsContentScrim.tsx");

export function MainTabsContentScrim(arg0) {
  let maxWidth;
  let tmp4;
  let tmp5;
  let tmp6;
  let tmp7;
  let tmp8;
  let translateX;
  ({ translateX, maxWidth } = arg0);
  const tmp = closure_4();
  const CLAMP = _mod1662.Extrapolation.CLAMP;
  let items = [closure_5, , , , ];
  const useAnimatedStyle = _mod1662.useAnimatedStyle;
  _mod1662;
  items[1] = _mod1662.interpolate;
  items[2] = translateX;
  items[3] = maxWidth;
  items[4] = CLAMP;
  let c0;
  let c1;
  let c2;
  let c3;
  [tmp4, tmp5, tmp6, tmp7, tmp8] = items;
  class MainTabsContentScrimTsx1 {
    constructor() {
      obj = { opacity: null };
      items = [, ];
      items[0] = closure_2;
      items[1] = 0;
      obj.opacity = closure_0(closure_1.get(), items, [0, 0.5], closure_3);
      return obj;
    }
  }
  const items1 = [tmp5, tmp6, tmp7, tmp8];
  MainTabsContentScrimTsx1.__closure = items1;
  MainTabsContentScrimTsx1.__workletHash = 10876837825742;
  MainTabsContentScrimTsx1.__initData = tmp4;
  const animatedStyle = useAnimatedStyle(MainTabsContentScrimTsx1);
  const items2 = [tmp.scrim, animatedStyle];
  return jsx(_modDef1662.View, { style: items2, pointerEvents: "none" });
}
