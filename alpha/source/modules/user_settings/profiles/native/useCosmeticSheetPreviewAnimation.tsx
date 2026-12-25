// Module ID: 17046
// Function ID: 17047
// Name: useCosmeticSheetPreviewAnimation
// Dependencies: [19, 5835, 575, 1662, 504, 15297, 5951, 2]
// Exports: default

// Module 17046 (useCosmeticSheetPreviewAnimation)
import nativeDefault from "native" /* 575 */;
import _mod1662 from "module_1662" /* 1662 */;
import timing_timing from "timing/timing" /* 5951 */;
import react from "react" /* 19 */;
import ActionSheetStore from "ActionSheetStore" /* 5835 */;
import size from "module_2" /* 2 */;

let key, set, stack;

const xl = nativeDefault.radii.xl;
const PX_16 = nativeDefault.space.PX_16;
const CLAMP = _mod1662.Extrapolation.CLAMP;
let closure_7 = { code: "(function useCosmeticSheetPreviewAnimationTsx1(){let[containerWidth,PREVIEW_SIDE_MARGIN,progress]=this.__closure;var _containerWidth;const width=(_containerWidth=containerWidth)!==null&&_containerWidth!==void 0?_containerWidth:0;const margin=PREVIEW_SIDE_MARGIN*progress.get();return width>0?(width-margin*2)/width:1;})" };
let closure_8 = { code: "(function useCosmeticSheetPreviewAnimationTsx2(){let[scrollPosition,previewTop,progress,scale]=this.__closure;return{transform:[{translateY:(scrollPosition.get()-previewTop.get())*progress.get()},{scale:scale.get()}]};})" };
let closure_9 = { code: "(function useCosmeticSheetPreviewAnimationTsx3(){let[PREVIEW_CORNER_RADIUS,scale]=this.__closure;const radius=PREVIEW_CORNER_RADIUS/scale.get();return{borderTopLeftRadius:radius,borderTopRightRadius:radius};})" };
let closure_10 = { code: "(function useCosmeticSheetPreviewAnimationTsx4(){let[previewTop,scrollPosition,progress,PREVIEW_CORNER_RADIUS,PREVIEW_SIDE_MARGIN]=this.__closure;const previewScreenTop=(previewTop.get()-scrollPosition.get())*(1-progress.get());const radius=Math.min(PREVIEW_CORNER_RADIUS,Math.max(0,previewScreenTop+PREVIEW_CORNER_RADIUS));const margin=PREVIEW_SIDE_MARGIN*progress.get();return{top:Math.max(0,previewScreenTop),left:margin,right:margin,borderTopLeftRadius:radius,borderTopRightRadius:radius};})" };
let closure_11 = { code: "(function useCosmeticSheetPreviewAnimationTsx5(){let[progress,headerTranslateY,PROFILE_SELECTOR_FADE_END,interpolate,EXTRAPOLATION_CLAMP,PROFILE_SELECTOR_Z_INDEX]=this.__closure;const currentProgress=progress.get();const isPinned=headerTranslateY.get()>0;const isBehindContent=isPinned?currentProgress>=PROFILE_SELECTOR_FADE_END:currentProgress>0;return{opacity:interpolate(currentProgress,[0,PROFILE_SELECTOR_FADE_END],[1,0],EXTRAPOLATION_CLAMP),zIndex:isBehindContent?0:PROFILE_SELECTOR_Z_INDEX};})" };
let result = size.fileFinishedImporting("modules/user_settings/profiles/native/useCosmeticSheetPreviewAnimation.tsx");

export default function useCosmeticSheetPreviewAnimation(arg0) {
  let containerWidth;
  let headerTranslateY;
  let previewTop;
  let scrollPosition;
  let tmp10;
  let tmp12;
  let tmp13;
  let tmp14;
  let tmp15;
  let tmp16;
  let tmp19;
  let tmp20;
  let tmp21;
  let tmp23;
  let tmp24;
  let tmp25;
  let tmp26;
  let tmp27;
  let tmp28;
  let tmp31;
  let tmp32;
  let tmp33;
  let tmp34;
  let tmp35;
  let tmp36;
  let tmp37;
  let tmp7;
  let tmp8;
  let tmp9;
  ({ previewTop, scrollPosition } = arg0);
  let stateFromStores;
  let sharedValue;
  const tmp = stateFromStores;
  let tmp2 = sharedValue;
  ({ containerWidth, headerTranslateY } = arg0);
  let obj = stateFromStores(sharedValue[4]);
  let items = [ActionSheetStore];
  stateFromStores = obj.useStateFromStores(items, () => {
    stack = stack.getStack();
    return stack.some((key) => {
      key = key.key;
      const obj = stateFromStores(sharedValue[5]);
      return obj.isCosmeticSheetWithProfilePreview(key);
    });
  });
  let obj2 = stateFromStores(sharedValue[3]);
  sharedValue = obj2.useSharedValue(0);
  const items1 = [stateFromStores, sharedValue];
  const effect = react.useEffect(() => {
    let num = 0;
    set = sharedValue.set;
    const withTiming = timing_timing.withTiming;
    timing_timing;
    if (stateFromStores) {
      num = 1;
    }
    const result = set(withTiming(num, { duration: 250 }));
  }, items1);
  const obj3 = stateFromStores(sharedValue[3]);
  const items2 = [closure_7, containerWidth, PX_16, sharedValue];
  [tmp7, tmp8, tmp9, tmp10] = items2;
  function useCosmeticSheetPreviewAnimationTsx1() {
    let num = c0;
    if (c0 == null) {
      num = 0;
    }
    let num2 = 1;
    if (num > 0) {
      num2 = (num - 2 * tmp) / num;
    }
    return num2;
  }
  const items3 = [tmp8, tmp9, tmp10];
  useCosmeticSheetPreviewAnimationTsx1.__closure = items3;
  useCosmeticSheetPreviewAnimationTsx1.__workletHash = 481102906587;
  useCosmeticSheetPreviewAnimationTsx1.__initData = tmp7;
  const derivedValue = obj3.useDerivedValue(useCosmeticSheetPreviewAnimationTsx1);
  const items4 = [closure_8, scrollPosition, previewTop, sharedValue, derivedValue];
  [tmp12, tmp13, tmp14, tmp15, tmp16] = items4;
  function useCosmeticSheetPreviewAnimationTsx2() {
    let diff;
    let items;
    const obj = { transform: items };
    const obj2 = { translateY: diff * _undefined3.get() };
    const value = _undefined.get();
    diff = value - _undefined2.get();
    items = [obj2, { scale: _undefined4.get() }];
    ({ scale: _undefined4.get() });
    return obj;
  }
  const items5 = [tmp13, tmp14, tmp15, tmp16];
  useCosmeticSheetPreviewAnimationTsx2.__closure = items5;
  useCosmeticSheetPreviewAnimationTsx2.__workletHash = 9779229070325;
  useCosmeticSheetPreviewAnimationTsx2.__initData = tmp12;
  const tmpResult = tmp(tmp2[3]);
  const animatedStyle = tmpResult.useAnimatedStyle(useCosmeticSheetPreviewAnimationTsx2);
  const items6 = [closure_9, xl, derivedValue];
  [tmp19, tmp20, tmp21] = items6;
  function useCosmeticSheetPreviewAnimationTsx3() {
    const borderTopLeftRadius = c0 / _undefined.get();
    return { borderTopLeftRadius, borderTopRightRadius: borderTopLeftRadius };
  }
  const items7 = [tmp20, tmp21];
  useCosmeticSheetPreviewAnimationTsx3.__closure = items7;
  useCosmeticSheetPreviewAnimationTsx3.__workletHash = 12635071239155;
  useCosmeticSheetPreviewAnimationTsx3.__initData = tmp19;
  const tmpResult4 = tmp(tmp2[3]);
  const animatedStyle1 = tmpResult4.useAnimatedStyle(useCosmeticSheetPreviewAnimationTsx3);
  const items8 = [closure_10, previewTop, scrollPosition, sharedValue, xl, PX_16];
  [tmp23, tmp24, tmp25, tmp26, tmp27, tmp28] = items8;
  function useCosmeticSheetPreviewAnimationTsx4() {
    const value = _undefined.get();
    const diff = value - _undefined2.get();
    const result = diff * (1 - _undefined3.get());
    const bound = Math.min(c3, Math.max(0, result + c3));
    const result1 = c4 * _undefined3.get();
    const rect = { top: Math.max(0, result), left: result1, right: result1, borderTopLeftRadius: bound, borderTopRightRadius: bound };
    return rect;
  }
  const items9 = [tmp24, tmp25, tmp26, tmp27, tmp28];
  useCosmeticSheetPreviewAnimationTsx4.__closure = items9;
  useCosmeticSheetPreviewAnimationTsx4.__workletHash = 5879568150672;
  useCosmeticSheetPreviewAnimationTsx4.__initData = tmp23;
  const tmpResult5 = tmp(tmp2[3]);
  const animatedStyle2 = tmpResult5.useAnimatedStyle(useCosmeticSheetPreviewAnimationTsx4);
  const items10 = [closure_11, sharedValue, headerTranslateY, 0.5, , , ];
  const useAnimatedStyle = tmp(tmp2[3]).useAnimatedStyle;
  tmp(tmp2[3]);
  items10[4] = tmp(tmp2[3]).interpolate;
  items10[5] = CLAMP;
  items10[6] = 2;
  let c0;
  let c1;
  let c2;
  let c3;
  let c4;
  let c5;
  [tmp31, tmp32, tmp33, tmp34, tmp35, tmp36, tmp37] = items10;
  function useCosmeticSheetPreviewAnimationTsx5() {
    let items;
    let num;
    let tmp2;
    const value = _undefined.get();
    if (_undefined2.get() > 0) {
      tmp2 = value >= c2;
    } else {
      tmp2 = value > 0;
    }
    const obj = { opacity: _undefined3(value, items, [1, 0], c4), zIndex: num };
    items = [0, c2];
    num = 0;
    if (!tmp2) {
      num = c5;
    }
    return obj;
  }
  const items11 = [tmp32, tmp33, tmp34, tmp35, tmp36, tmp37];
  useCosmeticSheetPreviewAnimationTsx5.__closure = items11;
  useCosmeticSheetPreviewAnimationTsx5.__workletHash = 12865456487066;
  useCosmeticSheetPreviewAnimationTsx5.__initData = tmp31;
  const obj4 = { isCosmeticSheetOpen: stateFromStores, previewAndContentStyle: animatedStyle, previewFrameStyle: animatedStyle1, previewBackgroundStyle: animatedStyle2, profileSelectorStyle: useAnimatedStyle(useCosmeticSheetPreviewAnimationTsx5) };
  return obj4;
};
