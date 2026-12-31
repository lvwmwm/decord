// Module ID: 13050
// Function ID: 13051
// Name: ConjureRecipientFrame
// Dependencies: [19, 17, 5399, 5580, 21, 575, 5398, 1662, 5952, 13051, 5925, 12467, 5926, 1114, 4499, 1503, 13052, 504, 13039, 13053, 6139, 8273, 13055, 5940, 13057, 12308, 6868, 13059, 13061, 2]
// Exports: ConjureShareIncludes, default

// Module 13050 (ConjureRecipientFrame)
import nativeDefault from "native" /* 575 */;
import useWindowDimensionsDefault from "useWindowDimensions" /* 1503 */;
import _mod1662 from "module_1662" /* 1662 */;
import _modDef4499 from "module_4499" /* 4499 */;
import FramesConstants from "FramesConstants" /* 5580 */;
import Stack_Stack from "Stack/Stack" /* 5925 */;
import Text_Text from "Text/Text" /* 5926 */;
import timing_timing from "timing/timing" /* 5952 */;
import useConjureSharedProjectFrameDefault from "useConjureSharedProjectFrame" /* 13039 */;
import useConjureDemoProgress from "useConjureDemoProgress" /* 13051 */;
import useConjureRecipientFrameDefault from "useConjureRecipientFrame" /* 13052 */;
import useInlineFrameOAuthNavigationDefault from "useInlineFrameOAuthNavigation" /* 13053 */;
import FrameRenderTargetDefault from "FrameRenderTarget" /* 13057 */;
import conjureShareIncludesDefault from "conjureShareIncludes" /* 13059 */;
import conjurePublishIncludeIcons from "conjurePublishIncludeIcons" /* 13061 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import AccessibilityStore from "AccessibilityStore" /* 5399 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
const _modDef1662 = _mod1662;
const useConjureDemoProgressDefault = useConjureDemoProgress;
let _require, dependencyMap, importDefault, label, set, set2, set3, set4, set5;

let StyleSheet;
let c10;
let c9;
let closure_4;
let hasOwnProperty;
let metroImportAll;
let obj10;
let obj11;
let obj12;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let obj8;
let obj9;
let size;
let size1;
let size2;
function RevealVeil() {
  let items3;
  let sharedValue;
  let tmp5;
  let tmp6;
  const tmp = closure_12();
  let obj = sharedValue(1662);
  sharedValue = obj.useSharedValue(1);
  const items = [sharedValue];
  const effect = react.useEffect(() => {
    set = sharedValue.set;
    let obj = timing_timing;
    const obj2 = { duration: useConjureDemoProgress.DEMO_REVEAL_FADE_MS };
    const result = set(obj.withTiming(0, obj2));
    return () => {
      const obj = sharedValue(dependencyMap[7]);
      return obj.cancelAnimation(closure_1_0);
    };
  }, items);
  let obj2 = sharedValue(1662);
  const items1 = [closure_13, sharedValue];
  let c0;
  [tmp5, tmp6] = items1;
  class ConjureRecipientFrameTsx1 {
    constructor() {
      const obj = { opacity: _undefined.get() };
      return obj;
    }
  }
  const items2 = [tmp6];
  ConjureRecipientFrameTsx1.__closure = items2;
  ConjureRecipientFrameTsx1.__workletHash = 573807664424;
  ConjureRecipientFrameTsx1.__initData = tmp5;
  const animatedStyle = obj2.useAnimatedStyle(ConjureRecipientFrameTsx1);
  const obj3 = { pointerEvents: "none", style: items3, accessible: false };
  items3 = [tmp.revealVeil, animatedStyle];
  return closure_8(_modDef1662.View, obj3);
}
function DemoLoadingOverlay(demoProgress) {
  let Stack;
  let View2;
  let closure_2;
  let intl;
  let items14;
  let items15;
  let items16;
  let items17;
  let items18;
  let items19;
  let obj10;
  let obj11;
  let obj15;
  let obj18;
  let tmp16;
  let tmp17;
  let tmp20Result;
  let tmp21;
  let tmp22;
  let tmp23;
  let tmp25;
  let tmp26;
  let tmp27;
  let tmp29;
  let tmp30;
  let tmp32;
  let tmp33;
  let tmp34;
  let tmp35;
  demoProgress = demoProgress.demoProgress;
  const reducedMotion = demoProgress.reducedMotion;
  const application = demoProgress.application;
  let tmp = closure_12();
  let tmp2 = "completing" === demoProgress.phase;
  dependencyMap = tmp2;
  let obj = demoProgress(1662);
  const sharedValue = obj.useSharedValue(demoProgress.progress);
  let obj2 = demoProgress(1662);
  const sharedValue1 = obj2.useSharedValue(0);
  let obj3 = demoProgress(1662);
  const sharedValue2 = obj3.useSharedValue(0);
  let obj4 = demoProgress(1662);
  let num = 1;
  const sharedValue3 = obj4.useSharedValue(1);
  let obj5 = demoProgress(1662);
  const sharedValue4 = obj5.useSharedValue(0);
  let obj6 = demoProgress(1662);
  const sharedValue5 = obj6.useSharedValue(1);
  let obj7 = demoProgress(1662);
  const sharedValue6 = obj7.useSharedValue(0);
  let items = [sharedValue1];
  const items1 = [demoProgress.progress, tmp2, sharedValue];
  const callback = sharedValue.useCallback((nativeEvent) => {
    const result = sharedValue1.set(nativeEvent.nativeEvent.layout.width);
  }, items);
  const effect = sharedValue.useEffect(() => {
    let outResult;
    let num = 160;
    set = sharedValue.set;
    const withTiming = timing_timing.withTiming;
    const progress = demoProgress.progress;
    timing_timing;
    if (closure_2) {
      num = tmp2(13051).DEMO_COMPLETE_FILL_MS;
    }
    const obj = { duration: num, easing: outResult };
    const Easing = tmp2(1662).Easing;
    const out = Easing.out;
    const Easing2 = tmp2(1662).Easing;
    if (closure_2) {
      outResult = out(Easing2.cubic);
    } else {
      outResult = out(Easing2.quad);
    }
    const result = set(withTiming(progress, obj));
  }, items1);
  const items2 = [sharedValue6, sharedValue4, sharedValue2, sharedValue3, sharedValue5, sharedValue];
  const effect1 = sharedValue.useEffect(() => () => {
    const obj = demoProgress(closure_2[7]);
    obj.cancelAnimation(sharedValue);
    const obj2 = demoProgress(closure_2[7]);
    obj2.cancelAnimation(sharedValue2);
    const obj3 = demoProgress(closure_2[7]);
    obj3.cancelAnimation(sharedValue3);
    const obj4 = demoProgress(closure_2[7]);
    obj4.cancelAnimation(sharedValue4);
    const obj5 = demoProgress(closure_2[7]);
    obj5.cancelAnimation(sharedValue5);
    const obj6 = demoProgress(closure_2[7]);
    obj6.cancelAnimation(sharedValue6);
  }, items2);
  const items3 = [sharedValue6, sharedValue4, sharedValue2, sharedValue3, tmp2, sharedValue5, reducedMotion];
  const effect2 = sharedValue.useEffect(() => {
    let Easing;
    let Easing2;
    let Easing3;
    let Easing4;
    let Easing5;
    let Easing6;
    let Easing7;
    let Easing8;
    const tmp = reducedMotion;
    if (tmp) {
      const obj11 = _mod1662;
      obj11.cancelAnimation(sharedValue2);
      const obj12 = _mod1662;
      obj12.cancelAnimation(sharedValue4);
      const result = sharedValue2.set(0);
      const result1 = sharedValue4.set(0);
    } else {
      const tmp2 = closure_2;
      if (tmp2) {
        const obj4 = _mod1662;
        obj4.cancelAnimation(sharedValue2);
        const obj5 = _mod1662;
        obj5.cancelAnimation(sharedValue4);
        set3 = sharedValue2.set;
        const obj2 = { duration: 110, easing: Easing4.out(_mod1662.Easing.ease) };
        const withTiming4 = timing_timing.withTiming;
        timing_timing;
        Easing4 = _mod1662.Easing;
        set3(withTiming4(0, obj2));
        const result2 = sharedValue4.set(1);
        set4 = sharedValue3.set;
        const withSequence2 = _mod1662.withSequence;
        _mod1662;
        const obj3 = { duration: 110, easing: Easing5.out(_mod1662.Easing.cubic) };
        const withTiming5 = timing_timing.withTiming;
        timing_timing;
        Easing5 = _mod1662.Easing;
        const withTiming5Result = withTiming5(1.09, obj3);
        const obj6 = { duration: 110, easing: Easing6.out(_mod1662.Easing.cubic) };
        const withTiming6 = timing_timing.withTiming;
        timing_timing;
        Easing6 = _mod1662.Easing;
        set4(withSequence2(withTiming5Result, withTiming6(1, obj6)));
        set5 = sharedValue5.set;
        const withDelay = _mod1662.withDelay;
        _mod1662;
        const DEMO_COMPLETE_FILL_MS = useConjureDemoProgress.DEMO_COMPLETE_FILL_MS;
        const obj7 = { duration: useConjureDemoProgress.DEMO_REVEAL_FADE_MS, easing: Easing7.out(_mod1662.Easing.ease) };
        const withTiming7 = timing_timing.withTiming;
        timing_timing;
        Easing7 = _mod1662.Easing;
        set5(withDelay(DEMO_COMPLETE_FILL_MS, withTiming7(0, obj7)));
        const set6 = sharedValue6.set;
        const withDelay2 = _mod1662.withDelay;
        _mod1662;
        const DEMO_COMPLETE_FILL_MS2 = useConjureDemoProgress.DEMO_COMPLETE_FILL_MS;
        const obj8 = { duration: useConjureDemoProgress.DEMO_REVEAL_FADE_MS, easing: Easing8.out(_mod1662.Easing.ease) };
        const withTiming8 = timing_timing.withTiming;
        timing_timing;
        Easing8 = _mod1662.Easing;
        set6(withDelay2(DEMO_COMPLETE_FILL_MS2, withTiming8(1, obj8)));
      } else {
        const result3 = sharedValue5.set(1);
        const result4 = sharedValue6.set(0);
        const result5 = sharedValue3.set(1);
        set = sharedValue2.set;
        const withRepeat = _mod1662.withRepeat;
        _mod1662;
        const withSequence = _mod1662.withSequence;
        _mod1662;
        const withTiming = timing_timing.withTiming;
        const obj = { duration: 1200, easing: Easing.inOut(_mod1662.Easing.ease) };
        timing_timing;
        const tmp21 = -nativeDefault.space.PX_4;
        Easing = _mod1662.Easing;
        const withTimingResult = withTiming(tmp21, obj);
        const obj9 = { duration: 1200, easing: Easing2.inOut(_mod1662.Easing.ease) };
        const withTiming2 = timing_timing.withTiming;
        timing_timing;
        Easing2 = _mod1662.Easing;
        const result6 = set(withRepeat(withSequence(withTimingResult, withTiming2(0, obj9)), -1, false));
        const result7 = sharedValue4.set(0);
        set2 = sharedValue4.set;
        const withRepeat2 = _mod1662.withRepeat;
        _mod1662;
        const obj10 = { duration: 1900, easing: Easing3.out(_mod1662.Easing.ease) };
        const withTiming3 = timing_timing.withTiming;
        timing_timing;
        Easing3 = _mod1662.Easing;
        set2(withRepeat2(withTiming3(1, obj10), -1, false));
      }
    }
    return tmp48;
  }, items3);
  let obj8 = demoProgress(1662);
  const items4 = [closure_15, sharedValue5];
  let c0;
  [tmp16, tmp17] = items4;
  class ConjureRecipientFrameTsx2 {
    constructor() {
      const obj = { opacity: _undefined.get() };
      return obj;
    }
  }
  const items5 = [tmp17];
  ConjureRecipientFrameTsx2.__closure = items5;
  ConjureRecipientFrameTsx2.__workletHash = 13723150928139;
  ConjureRecipientFrameTsx2.__initData = tmp16;
  const animatedStyle = obj8.useAnimatedStyle(ConjureRecipientFrameTsx2);
  const items6 = [closure_16, sharedValue6, ];
  const useAnimatedStyle = tmp3(1662).useAnimatedStyle;
  demoProgress(1662);
  items6[2] = reducedMotion(575);
  c0 = undefined;
  let c1;
  [tmp21, tmp22, tmp23] = items6;
  class ConjureRecipientFrameTsx3 {
    constructor() {
      let items;
      const value = _undefined.get();
      const obj = { transform: items };
      items = [, ];
      const obj2 = { translateY: -_undefined2.space.PX_6 * value };
      items[0] = obj2;
      const obj3 = { scale: 1 - 0.04 * value };
      items[1] = obj3;
      return obj;
    }
  }
  const items7 = [tmp22, tmp23];
  ConjureRecipientFrameTsx3.__closure = items7;
  ConjureRecipientFrameTsx3.__workletHash = 3843365718515;
  ConjureRecipientFrameTsx3.__initData = tmp21;
  const animatedStyle1 = useAnimatedStyle(ConjureRecipientFrameTsx3);
  const items8 = [closure_17, sharedValue2, sharedValue3];
  c0 = undefined;
  c1 = undefined;
  [tmp25, tmp26, tmp27] = items8;
  const tmp3Result4 = demoProgress(1662);
  class ConjureRecipientFrameTsx4 {
    constructor() {
      let items;
      const obj = { transform: items };
      items = [{ translateY: _undefined.get() }, ];
      ({ translateY: _undefined.get() });
      items[1] = { scale: _undefined2.get() };
      ({ scale: _undefined2.get() });
      return obj;
    }
  }
  const items9 = [tmp26, tmp27];
  ConjureRecipientFrameTsx4.__closure = items9;
  ConjureRecipientFrameTsx4.__workletHash = 3556126212672;
  ConjureRecipientFrameTsx4.__initData = tmp25;
  const animatedStyle2 = tmp3Result4.useAnimatedStyle(ConjureRecipientFrameTsx4);
  const items10 = [closure_18, sharedValue4];
  c0 = undefined;
  [tmp29, tmp30] = items10;
  const tmp3Result5 = demoProgress(1662);
  class ConjureRecipientFrameTsx5 {
    constructor() {
      let items;
      const value = _undefined.get();
      const obj = { opacity: 0.7 * (1 - value), transform: items };
      items = [];
      const obj2 = { scale: 0.92 + 0.46 * value };
      items[0] = obj2;
      return obj;
    }
  }
  const items11 = [tmp30];
  ConjureRecipientFrameTsx5.__closure = items11;
  ConjureRecipientFrameTsx5.__workletHash = 16113603481297;
  ConjureRecipientFrameTsx5.__initData = tmp29;
  const animatedStyle3 = tmp3Result5.useAnimatedStyle(ConjureRecipientFrameTsx5);
  if (sharedValue1.isRTL) {
    num = -1;
  }
  const items12 = [closure_19, sharedValue1, sharedValue, num];
  c0 = undefined;
  c1 = undefined;
  let c2;
  [tmp32, tmp33, tmp34, tmp35] = items12;
  const tmp3Result6 = demoProgress(1662);
  class ConjureRecipientFrameTsx6 {
    constructor() {
      let items;
      let obj;
      const value = _undefined.get();
      const value2 = _undefined2.get();
      if (value <= 0) {
        const _HermesInternal = HermesInternal;
        obj = { width: "" + value2 + "%" };
        const obj2 = { width: "" + value2 + "%" };
      } else {
        obj = { width: "100%", transform: items };
        items = [{ translateX: c2 * ((value2 - 100) / 100) * value }];
        const obj3 = { translateX: c2 * ((value2 - 100) / 100) * value };
      }
      return obj;
    }
  }
  const items13 = [tmp33, tmp34, tmp35];
  ConjureRecipientFrameTsx6.__closure = items13;
  ConjureRecipientFrameTsx6.__workletHash = 1381154309884;
  ConjureRecipientFrameTsx6.__initData = tmp32;
  const animatedStyle4 = tmp3Result6.useAnimatedStyle(ConjureRecipientFrameTsx6);
  let str = "auto";
  let str2 = "auto";
  const View = tmp20(1662).View;
  if (tmp2) {
    str2 = "none";
  }
  let obj9 = { pointerEvents: str2, accessible: false, accessibilityElementsHidden: tmp2, importantForAccessibility: str, style: items14, children: tmp37(View2, obj10) };
  if (tmp2) {
    str = "no-hide-descendants";
  }
  items14 = [tmp.loadingOverlay, animatedStyle];
  obj10 = { style: items15, children: tmp38(Stack, obj11) };
  items15 = [tmp.loadingCard, animatedStyle1];
  View2 = tmp20(1662).View;
  obj11 = { spacing: tmp20(575).space.PX_12, align: "center", children: items18 };
  Stack = tmp3(5925).Stack;
  const tmp39 = sharedValue2;
  let obj12 = { style: tmp.loadingIconWrap, children: items17 };
  let tmp37Result = null;
  if (!reducedMotion) {
    tmp37Result = null;
    if (!tmp2) {
      const obj13 = { pointerEvents: "none", accessible: false, style: items16 };
      items16 = [tmp.loadingIconHalo, animatedStyle3];
      tmp37Result = tmp37(tmp20(1662).View, obj13);
    }
  }
  items17 = [tmp37Result, ];
  const obj14 = { style: animatedStyle2, children: sharedValue5(tmp20Result, obj15) };
  const View3 = tmp20(1662).View;
  obj15 = { application, size: PX_48, radius: reducedMotion(575).radii.sm };
  tmp20Result = reducedMotion(12467);
  items17[1] = sharedValue5(View3, obj14);
  items18 = [tmp38(tmp39, obj12), , , ];
  let str3 = "polite";
  const Text = tmp3(5926).Text;
  if (tmp2) {
    str3 = "none";
  }
  const obj16 = { variant: "body-md/medium", color: "text-strong", accessibilityLiveRegion: str3, children: demoProgress.label };
  items18[1] = sharedValue5(Text, obj16);
  const obj17 = { style: tmp.progressTrack, onLayout: callback, accessible: !tmp2, accessibilityRole: "progressbar", accessibilityLabel: demoProgress.label, accessibilityValue: { min: 0, max: 100, now: demoProgress.progress }, children: sharedValue5(reducedMotion(1662).View, obj18) };
  obj18 = { style: items19 };
  items19 = [tmp.progressFill, animatedStyle4];
  items18[2] = sharedValue5(tmp39, obj17);
  let tmp37Result2 = null;
  if (demoProgress.showSlowHint) {
    const obj19 = { variant: "body-xs/normal", color: "text-muted", style: tmp.hint, children: intl.string(reducedMotion(4499).N6PmyL) };
    const Text2 = tmp3(5926).Text;
    intl = tmp3(1114).intl;
    tmp37Result2 = tmp37(Text2, obj19);
  }
  items18[3] = tmp37Result2;
  return sharedValue5(View, obj9);
}
({ I18nManager: closure_4, StyleSheet, View: hasOwnProperty } = react_native);
const FrameLayoutModes = FramesConstants.FrameLayoutModes;
({ jsx: metroImportAll, jsxs: c9, Fragment: c10 } = Fragment);
const PX_6 = nativeDefault.space.PX_6;
const PX_48 = nativeDefault.space.PX_48;
let createStyles = createStyles_mod;
let obj = { noticeBar: obj2, previewNoticeBar: obj3, liveNoticeBar: obj4, noticeMeta: obj5, noticeText: { flexShrink: 1 }, stage: obj6, spinner: { alignSelf: "center" }, revealVeil: obj7, notice: obj8, loadingOverlay: obj9, loadingCard: obj10, loadingIconWrap: { alignItems: "center", justifyContent: "center" }, loadingIconHalo: size, progressTrack: size1, progressFill: size2, hint: { textAlign: "center" }, rows: obj11, row: obj12, name: { flex: 1 } };
obj2 = { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: nativeDefault.space.PX_8, marginHorizontal: -nativeDefault.space.PX_16, paddingHorizontal: nativeDefault.space.PX_12, paddingVertical: nativeDefault.space.PX_6, borderBottomWidth: 1 };
createStyles = createStyles.createStyles;
obj3 = { backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_INFO, borderBottomColor: nativeDefault.colors.INLINENOTICE_BORDER_INFO };
obj4 = { backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_POSITIVE, borderBottomColor: nativeDefault.colors.INLINENOTICE_BORDER_POSITIVE };
obj5 = { flex: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_6, minWidth: 0 };
obj6 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST, marginHorizontal: -nativeDefault.space.PX_16, justifyContent: "center", overflow: "hidden" };
obj7 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
let merged = Object.assign(StyleSheet.absoluteFillObject);
obj8 = { padding: nativeDefault.space.PX_16, width: "100%", alignSelf: "center" };
obj9 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST, alignItems: "center", justifyContent: "center" };
const merged1 = Object.assign(StyleSheet.absoluteFillObject);
obj10 = { padding: nativeDefault.space.PX_24, width: "100%", maxWidth: 300, alignSelf: "center" };
size = { position: "absolute", width: PX_48 + nativeDefault.space.PX_12, height: PX_48 + nativeDefault.space.PX_12, borderRadius: nativeDefault.radii.md, backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_INFO };
size1 = { width: "100%", height: PX_6, borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_STRONG, overflow: "hidden" };
size2 = { width: "100%", height: "100%", borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.BACKGROUND_BRAND };
obj11 = { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE, borderRadius: nativeDefault.radii.sm };
obj12 = { padding: nativeDefault.space.PX_12 };
let closure_12 = createStyles(obj);
let closure_13 = { code: "(function ConjureRecipientFrameTsx1(){let[opacity]=this.__closure;return{opacity:opacity.get()};})" };
let closure_15 = { code: "(function ConjureRecipientFrameTsx2(){let[overlayOpacity]=this.__closure;return{opacity:overlayOpacity.get()};})" };
let closure_16 = { code: "(function ConjureRecipientFrameTsx3(){let[cardExit,tokens]=this.__closure;const exit=cardExit.get();return{transform:[{translateY:-tokens.space.PX_6*exit},{scale:1-0.04*exit}]};})" };
let closure_17 = { code: "(function ConjureRecipientFrameTsx4(){let[iconFloat,iconScale]=this.__closure;return{transform:[{translateY:iconFloat.get()},{scale:iconScale.get()}]};})" };
let closure_18 = { code: "(function ConjureRecipientFrameTsx5(){let[haloProgress]=this.__closure;const p=haloProgress.get();return{opacity:0.7*(1-p),transform:[{scale:0.92+0.46*p}]};})" };
let closure_19 = { code: "(function ConjureRecipientFrameTsx6(){let[trackWidth,progress,fillDirection]=this.__closure;const width=trackWidth.get();const pct=progress.get();if(width<=0){return{width:pct+\"%\"};}return{width:'100%',transform:[{translateX:fillDirection*((pct-100)/100)*width}]};})" };
size = size_mod;
let result = size.fileFinishedImporting("modules/conjure/share/native/ConjureRecipientFrame.tsx");

export default function ConjureRecipientFrame(onClose) {
  let attempt;
  let channelId;
  let closure_1;
  let demo;
  let frameId;
  let guildId;
  let intl4;
  let intl5;
  let items2;
  let items5;
  let items7;
  let items8;
  let obj13;
  let reset;
  let retry;
  let shared;
  let state;
  let string;
  let string2;
  let tmp18Result;
  let tmp2Result5;
  let tmp2Result6;
  let useReducedMotion;
  onClose = onClose.onClose;
  const merged = Object.assign(onClose, Object.assign({ onClose: 0 }));
  importDefault = undefined;
  const height = useWindowDimensionsDefault().height;
  const tmp4 = closure_12();
  ({ shared, guildId, channelId } = merged);
  ({ demo, frameId, attempt, state, retry, reset } = useConjureRecipientFrameDefault(merged));
  let tmp7 = demo;
  useConjureRecipientFrameDefault(merged);
  const tmp6 = useConjureDemoProgressDefault;
  if (demo) {
    tmp7 = "ready" === state;
  }
  const tmp6Result = tmp6("pending" === state, tmp7, attempt);
  const items = [AccessibilityStore];
  const obj = onClose(504);
  const stateFromStores = obj.useStateFromStores(items, () => useReducedMotion.useReducedMotion);
  const obj2 = { guildId, channelId };
  const tmp11 = useConjureSharedProjectFrameDefault(shared.project, shared.application, obj2);
  importDefault = tmp11;
  const obj3 = onClose(13039);
  const sharedFrameDestinationLabel = obj3.useSharedFrameDestinationLabel(shared.project, shared.application, obj2);
  let id = null;
  const tmp2Result = useInlineFrameOAuthNavigationDefault;
  if (!demo) {
    id = null;
    if ("ready" === state) {
      id = shared.application.id;
    }
  }
  tmp2Result(id);
  const items1 = [tmp4.noticeBar, ];
  const obj4 = { style: items1, children: null };
  items1[1] = demo ? tmp4.previewNoticeBar : tmp4.liveNoticeBar;
  const obj5 = { style: tmp4.noticeMeta, children: items2 };
  const CircleInformationIcon = tmp9(6139).CircleInformationIcon;
  const colors = tmp2(575).colors;
  items2 = [, , ];
  const obj6 = { size: "xs", color: demo ? colors.ICON_FEEDBACK_INFO : colors.ICON_FEEDBACK_POSITIVE };
  items2[0] = closure_8(CircleInformationIcon, obj6);
  let str3 = "text-feedback-positive";
  const Text = tmp9(5926).Text;
  if (demo) {
    str3 = "text-feedback-info";
  }
  const obj7 = { variant: "body-xs/semibold", color: str3, children: string(demo ? tmp2Result5["SPpJ9/"] : tmp2Result5.JIiqbR) };
  const intl = tmp9(1114).intl;
  string = intl.string;
  tmp2Result5 = _modDef4499;
  items2[1] = closure_8(Text, obj7);
  const obj8 = { variant: "body-xs/normal", color: "text-default", style: tmp4.noticeText, lineClamp: 1, children: string2(demo ? tmp2Result6.LNvYZ9 : tmp2Result6.JY8K8F) };
  const Text2 = tmp9(5926).Text;
  const intl2 = tmp9(1114).intl;
  string2 = intl2.string;
  tmp2Result6 = _modDef4499;
  items2[2] = closure_8(Text2, obj8);
  const items3 = [closure_9(closure_5, obj5), ];
  if (demo) {
    let tmp18Result4;
    let tmp18Result5;
    if ("ready" === state) {
      const obj9 = { variant: "tertiary", size: "sm", icon: closure_8(onClose(13055).RefreshIcon, { size: "xs" }), accessibilityLabel: intl4.string(_modDef4499["jq/Gas"]), onPress: reset };
      const IconButton = tmp9(8273).IconButton;
      intl4 = tmp9(1114).intl;
      tmp18Result = tmp18(IconButton, obj9);
    }
    items3[1] = tmp18Result;
    obj4.children = items3;
    const items4 = [closure_9(closure_5, obj4), ];
    const obj10 = { style: items5, children: items8 };
    items5 = [tmp4.stage, ];
    const obj11 = { height: 0.46 * height };
    items5[1] = obj11;
    if ("ready" === state) {
      const obj12 = { frameId, level: onClose(12308).FrameStackLevel.AboveAppContent, presentation: obj13 };
      obj13 = { layoutMode: FrameLayoutModes.FOCUSED };
      const tmp2Result7 = FrameRenderTargetDefault;
      const items6 = [closure_8(tmp2Result7, obj12), ];
      let tmp18Result3 = null;
      const tmp24 = closure_10;
      if (!demo) {
        tmp18Result3 = null;
        if (!stateFromStores) {
          const _HermesInternal = HermesInternal;
          tmp18Result3 = tmp18(RevealVeil, {}, "" + frameId + ":" + attempt);
        }
      }
      const obj14 = { children: items6 };
      items6[1] = tmp18Result3;
      tmp18Result4 = tmp16(tmp24, obj14);
    } else if ("loading" === state) {
      const obj15 = { style: tmp4.spinner, children: closure_8(onClose(6868).ActivityIndicator, {}) };
      tmp18Result4 = tmp18(tmp17, obj15);
    } else {
      tmp18Result4 = null;
      if ("failed" === state) {
        const obj16 = { spacing: nativeDefault.space.PX_12, align: "center", style: tmp4.notice, children: items7 };
        const Stack = tmp9(5925).Stack;
        const Text3 = tmp9(5926).Text;
        const intl6 = tmp9(1114).intl;
        const string3 = intl6.string;
        const tmp2Result8 = _modDef4499;
        const obj17 = { variant: "body-md/normal", color: "text-default", accessibilityRole: "alert", children: string3(demo ? tmp2Result8.X0c9Bw : tmp2Result8.yP8QfR) };
        items7 = [closure_8(Text3, obj17), ];
        const obj18 = { variant: "secondary", size: "sm", text: intl5.string(onClose(1114).t["5911Lb"]), onPress: retry };
        const Button2 = tmp9(5940).Button;
        intl5 = tmp9(1114).intl;
        items7[1] = closure_8(Button2, obj18);
        tmp18Result4 = tmp16(Stack, obj16);
      }
    }
    items8 = [tmp18Result4, ];
    if ("loading" === tmp6Result.phase) {
      const obj19 = { application: shared.application, demoProgress: tmp6Result, reducedMotion: stateFromStores };
      tmp18Result5 = tmp18(DemoLoadingOverlay, obj19, attempt);
    } else {
      tmp18Result5 = null;
    }
    const obj20 = { children: items4 };
    items8[1] = tmp18Result5;
    items4[1] = closure_9(closure_5, obj10);
    return closure_9(closure_5, obj20);
  }
  tmp18Result = null;
  if (!demo) {
    tmp18Result = null;
    if (null != tmp11) {
      let stringResult = sharedFrameDestinationLabel;
      const Button = tmp9(5940).Button;
      if (sharedFrameDestinationLabel == null) {
        const intl3 = tmp9(1114).intl;
        stringResult = intl3.string(tmp9(1114).t["Cia+A8"]);
      }
      const obj21 = {
        variant: "primary",
        size: "sm",
        text: stringResult,
        onPress() {
              if (onClose != null) {
                tmp();
              }
              closure_1();
            }
      };
      tmp18Result = tmp18(Button, obj21);
    }
  }
};
export function ConjureShareIncludes(shared) {
  let closure_0;
  let intl;
  let items;
  shared = shared.shared;
  let tmp = closure_12();
  _require = tmp;
  let tmp3 = dependencyMap;
  const arr = conjureShareIncludesDefault(shared.project, shared.application.name);
  let tmp4 = null;
  if (0 !== arr.length) {
    let tmp5 = closure_9;
    let obj = { spacing: tmp2(575).space.PX_8, children: items };
    let Stack = require("Stack/Stack").Stack;
    let obj2 = { variant: "body-sm/medium", color: "text-subtle", children: intl.string(tmp2(4499).BqNMms) };
    const Text = require("Text/Text").Text;
    intl = require("intl").intl;
    items = [closure_8(Text, obj2), ];
    let obj3 = {
      style: tmp.rows,
      children: arr.map((label) => {
          let hint;
          let icon;
          let items;
          ({ icon, hint } = label);
          label = label.label;
          const obj = { direction: "horizontal", align: "center", spacing: nativeDefault.space.PX_8, style: closure_0.row, children: items };
          const tmp3 = conjurePublishIncludeIcons.INCLUDE_ICONS[icon];
          const Stack = Stack_Stack.Stack;
          items = [, , ];
          const obj2 = { size: "xs", color: nativeDefault.colors.ICON_MUTED };
          items[0] = metroImportAll(tmp3, obj2);
          const obj3 = { variant: "body-md/medium", color: "text-default", style: closure_0.name, lineClamp: 1, children: label };
          items[1] = metroImportAll(Text_Text.Text, obj3);
          let tmp5Result = null;
          const tmp4 = React4;
          const tmp5 = metroImportAll;
          if (null != hint) {
            const obj4 = { variant: "body-xs/normal", color: "text-subtle", children: hint };
            tmp5Result = tmp5(Text_Text.Text, obj4);
          }
          items[2] = tmp5Result;
          return tmp4(Stack, obj, icon);
        })
    };
    items[1] = closure_8(closure_5, obj3);
    tmp4 = closure_9(Stack, obj);
  }
  return tmp4;
}
