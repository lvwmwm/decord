// Module ID: 9393
// Function ID: 9394
// Name: SegmentedControlItem
// Dependencies: [19, 17, 21, 5327, 575, 9023, 1661, 5866, 1382, 1114, 5855, 2]
// Exports: SegmentedControlItem

// Module 9393 (SegmentedControlItem)
import nativeDefault from "native" /* 575 */;
import PlatformUtils from "PlatformUtils" /* 1382 */;
import _mod1661 from "module_1661" /* 1661 */;
import spring_spring from "spring/spring" /* 5866 */;
import useStateFromSharedValue from "useStateFromSharedValue" /* 9023 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5327 */;
import size from "module_2" /* 2 */;

let c3;
let closure_4;
let hasOwnProperty;
let metroRequire;
({ Pressable: c3, View: closure_4 } = react_native);
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
let closure_7 = { mass: 0.3, damping: 13, stiffness: 250, overshootClamping: true };
let createStyles = createStyles_mod;
let closure_8 = createStyles.createStyles((arg0) => {
  let num;
  const item = { borderRadius: nativeDefault.radii.lg, paddingVertical: num, flexDirection: "row", justifyContent: "center" };
  num = 8;
  if ("experimental_Small" === arg0) {
    num = 4;
  }
  return { item, label: { flexDirection: "column", alignItems: "center", gap: 8 } };
});
createStyles = createStyles_mod;
let obj = { inactive: nativeDefault.colors.TEXT_MUTED, active: nativeDefault.colors.INTERACTIVE_TEXT_ACTIVE, pressed: nativeDefault.colors.INTERACTIVE_TEXT_ACTIVE };
let closure_9 = createStyles.createStyleProperties(obj);
let closure_10 = { code: "(function SegmentedControlItemNativeTsx1(){let[workletColorsInactive,pressed,index,activeIndex,workletColorsPressed,workletColorsActive,withSpring,SPRING_CONFIG]=this.__closure;let color=workletColorsInactive;const isPressActive=pressed.get()>=0;const isPressed=pressed.get()===index;const isActive=Math.round(activeIndex.get())===index;if(isPressed){color=workletColorsPressed;}else if(isPressActive){color=workletColorsInactive;}else if(isActive){color=workletColorsActive;}return{color:withSpring(color,SPRING_CONFIG,'animate-always')};})" };
const result = size.fileFinishedImporting("design/components/SegmentedControl/native/SegmentedControlItem.native.tsx");

export function SegmentedControlItem(index) {
  let active;
  let formatToPlainStringResult;
  let icon;
  let inactive;
  let itemCount;
  let items2;
  let items3;
  let label;
  let num2;
  let obj4;
  let onPress;
  let onPressIn;
  let onPressOut;
  let pressed;
  let pressed2;
  let style;
  let tmp10;
  let tmp11;
  let tmp12;
  let tmp13;
  let tmp14;
  let tmp15;
  let tmp20;
  let tmp21;
  let tmp7;
  let tmp8;
  let tmp9;
  index = index.index;
  const variant = index.variant;
  const activeIndex = index.state.activeIndex;
  ({ label, itemCount, icon, onPress, onPressIn, onPressOut, pressed, style } = index);
  const tmp = closure_8(variant);
  let tmp2 = closure_9();
  let tmp4 = dependencyMap;
  let obj = useStateFromSharedValue;
  const derivedStateFromSharedValue = obj.useDerivedStateFromSharedValue(activeIndex, (arg0) => ({ selected: arg0 === index }));
  ({ active, inactive, pressed: pressed2 } = tmp2);
  let tmp6 = _mod1661;
  const items = [closure_10, inactive, pressed, index, activeIndex, pressed2, active, , ];
  const useAnimatedStyle = tmp6.useAnimatedStyle;
  items[7] = spring_spring.withSpring;
  items[8] = closure_7;
  let c0;
  let c1;
  let c2;
  let c3;
  let c4;
  let c5;
  let c6;
  let c7;
  [tmp7, tmp8, tmp9, tmp10, tmp11, tmp12, tmp13, tmp14, tmp15] = items;
  class SegmentedControlItemNativeTsx1 {
    constructor() {
      let tmp6;
      const tmp2 = _undefined.get() >= 0;
      const value = _undefined.get();
      const tmp4 = c2;
      if (value === c2) {
        tmp6 = c4;
      } else {
        tmp6 = tmp;
        if (!tmp2) {
          tmp6 = tmp;
          if (tmp5 === tmp4) {
            tmp6 = c5;
          }
        }
      }
      const obj = { color: _undefined2(tmp6, c7, "animate-always") };
      return obj;
    }
  }
  const items1 = [tmp8, tmp9, tmp10, tmp11, tmp12, tmp13, tmp14, tmp15];
  SegmentedControlItemNativeTsx1.__closure = items1;
  SegmentedControlItemNativeTsx1.__workletHash = 10435556735999;
  SegmentedControlItemNativeTsx1.__initData = tmp7;
  const obj2 = { style: items2, onPress, onPressIn, onPressOut, accessibilityRole: "tab", accessibilityState: derivedStateFromSharedValue, accessibilityHint: formatToPlainStringResult, children: tmp20(tmp21, obj4) };
  items2 = [tmp.item, style];
  const animatedStyle = useAnimatedStyle(SegmentedControlItemNativeTsx1);
  formatToPlainStringResult = undefined;
  const tmp18 = _false;
  const tmp3Result = PlatformUtils;
  if (tmp3Result.isAndroid()) {
    const intl = tmp3(1114).intl;
    const obj3 = { position: index + 1, tabCount: itemCount };
    formatToPlainStringResult = intl.formatToPlainString(tmp3(1114).t["4EsQA1"], obj3);
  }
  obj4 = { style: tmp.label, children: items3 };
  items3 = [icon, ];
  const obj5 = { animated: true, variant: "body-sm/semibold", style: animatedStyle, lineClamp: 1, maxFontSizeMultiplier: num2, children: label };
  num2 = undefined;
  const Text = tmp3(5855).Text;
  tmp20 = metroRequire;
  tmp21 = React3;
  if ("experimental_Large" === variant) {
    num2 = 1.5;
  }
  items3[1] = hasOwnProperty(Text, obj5);
  return hasOwnProperty(tmp18, obj2);
}
