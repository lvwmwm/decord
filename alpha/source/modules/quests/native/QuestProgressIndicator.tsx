// Module ID: 17724
// Function ID: 17725
// Name: QuestProgressIndicator
// Dependencies: [19, 17, 5399, 21, 1662, 8278, 5398, 575, 504, 5951, 7031, 1383, 1114, 6808, 17647, 15009, 2]

// Module 17724 (QuestProgressIndicator)
import nativeDefault from "native" /* 575 */;
import timing_timing from "timing/timing" /* 5951 */;
import inlineStyles from "inlineStyles" /* 8278 */;
import react_mod from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import AccessibilityStore from "AccessibilityStore" /* 5399 */;
import Fragment from "Fragment" /* 21 */;
import module_1662 from "module_1662" /* 1662 */;
import createStyles from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

let set;

let c10;
let c3;
let closure_4;
let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
let unpackModuleId;
let react = react_mod;
({ useMemo: c3, useEffect: closure_4, useRef: hasOwnProperty } = react);
react = react_mod;
({ StyleSheet: metroImportDefault, View: metroImportAll } = react_native);
({ jsx: c10, jsxs: unpackModuleId } = Fragment);
let closure_12 = ["#666777", "#535564"];
let c13 = "#30C77399";
let closure_14 = module_1662.createAnimatedComponent(inlineStyles.Circle);
const QUEST_PROGRESS_DIAMETER_BY_SIZE = { "x-sm": 40, sm: 64, md: 72, "md-lg": 100, lg: 128 };
let closure_16 = createStyles.createStyles((arg0) => {
  let items;
  let items1;
  let obj2;
  let obj3;
  let obj5;
  const obj = { wrapper: { position: "relative" }, container: { position: "relative", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 1 }, completionGlow: obj2, androidCompletionGlow: obj3, canvas: obj5, imageContainer: size, progressPath: { color: nativeDefault.colors.STATUS_POSITIVE }, confetti: { position: "absolute", pointerEvents: "none" } };
  obj2 = { shadowOffset: { width: 0, height: 0 }, shadowRadius: 20, shadowOpacity: 0, elevation: 4, shadowColor: v30C77399 };
  obj3 = { borderRadius: nativeDefault.radii.round, boxShadow: items, backgroundColor: "#00A65E4D" };
  const merged = Object.assign(metroImportDefault.absoluteFillObject);
  items = [];
  const obj4 = { offsetX: 0, offsetY: 0, blurRadius: 40, color: v30C77399 };
  items[0] = obj4;
  obj5 = { transform: items1 };
  items1 = [{ rotate: "-90deg" }];
  size = { position: "absolute", height: 0.78 * arg0, width: 0.78 * arg0, borderRadius: nativeDefault.radii.round, overflow: "hidden" };
  ({ color: nativeDefault.colors.STATUS_POSITIVE });
  return obj;
});
let closure_17 = { code: "(function QuestProgressIndicatorTsx1(){let[glowOpacity]=this.__closure;return{shadowOpacity:glowOpacity.get()};})" };
let closure_18 = { code: "(function QuestProgressIndicatorTsx2(){let[glowOpacity]=this.__closure;return{opacity:glowOpacity.get()};})" };
let closure_19 = { code: "(function QuestProgressIndicatorTsx3(){let[circumference,animatedProgress]=this.__closure;return{strokeDashoffset:circumference-circumference*animatedProgress.get()};})" };
let closure_20 = { code: "(function QuestProgressIndicatorTsx4(){let[inactiveOpacity]=this.__closure;return{opacity:1-inactiveOpacity.get()};})" };
const memoResult = react.memo(function QuestProgressIndicator(loading) {
  let LinearGradient;
  let PressableOpacity;
  let View;
  let accessibilityLabel;
  let customRingWidth;
  let formatToPlainStringResult;
  let items15;
  let items16;
  let items17;
  let items18;
  let items19;
  let items20;
  let obj2;
  let obj4;
  let obj9;
  let onPress;
  let paused;
  let progress;
  let quest;
  let size2;
  let tmp17;
  let tmp18;
  let tmp20;
  let tmp21;
  let tmp25;
  let tmp26;
  let tmp27;
  let tmp29;
  let tmp30;
  let withAnimation;
  ({ quest, size, progress } = loading);
  let flag = loading.loading;
  if (flag === undefined) {
    flag = false;
  }
  let flag2 = loading.hasConfetti;
  if (flag2 === undefined) {
    flag2 = false;
  }
  ({ onPress, accessibilityLabel, customRingWidth } = loading);
  let stateFromStores;
  let closure_3;
  let scale;
  let confetti;
  let sharedValue;
  let sharedValue1;
  let closure_8;
  let sharedValue2;
  let ref;
  let tmp = progress;
  let tmp2 = stateFromStores;
  ({ withAnimation, paused } = loading);
  let obj = progress(stateFromStores[8]);
  let items = [sharedValue2];
  stateFromStores = obj.useStateFromStores(items, () => sharedValue2.useReducedMotion);
  if (customRingWidth == null) {
    customRingWidth = { "x-sm": 3, sm: 3, md: 3, "md-lg": 4, lg: 6 }[size];
  }
  closure_3 = tmp4;
  const tmp5 = { "x-sm": 1.6, sm: 1, md: 1.4, "md-lg": 1.5, lg: 1.6 }[size];
  scale = tmp5;
  let result = tmp4 / 2;
  let result1 = customRingWidth / 2;
  const result2 = 2 * Math.PI;
  const tmp9 = closure_16(obj[size]);
  confetti = tmp9;
  const tmpResult = tmp(tmp2[4]);
  sharedValue = tmpResult.useSharedValue(progress);
  let num = 0;
  const useSharedValue = tmp(tmp2[4]).useSharedValue;
  tmp(tmp2[4]);
  if (flag) {
    num = 0.7;
  }
  sharedValue1 = useSharedValue(num);
  const userStatus = quest.userStatus;
  let completedAt;
  if (userStatus != null) {
    completedAt = userStatus.completedAt;
  }
  closure_8 = tmp14;
  let num2 = 0;
  const useSharedValue2 = tmp(tmp2[4]).useSharedValue;
  tmp(tmp2[4]);
  if (null != completedAt) {
    num2 = 0;
    if (!stateFromStores) {
      num2 = 1;
    }
  }
  sharedValue2 = useSharedValue2(num2);
  const items1 = [closure_17, sharedValue2];
  let c0;
  [tmp17, tmp18] = items1;
  const tmpResult11 = tmp(tmp2[4]);
  class QuestProgressIndicatorTsx1 {
    constructor() {
      const obj = { shadowOpacity: _undefined.get() };
      return obj;
    }
  }
  const items2 = [tmp18];
  QuestProgressIndicatorTsx1.__closure = items2;
  QuestProgressIndicatorTsx1.__workletHash = 3121805679544;
  QuestProgressIndicatorTsx1.__initData = tmp17;
  const animatedStyle = tmpResult11.useAnimatedStyle(QuestProgressIndicatorTsx1);
  const items3 = [closure_18, sharedValue2];
  c0 = undefined;
  [tmp20, tmp21] = items3;
  const diff = result - result1;
  const result3 = result2 * diff;
  const tmpResult12 = tmp(tmp2[4]);
  class QuestProgressIndicatorTsx2 {
    constructor() {
      const obj = { opacity: _undefined.get() };
      return obj;
    }
  }
  const items4 = [tmp21];
  QuestProgressIndicatorTsx2.__closure = items4;
  QuestProgressIndicatorTsx2.__workletHash = 9525209165725;
  QuestProgressIndicatorTsx2.__initData = tmp20;
  const animatedStyle1 = tmpResult12.useAnimatedStyle(QuestProgressIndicatorTsx2);
  const items5 = [closure_19, result3, sharedValue];
  c0 = undefined;
  let c1;
  [tmp25, tmp26, tmp27] = items5;
  const tmpResult13 = tmp(tmp2[4]);
  class QuestProgressIndicatorTsx3 {
    constructor() {
      const obj = { strokeDashoffset: c0 - c0 * _undefined.get() };
      return obj;
    }
  }
  const items6 = [tmp26, tmp27];
  QuestProgressIndicatorTsx3.__closure = items6;
  QuestProgressIndicatorTsx3.__workletHash = 1132687459350;
  QuestProgressIndicatorTsx3.__initData = tmp25;
  const animatedProps = tmpResult13.useAnimatedProps(QuestProgressIndicatorTsx3);
  const items7 = [closure_20, sharedValue1];
  c0 = undefined;
  [tmp29, tmp30] = items7;
  const tmpResult14 = tmp(tmp2[4]);
  class QuestProgressIndicatorTsx4 {
    constructor() {
      const obj = { opacity: 1 - _undefined.get() };
      return obj;
    }
  }
  const items8 = [tmp30];
  QuestProgressIndicatorTsx4.__closure = items8;
  QuestProgressIndicatorTsx4.__workletHash = 8680086150119;
  QuestProgressIndicatorTsx4.__initData = tmp29;
  const items9 = [sharedValue, progress, stateFromStores];
  const animatedStyle2 = tmpResult14.useAnimatedStyle(QuestProgressIndicatorTsx4);
  scale(() => {
    let num = 500;
    set = sharedValue.set;
    const withTiming = timing_timing.withTiming;
    timing_timing;
    const tmp3 = progress;
    if (stateFromStores) {
      num = 0;
    }
    const result = set(withTiming(tmp3, { duration: num }));
    return () => {
      const obj = progress(stateFromStores[4]);
      obj.cancelAnimation(sharedValue);
    };
  }, items9);
  const items10 = [sharedValue1, flag];
  scale(() => {
    let num = 0;
    set = sharedValue1.set;
    const withTiming = timing_timing.withTiming;
    timing_timing;
    if (flag) {
      num = 0.7;
    }
    const result = set(withTiming(num, { duration: 500 }));
    return () => {
      const obj = progress(stateFromStores[4]);
      obj.cancelAnimation(sharedValue1);
    };
  }, items10);
  const tmp34 = confetti(null);
  ref = tmp34;
  const items11 = [tmp9.confetti, tmp5, tmp4];
  const items12 = [null != completedAt, sharedValue2, stateFromStores];
  const tmp35 = closure_3(() => {
    let items;
    const obj = { width: height, height, transform: items };
    const merged = Object.assign(confetti.confetti);
    items = [];
    const obj2 = { scale };
    items[0] = obj2;
    return obj;
  }, items11);
  scale(() => {
    const tmp = stateFromStores;
    if (!tmp) {
      const tmp2 = closure_8;
      if (tmp2) {
        set = sharedValue2.set;
        const obj = timing_timing;
        const result = set(obj.withTiming(1, { duration: 500 }));
        const current = ref.current;
        if (current != null) {
          current.play();
        }
      }
    }
    const result1 = sharedValue2.set(0);
    const current2 = ref.current;
    if (current2 != null) {
      current2.reset();
    }
  }, items12);
  if (null == onPress) {
    PressableOpacity = sharedValue.Fragment;
  } else {
    PressableOpacity = tmp(tmp2[10]).PressableOpacity;
  }
  const rounded = Math.round(100 * progress);
  if (null == onPress) {
    obj2 = {};
  } else {
    obj2 = { onPress };
  }
  const obj3 = { children: closure_11(View, obj4) };
  let merged = Object.assign(obj2);
  const items13 = [tmp9.wrapper, ];
  View = flag(tmp2[4]).View;
  let tmp43 = null;
  const tmpResult15 = tmp(tmp2[11]);
  if (tmpResult15.isIOS()) {
    const items14 = [tmp9.completionGlow, animatedStyle];
    tmp43 = items14;
  }
  obj4 = { style: items13, accessible: true, accessibilityRole: "progressbar", accessibilityLabel: formatToPlainStringResult, accessibilityValue: { min: 0, max: 100, now: rounded }, children: items16 };
  items13[1] = tmp43;
  formatToPlainStringResult = accessibilityLabel;
  if (accessibilityLabel == null) {
    const intl = tmp(tmp2[12]).intl;
    const obj5 = { percent: rounded };
    formatToPlainStringResult = intl.formatToPlainString(tmp(tmp2[12]).t.Gj8Jqn, obj5);
  }
  let tmp39Result = null;
  const tmpResult16 = tmp(tmp2[11]);
  if (tmpResult16.isAndroid()) {
    const obj6 = { pointerEvents: "none", style: items15 };
    items15 = [tmp9.androidCompletionGlow, animatedStyle1];
    tmp39Result = tmp39(tmp42(tmp2[4]).View, obj6);
  }
  items16 = [tmp39Result, ];
  const obj7 = { style: items17, children: items20 };
  items17 = [tmp9.container, animatedStyle2];
  const View2 = tmp42(tmp2[4]).View;
  const size1 = { height: tmp4, width: tmp4, style: tmp9.canvas, children: items19 };
  const Svg = tmp(tmp2[5]).Svg;
  const obj8 = { children: closure_11(LinearGradient, obj9) };
  const Defs = tmp(tmp2[5]).Defs;
  obj9 = { id: "underlayGradient", x1: "0", y1: "0.5", x2: "1", y2: "0.5", children: items18 };
  LinearGradient = tmp(tmp2[5]).LinearGradient;
  items18 = [, ];
  const obj10 = { offset: "0", stopColor: closure_12[0] };
  items18[0] = ref(tmp(tmp2[5]).Stop, obj10);
  const obj11 = { offset: "1", stopColor: closure_12[1] };
  items18[1] = ref(tmp(tmp2[5]).Stop, obj11);
  items19 = [ref(Defs, obj8), , ];
  const obj12 = { cx: obj[size] / 2, cy: obj[size] / 2, r: diff, fill: "none", stroke: "url(#underlayGradient)", strokeWidth: customRingWidth };
  items19[1] = ref(tmp(tmp2[5]).Circle, obj12);
  const obj13 = { cx: obj[size] / 2, cy: obj[size] / 2, r: diff, fill: "none", stroke: tmp9.progressPath.color, strokeWidth: customRingWidth, strokeDasharray: result3, strokeLinecap: "round", animatedProps };
  items19[2] = ref(closure_14, obj13);
  items20 = [closure_11(Svg, size1), , ];
  let tmp39Result2 = null;
  if (flag2) {
    const obj14 = { ref: tmp34, style: tmp35, source: tmp(tmp2[14]), autoPlay: false, loop: false };
    const tmp42Result = flag(tmp2[13]);
    tmp39Result2 = tmp39(tmp42Result, obj14);
  }
  items20[1] = tmp39Result2;
  const obj15 = { style: tmp9.imageContainer, children: ref(flag(tmp2[15]), size2) };
  size2 = { quest, height: 0.78 * tmp4, width: 0.78 * tmp4, withAnimation, paused, accessibilityLabelPrefix: accessibilityLabel };
  items20[2] = ref(closure_8, obj15);
  items16[1] = closure_11(View2, obj7);
  return ref(PressableOpacity, obj3);
});
let size = size_mod;
let result = size.fileFinishedImporting("modules/quests/native/QuestProgressIndicator.tsx");

export default memoResult;
export const COMPLETION_GLOW_SHADOW_RADIUS = 20;
export const COMPLETION_GLOW_CLEARANCE = 40;
export { QUEST_PROGRESS_DIAMETER_BY_SIZE };
