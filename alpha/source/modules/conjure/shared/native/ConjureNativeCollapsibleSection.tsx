// Module ID: 19357
// Function ID: 19358
// Name: ConjureNativeCollapsibleSection
// Dependencies: [32, 19, 17, 21, 575, 5779, 5242, 5762, 1659, 5773, 1712, 7719, 9163, 2]
// Exports: ConjureNativeCollapsibleMeta, default

// Module 19357 (ConjureNativeCollapsibleSection)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Text_Text from "Text/Text" /* 5762 */;
import spring_spring from "spring/spring" /* 5773 */;
import springPresets from "springPresets" /* 5779 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

let set, set2, tmp6, tmp7;

let metroImportAll;
let metroImportDefault;
let metroRequire;
let obj3;
let obj4;
let obj5;
let react = react_mod;
let View = react_native.View;
({ jsx: metroRequire, jsxs: metroImportDefault, Fragment: metroImportAll } = Fragment);
const PX_12 = nativeDefault.space.PX_12;
const PX_8 = nativeDefault.space.PX_8;
const PX_82 = nativeDefault.space.PX_8;
let obj = { overshootClamping: true };
const merged = Object.assign(springPresets.SUBTLE_SPRING);
let createStyles = createStyles_mod;
let obj2 = { root: { gap: PX_8 }, header: obj3, headerTrailing: obj4, headerToggle: obj5, headerToggleExpanded: { marginBottom: PX_12 - PX_8 } };
obj3 = { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: nativeDefault.space.PX_8 };
createStyles = createStyles.createStyles;
obj4 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
obj5 = { minHeight: 44 - 2 * PX_12 };
let closure_12 = createStyles(obj2);
let closure_13 = { code: "(function ConjureNativeCollapsibleSectionTsx1(finished){let[animating,expanded,scheduleOnRN,finishClose,generation]=this.__closure;if(finished!==true){return;}animating.set(false);if(!expanded){scheduleOnRN(finishClose,generation);}})" };
let closure_14 = { code: "(function ConjureNativeCollapsibleSectionTsx2(){let[animating,progress,expanded,BODY_SLIDE]=this.__closure;const openness=animating.get()?Math.min(Math.max(progress.get(),0),1):expanded?1:0;return{opacity:openness,transform:[{translateY:(1-openness)*BODY_SLIDE}]};})" };
let closure_15 = { code: "(function ConjureNativeCollapsibleSectionTsx3(){let[animating,progress,expanded]=this.__closure;return{transform:[{rotate:(animating.get()?progress.get()*90:expanded?90:0)+\"deg\"}]};})" };
let result = size.fileFinishedImporting("modules/conjure/shared/native/ConjureNativeCollapsibleSection.tsx");

export default function ConjureNativeCollapsibleSection(showHeader) {
  let ChevronSmallRightIcon;
  let items7;
  let items9;
  let meta;
  let obj4;
  let obj8;
  let ref;
  let str;
  let str2;
  let title;
  let tmp19;
  let tmp20;
  let tmp21;
  let tmp22;
  let tmp23;
  let tmp25;
  let tmp26;
  let tmp27;
  let tmp28;
  const f119084 = () => onToggleExpanded;
  let flag = showHeader.showHeader;
  ({ title, meta } = showHeader);
  if (flag === undefined) {
    flag = true;
  }
  let flag2 = showHeader.superseded;
  if (flag2 === undefined) {
    flag2 = false;
  }
  let flag3 = showHeader.expanded;
  if (flag3 === undefined) {
    flag3 = true;
  }
  const onToggleExpanded = showHeader.onToggleExpanded;
  let sharedValue;
  let sharedValue1;
  react = undefined;
  let closure_5;
  let ref2;
  let callback;
  const children = showHeader.children;
  const tmp = closure_12();
  if (flag2) {
    flag2 = null != onToggleExpanded;
  }
  let tmp3 = flag3;
  const tmp4 = sharedValue;
  const tmp5 = flag3(sharedValue[8]);
  let num = 0;
  const useSharedValue = tmp5.useSharedValue;
  if (flag3) {
    num = 1;
  }
  sharedValue = useSharedValue(num);
  const tmp3Result = tmp3(tmp4[8]);
  sharedValue1 = tmp3Result.useSharedValue(false);
  let obj2 = react;
  react = react.useRef(false);
  let tmp8 = sharedValue1(react.useState(false), 2);
  let tmp10 = tmp8[1];
  closure_5 = tmp10;
  const first = tmp8[0];
  ref2 = react.useRef(0);
  callback = react.useCallback((arg0) => {
    if (arg0 === ref2.current) {
      closure_5(false);
    }
  }, []);
  const first1 = sharedValue1(react.useState(f119084), 2)[0];
  const tmp12 = sharedValue1(react.useState(f119084), 2);
  if (first1 !== onToggleExpanded) {
    tmp14(() => onToggleExpanded);
    tmp10(false);
  }
  let items = [sharedValue1, flag3, onToggleExpanded];
  let items1 = [sharedValue1, flag3, callback, sharedValue, first1];
  const callback1 = obj2.useCallback(() => {
    ref.current = true;
    const result = sharedValue1.set(true);
    closure_5(flag3);
    if (onToggleExpanded != null) {
      onToggleExpanded();
    }
  }, items);
  const layoutEffect = obj2.useLayoutEffect(() => {
    let tmp17;
    let tmp18;
    let tmp19;
    let tmp20;
    let tmp21;
    let tmp22;
    const sum = ref2.current + 1;
    ref2.current = sum;
    if (ref.current) {
      ref.current = false;
      set2 = sharedValue.set;
      let num2 = 0;
      const withSpring = spring_spring.withSpring;
      const tmp8 = require;
      if (flag3) {
        num2 = 1;
      }
      const items = [closure_13, sharedValue1, flag3, tmp8(1712).scheduleOnRN, callback, sum];
      let c0;
      let c1;
      let c2;
      let c3;
      let c4;
      [tmp17, tmp18, tmp19, tmp20, tmp21, tmp22] = items;
      class ConjureNativeCollapsibleSectionTsx1 {
        constructor(arg0) {
          if (true === arg0) {
            tmp = closure_0;
            flag = false;
            result = closure_0.set(false);
            tmp3 = closure_1;
            if (!tmp3) {
              tmp4 = closure_2;
              tmp5 = closure_3;
              tmp6 = closure_4;
              tmp7 = closure_2(closure_3, closure_4);
            }
          }
          return;
        }
      }
      const items1 = [tmp18, tmp19, tmp20, tmp21, tmp22];
      ConjureNativeCollapsibleSectionTsx1.__closure = items1;
      ConjureNativeCollapsibleSectionTsx1.__workletHash = 15179810107549;
      ConjureNativeCollapsibleSectionTsx1.__initData = tmp17;
      set2(withSpring(num2, obj, "respect-motion-settings", ConjureNativeCollapsibleSectionTsx1));
    } else {
      let result = sharedValue1.set(false);
      let num = 0;
      set = sharedValue.set;
      if (flag3) {
        num = 1;
      }
      const result1 = set(num);
    }
  }, items1);
  const items2 = [closure_14, sharedValue1, sharedValue, flag3, PX_82];
  let c0;
  let c1;
  let c2;
  let c3;
  [tmp19, tmp20, tmp21, tmp22, tmp23] = items2;
  const tmp3Result3 = tmp3(tmp4[8]);
  class ConjureNativeCollapsibleSectionTsx2 {
    constructor() {
      let items;
      let num;
      if (_undefined.get()) {
        const _Math = Math;
        const _Math2 = Math;
        num = Math.min(Math.max(_undefined2.get(), 0), 1);
      } else {
        num = 0;
        if (c2) {
          num = 1;
        }
      }
      obj = { opacity: num, transform: items };
      items = [];
      const obj2 = { translateY: (1 - num) * c3 };
      items[0] = obj2;
      return obj;
    }
  }
  const items3 = [tmp20, tmp21, tmp22, tmp23];
  ConjureNativeCollapsibleSectionTsx2.__closure = items3;
  ConjureNativeCollapsibleSectionTsx2.__workletHash = 13271476498582;
  ConjureNativeCollapsibleSectionTsx2.__initData = tmp19;
  const animatedStyle = tmp3Result3.useAnimatedStyle(ConjureNativeCollapsibleSectionTsx2);
  const items4 = [closure_15, sharedValue1, sharedValue, flag3];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  [tmp25, tmp26, tmp27, tmp28] = items4;
  const tmp3Result4 = tmp3(tmp4[8]);
  class ConjureNativeCollapsibleSectionTsx3 {
    constructor() {
      let items;
      let num;
      if (_undefined.get()) {
        num = 90 * _undefined2.get();
      } else {
        num = 0;
        if (c2) {
          num = 90;
        }
      }
      obj = { transform: items };
      items = [];
      const obj2 = { rotate: `${num}deg` };
      items[0] = obj2;
      return obj;
    }
  }
  const items5 = [tmp26, tmp27, tmp28];
  ConjureNativeCollapsibleSectionTsx3.__closure = items5;
  ConjureNativeCollapsibleSectionTsx3.__workletHash = 10715227525809;
  ConjureNativeCollapsibleSectionTsx3.__initData = tmp25;
  let tmp30 = flag3;
  const animatedStyle1 = tmp3Result4.useAnimatedStyle(ConjureNativeCollapsibleSectionTsx3);
  if (!flag3) {
    tmp30 = first;
  }
  const items6 = [ref2(tmp3(tmp4[7]).Text, { variant: "body-sm/medium", color: "text-subtle", children: title }), ];
  obj = { style: tmp.headerTrailing, children: items7 };
  items7 = [meta, ];
  let tmp33Result = null;
  const tmp32 = closure_8;
  if (flag2) {
    const obj3 = { style: animatedStyle1, children: ref2(ChevronSmallRightIcon, obj4) };
    View = onToggleExpanded(tmp4[8]).View;
    obj4 = { size: "xs", color: onToggleExpanded(tmp4[4]).colors.ICON_MUTED };
    ChevronSmallRightIcon = tmp3(tmp4[11]).ChevronSmallRightIcon;
    tmp33Result = tmp33(View, obj3);
  }
  const obj5 = { children: items6 };
  items7[1] = tmp33Result;
  items6[1] = callback(closure_5, obj);
  const tmp31Result = callback(tmp32, obj5);
  let tmp38 = null;
  const obj6 = { style: tmp.root, children: items9 };
  if (flag) {
    let tmp33Result3;
    if (flag2) {
      const items8 = [, , ];
      ({ header: arr9[0], headerToggle: arr9[1] } = tmp);
      let headerToggleExpanded = tmp30;
      const PressableScale = tmp3(tmp4[12]).PressableScale;
      if (tmp30) {
        headerToggleExpanded = tmp.headerToggleExpanded;
      }
      const obj7 = { scaleAmountInPx: 4, style: items8, hitSlop: PX_12, accessibilityState: obj8, onPress: callback1, children: tmp31Result };
      items8[2] = headerToggleExpanded;
      obj8 = { expanded: flag3 };
      tmp33Result3 = tmp33(PressableScale, obj7);
    } else {
      const obj9 = { style: tmp.header, children: tmp31Result };
      tmp33Result3 = tmp33(tmp34, obj9);
    }
    tmp38 = tmp33Result3;
  }
  items9 = [tmp38, ];
  let tmp33Result4 = null;
  if (tmp30) {
    const obj10 = { style: animatedStyle, pointerEvents: str, accessibilityElementsHidden: !flag3, importantForAccessibility: str2, children };
    str = "none";
    const View2 = onToggleExpanded(tmp4[8]).View;
    if (flag3) {
      str = "box-none";
    }
    str2 = "no-hide-descendants";
    if (flag3) {
      str2 = "auto";
    }
    tmp33Result4 = tmp33(View2, obj10);
  }
  items9[1] = tmp33Result4;
  return callback(closure_5, obj6);
};
export function ConjureNativeCollapsibleMeta(arg0) {
  let accessibilityLabel;
  let accessibilityLiveRegion;
  let children;
  ({ children, accessibilityLabel, accessibilityLiveRegion } = arg0);
  return metroRequire(Text_Text.Text, { variant: "body-sm/medium", color: "text-muted", accessibilityLabel, accessibilityLiveRegion, children });
}
