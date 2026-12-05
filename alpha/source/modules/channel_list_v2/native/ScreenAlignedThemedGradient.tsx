// Module ID: 18081
// Function ID: 18082
// Name: ScreenAlignedThemedGradient
// Dependencies: [17, 21, 5218, 12866, 9058, 10459, 18052, 1499, 1658, 2]
// Exports: ScreenAlignedThemedGradientSliding, default

// Module 18081 (ScreenAlignedThemedGradient)
import Fragment from "Fragment" /* 21 */;
import useWindowDimensionsDefault from "useWindowDimensions" /* 1499 */;
import _mod1658 from "module_1658" /* 1658 */;
import useActiveTheme from "useActiveTheme" /* 9058 */;
import ThemedGradientDefault from "ThemedGradient" /* 10459 */;
import roundToNearestPixelDefault from "roundToNearestPixel" /* 12866 */;
import useHomeDrawerGesture from "useHomeDrawerGesture" /* 18052 */;
import react_native from "react-native" /* 17 */;
import createStyles from "createStyles" /* 5218 */;
import size from "module_2" /* 2 */;

let obj1, obj4;

let c3;
let closure_4;
({ StyleSheet: c3, View: closure_4 } = react_native);
const jsx = Fragment.jsx;
let closure_6 = createStyles.createStyles((arg0, arg1) => {
  let items;
  let obj2;
  const obj = { container: obj2 };
  obj2 = { transform: items };
  const merged = Object.assign(_false.absoluteFillObject);
  items = [{ translateX: roundToNearestPixelDefault(-arg0) }, ];
  ({ translateX: roundToNearestPixelDefault(-arg0) });
  items[1] = { translateY: roundToNearestPixelDefault(-arg1) };
  ({ translateY: roundToNearestPixelDefault(-arg1) });
  return obj;
});
let closure_7 = { code: "(function ScreenAlignedThemedGradientTsx1(){let[roundToNearestPixel,offsetX,panelTranslateX,offsetY]=this.__closure;return{transform:[{translateX:roundToNearestPixel(-offsetX-panelTranslateX.get())},{translateY:roundToNearestPixel(-offsetY)}]};})" };
const result = size.fileFinishedImporting("modules/channel_list_v2/native/ScreenAlignedThemedGradient.tsx");

export default function ScreenAlignedThemedGradient(arg0) {
  let offsetX;
  let offsetY;
  ({ offsetX, offsetY } = arg0);
  const obj = useActiveTheme;
  const isClientThemeOrCustomThemeActive = obj.useIsClientThemeOrCustomThemeActive();
  return <React3 pointerEvents="none" style={closure_6(offsetX, offsetY).container}>{jsx(ThemedGradientDefault, { absolute: true, tall: true, wide: true, mix: isClientThemeOrCustomThemeActive })}</React3>;
};
export function ScreenAlignedThemedGradientSliding(arg0) {
  let offsetX;
  let offsetY;
  let tmp5;
  let tmp6;
  let tmp7;
  let tmp8;
  let tmp9;
  let tmp = dependencyMap;
  ({ offsetX, offsetY } = arg0);
  let obj = useActiveTheme;
  const isClientThemeOrCustomThemeActive = obj.useIsClientThemeOrCustomThemeActive();
  let obj2 = useHomeDrawerGesture;
  const panelTranslateX = obj2.useHomeDrawerState().panelTranslateX;
  const height = useWindowDimensionsDefault({ ignoreKeyboard: true }).height;
  let items = [closure_7, , , , ];
  const useAnimatedStyle = _mod1658.useAnimatedStyle;
  _mod1658;
  items[1] = roundToNearestPixelDefault;
  items[2] = offsetX;
  items[3] = panelTranslateX;
  items[4] = offsetY;
  let c0;
  let c1;
  let c2;
  let c3;
  [tmp5, tmp6, tmp7, tmp8, tmp9] = items;
  class ScreenAlignedThemedGradientTsx1 {
    constructor() {
      obj = { transform: null };
      obj1 = { translateX: null };
      tmp = -closure_1;
      obj1.translateX = closure_0(tmp - closure_2.get());
      items = [, ];
      items[0] = obj1;
      obj4 = { translateY: closure_0(-closure_3) };
      items[1] = obj4;
      obj.transform = items;
      return obj;
    }
  }
  const items1 = [tmp6, tmp7, tmp8, tmp9];
  ScreenAlignedThemedGradientTsx1.__closure = items1;
  ScreenAlignedThemedGradientTsx1.__workletHash = 8637379102627;
  ScreenAlignedThemedGradientTsx1.__initData = tmp5;
  const animatedStyle = useAnimatedStyle(ScreenAlignedThemedGradientTsx1);
  const items2 = [_false.absoluteFill, animatedStyle];
  const View = tmp3(1658).View;
  return <View pointerEvents="none" style={items2}>{null}</View>;
}
