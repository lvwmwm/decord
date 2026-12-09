// Module ID: 19696
// Function ID: 19697
// Name: PlayableGameHeader
// Dependencies: [19, 17, 5187, 6052, 21, 5709, 575, 5186, 504, 1658, 5719, 5734, 19697, 16994, 5708, 1113, 4786, 8039, 6884, 2]
// Exports: default

// Module 19696 (PlayableGameHeader)
import nativeDefault from "native" /* 575 */;
import _mod1658 from "module_1658" /* 1658 */;
import TextVariants from "TextVariants" /* 5709 */;
import spring_spring from "spring/spring" /* 5719 */;
import timing_timing from "timing/timing" /* 5734 */;
import QuestConstants from "QuestConstants" /* 6052 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import AccessibilityStore from "AccessibilityStore" /* 5187 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5186 */;
import size from "module_2" /* 2 */;

let set, set2, set3;

let c9;
let closure_4;
let hasOwnProperty;
let metroImportAll;
let obj2;
let obj3;
let obj4;
({ PixelRatio: closure_4, View: hasOwnProperty } = react_native);
const orbAmount = QuestConstants.PLAYABLE_REWARD_ORB_QUANTITY;
({ jsx: metroImportAll, jsxs: c9 } = Fragment);
let c10 = 1.25;
const TextVariantsFlat = TextVariants.TextVariantsFlat;
const lineHeight = TextVariantsFlat.find((name) => "body-sm/medium" === name.name).lineHeight;
const PX_16 = nativeDefault.space.PX_16;
let closure_13 = { damping: 20, stiffness: 240, mass: 1 };
let createStyles = createStyles_mod;
let obj = { header: obj2, info: obj3, titleGroup: { flex: 1, minWidth: 0 }, productNameLayer: { position: "absolute", inset: 0 }, textShadow: obj4, subtitle: { opacity: 0.8 } };
obj2 = { height: 56, flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: nativeDefault.space.PX_12, gap: nativeDefault.space.PX_12, paddingTop: nativeDefault.space.PX_8 };
createStyles = createStyles.createStyles;
obj3 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12, flex: 1, minWidth: 0 };
obj4 = { margin: -14, padding: 14, textShadowColor: nativeDefault.colors.BLACK, textShadowOffset: { width: 0, height: 0 }, textShadowRadius: 14 };
let closure_14 = createStyles(obj);
let closure_15 = { code: "(function PlayableGameHeaderTsx1(){let[titlePosition,orbsHeight]=this.__closure;return{transform:[{translateY:(1-titlePosition.get())*orbsHeight.get()/2}]};})" };
let closure_16 = { code: "(function PlayableGameHeaderTsx2(){let[titleCrossFade]=this.__closure;return{opacity:1-titleCrossFade.get()};})" };
let closure_17 = { code: "(function PlayableGameHeaderTsx3(){let[titleCrossFade]=this.__closure;return{opacity:titleCrossFade.get()};})" };
let closure_18 = { code: "(function PlayableGameHeaderTsx4(){let[orbsProgress,ORBS_TRANSLATE_Y]=this.__closure;return{opacity:orbsProgress.get(),transform:[{translateY:(1-orbsProgress.get())*ORBS_TRANSLATE_Y}]};})" };
let result = size.fileFinishedImporting("modules/quests/native/PlayableGameHeader.tsx");

export default function PlayableGameHeader(playable) {
  let Text;
  let Text2;
  let XSmallIcon;
  let intl;
  let intl2;
  let intl3;
  let items11;
  let items12;
  let items13;
  let items14;
  let items15;
  let items16;
  let obj10;
  let obj12;
  let obj14;
  let obj15;
  let obj17;
  let obj6;
  let onClose;
  let onTimerLayout;
  let sharedValue;
  let stateFromStores;
  let str;
  let str3;
  let timerRef;
  let tmp16;
  let tmp17;
  let tmp18;
  let tmp20;
  let tmp21;
  let tmp23;
  let tmp24;
  let tmp26;
  let tmp27;
  let tmp28;
  let useReducedMotion;
  playable = playable.playable;
  ({ onClose, timerRef, onTimerLayout } = playable);
  const tmp = closure_14();
  let tmp2 = stateFromStores;
  const tmp4 = stateFromStores(sharedValue[12])(playable.id, playable.rewardTimerSeconds);
  const isClaimed = tmp4.isClaimed;
  sharedValue = undefined;
  let sharedValue2;
  let sharedValue3;
  let sharedValue1;
  const remainingSeconds = tmp4.remainingSeconds;
  let obj = isClaimed(sharedValue[8]);
  let items = [AccessibilityStore];
  stateFromStores = obj.useStateFromStores(items, () => useReducedMotion.useReducedMotion);
  let num = 0;
  const useSharedValue = isClaimed(sharedValue[9]).useSharedValue;
  isClaimed(sharedValue[9]);
  if (isClaimed) {
    num = 1;
  }
  sharedValue = useSharedValue(num);
  let num2 = 0;
  const useSharedValue2 = tmp5(tmp3[9]).useSharedValue;
  isClaimed(sharedValue[9]);
  if (isClaimed) {
    num2 = 1;
  }
  sharedValue2 = useSharedValue2(num2);
  let num3 = 0;
  const useSharedValue3 = tmp5(tmp3[9]).useSharedValue;
  isClaimed(sharedValue[9]);
  if (isClaimed) {
    num3 = 1;
  }
  sharedValue3 = useSharedValue3(num3);
  const tmp5Result8 = isClaimed(sharedValue[9]);
  sharedValue1 = tmp5Result8.useSharedValue(lineHeight * Math.min(sharedValue3.getFontScale(), maxFontSizeMultiplier));
  let obj3 = sharedValue2;
  const items1 = [isClaimed, stateFromStores, sharedValue, sharedValue2, sharedValue3];
  const effect = sharedValue2.useEffect(() => {
    let Easing;
    if (isClaimed) {
      const tmp2 = stateFromStores;
      if (!tmp2) {
        set = sharedValue.set;
        const obj = spring_spring;
        const result = set(obj.withSpring(1, closure_13));
        set2 = sharedValue2.set;
        const obj2 = timing_timing;
        set2(obj2.withTiming(1, { duration: 180 }));
        set3 = sharedValue3.set;
        const withDelay = _mod1658.withDelay;
        _mod1658;
        const obj3 = { duration: 280, easing: Easing.out(_mod1658.Easing.cubic) };
        const withTiming = timing_timing.withTiming;
        timing_timing;
        Easing = _mod1658.Easing;
        set3(withDelay(100, withTiming(1, obj3)));
      }
    }
    let num3 = 0;
    if (isClaimed) {
      num3 = 1;
    }
    const result1 = sharedValue.set(num3);
    const result2 = sharedValue2.set(num3);
    const result3 = sharedValue3.set(num3);
  }, items1);
  const items2 = [closure_15, sharedValue, sharedValue1];
  let c0;
  let c1;
  [tmp16, tmp17, tmp18] = items2;
  const tmp5Result9 = isClaimed(sharedValue[9]);
  class PlayableGameHeaderTsx1 {
    constructor() {
      let diff;
      let items;
      const obj = { transform: items };
      const obj2 = { translateY: diff * _undefined2.get() / 2 };
      diff = 1 - _undefined.get();
      items = [obj2];
      return obj;
    }
  }
  const items3 = [tmp17, tmp18];
  PlayableGameHeaderTsx1.__closure = items3;
  PlayableGameHeaderTsx1.__workletHash = 15030308431828;
  PlayableGameHeaderTsx1.__initData = tmp16;
  const animatedStyle = tmp5Result9.useAnimatedStyle(PlayableGameHeaderTsx1);
  const items4 = [closure_16, sharedValue2];
  c0 = undefined;
  [tmp20, tmp21] = items4;
  const tmp5Result10 = isClaimed(sharedValue[9]);
  class PlayableGameHeaderTsx2 {
    constructor() {
      const obj = { opacity: 1 - _undefined.get() };
      return obj;
    }
  }
  const items5 = [tmp21];
  PlayableGameHeaderTsx2.__closure = items5;
  PlayableGameHeaderTsx2.__workletHash = 3813929649092;
  PlayableGameHeaderTsx2.__initData = tmp20;
  const animatedStyle1 = tmp5Result10.useAnimatedStyle(PlayableGameHeaderTsx2);
  const items6 = [closure_17, sharedValue2];
  c0 = undefined;
  [tmp23, tmp24] = items6;
  const tmp5Result11 = isClaimed(sharedValue[9]);
  class PlayableGameHeaderTsx3 {
    constructor() {
      const obj = { opacity: _undefined.get() };
      return obj;
    }
  }
  const items7 = [tmp24];
  PlayableGameHeaderTsx3.__closure = items7;
  PlayableGameHeaderTsx3.__workletHash = 668716543321;
  PlayableGameHeaderTsx3.__initData = tmp23;
  const animatedStyle2 = tmp5Result11.useAnimatedStyle(PlayableGameHeaderTsx3);
  const items8 = [closure_18, sharedValue3, PX_16];
  c0 = undefined;
  c1 = undefined;
  [tmp26, tmp27, tmp28] = items8;
  const tmp5Result12 = isClaimed(sharedValue[9]);
  class PlayableGameHeaderTsx4 {
    constructor() {
      let items;
      const obj = { opacity: _undefined.get(), transform: items };
      items = [{ translateY: (1 - _undefined.get()) * c1 }];
      ({ translateY: (1 - _undefined.get()) * c1 });
      return obj;
    }
  }
  const items9 = [tmp27, tmp28];
  PlayableGameHeaderTsx4.__closure = items9;
  PlayableGameHeaderTsx4.__workletHash = 9012048609938;
  PlayableGameHeaderTsx4.__initData = tmp26;
  const items10 = [sharedValue1];
  const animatedStyle3 = tmp5Result12.useAnimatedStyle(PlayableGameHeaderTsx4);
  let obj2 = { style: tmp.header, children: items16 };
  const obj4 = { style: tmp.info, children: items11 };
  const obj5 = { ref: timerRef, onLayout: onTimerLayout, collapsable: false, children: closure_8(tmp2(sharedValue[13]), obj6) };
  const callback = obj3.useCallback((nativeEvent) => sharedValue1.set(nativeEvent.nativeEvent.layout.height), items10);
  obj6 = { isCompleted: isClaimed, totalSeconds: playable.rewardTimerSeconds, remainingSeconds };
  items11 = [closure_8(sharedValue1, obj5), ];
  const obj7 = { style: tmp.titleGroup, children: items14 };
  const obj8 = { style: animatedStyle, children: items13 };
  const View = tmp2(tmp3[9]).View;
  const obj9 = { style: items12, accessibilityElementsHidden: isClaimed, importantForAccessibility: str, children: closure_8(isClaimed(sharedValue[14]).Text, obj10) };
  items12 = [tmp.productNameLayer, animatedStyle1];
  str = "auto";
  const View2 = tmp2(tmp3[9]).View;
  if (isClaimed) {
    str = "no-hide-descendants";
  }
  obj10 = { variant: "body-md/semibold", color: "text-strong", lineClamp: 1, maxFontSizeMultiplier, style: tmp.textShadow, children: playable.productName };
  items13 = [closure_8(View2, obj9), ];
  let str2 = "no-hide-descendants";
  const obj11 = { style: animatedStyle2, accessibilityElementsHidden: !isClaimed, importantForAccessibility: str3, children: closure_8(Text, obj12) };
  str3 = "no-hide-descendants";
  const View3 = tmp2(tmp3[9]).View;
  if (isClaimed) {
    str3 = "auto";
  }
  obj12 = { variant: "body-md/semibold", color: "text-strong", lineClamp: 1, maxFontSizeMultiplier, style: tmp.textShadow, children: intl.string(tmp2(sharedValue[16])["08Kgg0"]) };
  Text = tmp5(tmp3[14]).Text;
  intl = tmp5(tmp3[15]).intl;
  items13[1] = closure_8(View3, obj11);
  items14 = [closure_9(View, obj8), ];
  const obj13 = { style: animatedStyle3, onLayout: callback, accessibilityElementsHidden: !isClaimed, importantForAccessibility: str2, children: closure_8(Text2, obj14) };
  const View4 = tmp2(tmp3[9]).View;
  if (isClaimed) {
    str2 = "auto";
  }
  obj14 = { variant: "body-sm/medium", color: "text-strong", lineClamp: 1, maxFontSizeMultiplier, style: items15, children: intl2.formatToPlainString(tmp2(sharedValue[16]).Hshnic, obj15) };
  items15 = [, ];
  ({ textShadow: arr16[0], subtitle: arr16[1] } = tmp);
  Text2 = tmp5(tmp3[14]).Text;
  intl2 = tmp5(tmp3[15]).intl;
  obj15 = { orbAmount };
  items14[1] = closure_8(View4, obj13);
  items11[1] = closure_9(sharedValue1, obj7);
  items16 = [closure_9(sharedValue1, obj4), ];
  const obj16 = { size: "sm", variant: "secondary-overlay", icon: closure_8(XSmallIcon, obj17), accessibilityLabel: intl3.string(isClaimed(sharedValue[15]).t.cpT0Cq), onPress: onClose };
  const IconButton = tmp5(tmp3[17]).IconButton;
  obj17 = { size: "sm", color: tmp2(sharedValue[6]).colors.CONTROL_OVERLAY_SECONDARY_TEXT_DEFAULT };
  XSmallIcon = tmp5(tmp3[18]).XSmallIcon;
  intl3 = tmp5(tmp3[15]).intl;
  items16[1] = closure_8(IconButton, obj16);
  return closure_9(sharedValue1, obj2);
};
export const PLAYABLE_HEADER_HEIGHT = 56;
