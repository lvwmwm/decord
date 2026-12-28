// Module ID: 19597
// Function ID: 19598
// Name: ConjureNativeControlOverlay
// Dependencies: [19, 17, 5399, 2127, 21, 5398, 575, 19598, 8025, 504, 1662, 5936, 5942, 5951, 1114, 4499, 15944, 18475, 5925, 5939, 2]
// Exports: default

// Module 19597 (ConjureNativeControlOverlay)
import nativeDefault from "native" /* 575 */;
import _mod1662 from "module_1662" /* 1662 */;
import spring_spring from "spring/spring" /* 5936 */;
import springPresets from "springPresets" /* 5942 */;
import timing_timing from "timing/timing" /* 5951 */;
import useConjureControlBar from "useConjureControlBar" /* 19598 */;
import react_mod from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import AccessibilityStore from "AccessibilityStore" /* 5399 */;
import AppStateStore from "AppStateStore" /* 2127 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let set, set2;

let StyleSheet;
let c9;
let closure_4;
let metroImportAll;
let metroImportDefault;
let obj2;
let obj3;
let obj4;
let obj5;
let rect;
let react = react_mod;
({ StyleSheet, View: closure_4 } = react_native);
({ jsx: metroImportDefault, jsxs: metroImportAll, Fragment: c9 } = Fragment);
let createStyles = createStyles_mod;
let obj = { root: { flex: 1 }, content: { flex: 1 }, block: obj2, border: obj3, glow: obj4, barArea: { overflow: "hidden" }, bar: rect, title: { flexGrow: 1, flexShrink: 1 }, actions: obj5 };
obj2 = {};
createStyles = createStyles.createStyles;
const merged = Object.assign(StyleSheet.absoluteFillObject);
obj3 = { borderWidth: 2, borderColor: nativeDefault.colors.BACKGROUND_BRAND };
const merged1 = Object.assign(StyleSheet.absoluteFillObject);
obj4 = { borderWidth: nativeDefault.space.PX_8, borderColor: nativeDefault.colors.BACKGROUND_BRAND };
const merged2 = Object.assign(StyleSheet.absoluteFillObject);
rect = { position: "absolute", top: 0, left: 0, right: 0, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, paddingVertical: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_12, backgroundColor: nativeDefault.colors.BACKGROUND_BRAND };
obj5 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
let closure_10 = createStyles(obj);
let closure_11 = { code: "(function ConjureNativeControlOverlayTsx1(){let[shown,barHeight]=this.__closure;return{height:Math.max(0,shown.get())*barHeight.get()};})" };
let closure_12 = { code: "(function ConjureNativeControlOverlayTsx2(){let[shown,barHeight]=this.__closure;return{transform:[{translateY:(shown.get()-1)*barHeight.get()}]};})" };
let closure_13 = { code: "(function ConjureNativeControlOverlayTsx3(){let[pulse]=this.__closure;return{opacity:pulse.get()};})" };
let result = size.fileFinishedImporting("modules/conjure/preview/native/ConjureNativeControlOverlay.tsx");

export default function ConjureNativeControlOverlay(arg0) {
  let Button;
  let View2;
  let active;
  let children;
  let closure_3;
  let combined;
  let intl3;
  let items10;
  let items11;
  let items12;
  let items13;
  let items14;
  let items15;
  let items16;
  let obj12;
  let obj8;
  let projectId;
  let prop1;
  let stop;
  let stopping;
  let tmp15;
  let tmp16;
  let tmp17;
  let tmp19;
  let tmp20;
  let tmp21;
  let tmp23;
  let tmp24;
  let tmp29;
  let visible;
  ({ projectId, visible } = arg0);
  let conjureControlPhase;
  let stateFromStores1;
  react = undefined;
  let sharedValue;
  let sharedValue1;
  let sharedValue2;
  ({ active, children } = arg0);
  let tmp = closure_10();
  let tmp2 = conjureControlPhase;
  let tmp3 = stateFromStores1;
  let obj = conjureControlPhase(stateFromStores1[7]);
  conjureControlPhase = obj.useConjureControlPhase(active);
  let obj2 = conjureControlPhase(stateFromStores1[7]);
  const conjureControlStop = obj2.useConjureControlStop(projectId);
  ({ stop, stopping } = conjureControlStop);
  const obj3 = conjureControlPhase(stateFromStores1[8]);
  const conjureControlTuning = obj3.useConjureControlTuning(projectId);
  let items = [sharedValue1];
  const obj4 = conjureControlPhase(stateFromStores1[9]);
  const stateFromStores = obj4.useStateFromStores(items, () => sharedValue1.useReducedMotion);
  const items1 = [sharedValue2];
  const obj5 = conjureControlPhase(stateFromStores1[9]);
  stateFromStores1 = obj5.useStateFromStores(items1, () => "active" === sharedValue2.getState(), []);
  let tmp9 = visible;
  if (tmp9) {
    tmp9 = "controlling" === conjureControlPhase;
  }
  react = tmp9;
  const tmp2Result = tmp2(tmp3[10]);
  sharedValue = tmp2Result.useSharedValue(0);
  const tmp2Result6 = tmp2(tmp3[10]);
  sharedValue1 = tmp2Result6.useSharedValue(0);
  const items2 = [sharedValue1, conjureControlPhase, stateFromStores];
  const effect = react.useEffect(() => {
    let Easing;
    if ("controlling" === conjureControlPhase) {
      let num5 = 1;
      set2 = sharedValue1.set;
      if (!stateFromStores) {
        const obj2 = spring_spring;
        num5 = obj2.withSpring(1, springPresets.SUBTLE_SPRING);
      }
      set2(num5);
    } else if ("handoff" === tmp) {
      set = sharedValue1.set;
      const withDelay = _mod1662.withDelay;
      let num2 = 280;
      _mod1662;
      const diff = useConjureControlBar.CONJURE_CONTROL_HANDOFF_MS - 280;
      const withTiming = timing_timing.withTiming;
      timing_timing;
      if (stateFromStores) {
        num2 = 0;
      }
      const obj = { duration: num2, easing: Easing.in(_mod1662.Easing.ease) };
      Easing = _mod1662.Easing;
      const result = set(withDelay(diff, withTiming(0, obj)));
    } else {
      const result1 = sharedValue1.set(0);
    }
  }, items2);
  const tmp2Result7 = tmp2(tmp3[10]);
  sharedValue2 = tmp2Result7.useSharedValue(0.5);
  const items3 = [stateFromStores1, tmp9, sharedValue2, stateFromStores];
  const effect1 = react.useEffect(() => {
    let Easing;
    const tmp = closure_3;
    if (tmp) {
      const tmp2 = stateFromStores1;
      if (tmp2) {
        let fn;
        const tmp3 = stateFromStores;
        if (!tmp3) {
          const result = sharedValue2.set(0.2);
          set = sharedValue2.set;
          const withRepeat = _mod1662.withRepeat;
          _mod1662;
          let obj = { duration: 1200, easing: Easing.inOut(_mod1662.Easing.ease) };
          const withTiming = timing_timing.withTiming;
          timing_timing;
          Easing = _mod1662.Easing;
          const result1 = set(withRepeat(withTiming(0.7, obj), -1, true));
          fn = () => {
            const obj = conjureControlPhase(stateFromStores1[10]);
            return obj.cancelAnimation(sharedValue2);
          };
        }
        return fn;
      }
    }
    const obj2 = _mod1662;
    obj2.cancelAnimation(sharedValue2);
    const result2 = sharedValue2.set(0.5);
  }, items3);
  const items4 = [closure_11, sharedValue1, sharedValue];
  let c0;
  let c1;
  [tmp15, tmp16, tmp17] = items4;
  const tmp2Result8 = tmp2(tmp3[10]);
  class ConjureNativeControlOverlayTsx1 {
    constructor() {
      let bound;
      const obj = { height: bound * _undefined2.get() };
      bound = Math.max(0, _undefined.get());
      return obj;
    }
  }
  const items5 = [tmp16, tmp17];
  ConjureNativeControlOverlayTsx1.__closure = items5;
  ConjureNativeControlOverlayTsx1.__workletHash = 2210719149660;
  ConjureNativeControlOverlayTsx1.__initData = tmp15;
  const animatedStyle = tmp2Result8.useAnimatedStyle(ConjureNativeControlOverlayTsx1);
  const items6 = [closure_12, sharedValue1, sharedValue];
  c0 = undefined;
  c1 = undefined;
  [tmp19, tmp20, tmp21] = items6;
  const tmp2Result9 = tmp2(tmp3[10]);
  class ConjureNativeControlOverlayTsx2 {
    constructor() {
      let diff;
      let items;
      const obj = { transform: items };
      const obj2 = { translateY: diff * _undefined2.get() };
      diff = _undefined.get() - 1;
      items = [obj2];
      return obj;
    }
  }
  const items7 = [tmp20, tmp21];
  ConjureNativeControlOverlayTsx2.__closure = items7;
  ConjureNativeControlOverlayTsx2.__workletHash = 12257928691075;
  ConjureNativeControlOverlayTsx2.__initData = tmp19;
  const animatedStyle1 = tmp2Result9.useAnimatedStyle(ConjureNativeControlOverlayTsx2);
  const items8 = [closure_13, sharedValue2];
  c0 = undefined;
  [tmp23, tmp24] = items8;
  const tmp2Result10 = tmp2(tmp3[10]);
  class ConjureNativeControlOverlayTsx3 {
    constructor() {
      const obj = { opacity: _undefined.get() };
      return obj;
    }
  }
  const items9 = [tmp24];
  ConjureNativeControlOverlayTsx3.__closure = items9;
  ConjureNativeControlOverlayTsx3.__workletHash = 14753805314992;
  ConjureNativeControlOverlayTsx3.__initData = tmp23;
  const animatedStyle2 = tmp2Result10.useAnimatedStyle(ConjureNativeControlOverlayTsx3);
  const intl = tmp2(tmp3[14]).intl;
  const string = intl.string;
  const tmp27 = stateFromStores(tmp3[15]);
  if (tmp9) {
    let prop;
    let tmp31;
    if (conjureControlTuning) {
      prop = tmp27["VJW/5P"];
      tmp31 = tmp26;
    } else {
      prop = tmp27["+hD2Iz"];
      tmp31 = tmp26;
    }
    tmp29 = tmp31;
    prop1 = prop;
  } else {
    prop1 = tmp27["h+i1r9"];
    tmp29 = tmp26;
  }
  const stringResult = string(prop1);
  let tmp45Result4 = null;
  const obj6 = { style: tmp.root, children: items13 };
  if (visible) {
    tmp45Result4 = null;
    if ("idle" !== conjureControlPhase) {
      let tmp45Result;
      const obj7 = { style: items10, children: closure_8(View2, obj8) };
      items10 = [tmp.barArea, animatedStyle];
      const View = tmp29(tmp3[10]).View;
      obj8 = {
        style: items11,
        onLayout(nativeEvent) {
              return sharedValue.set(nativeEvent.nativeEvent.layout.height);
            },
        accessibilityLiveRegion: "polite",
        children: items12
      };
      items11 = [tmp.bar, animatedStyle1];
      View2 = tmp29(tmp3[10]).View;
      if (tmp9) {
        tmp45Result = tmp45(tmp2(tmp3[16]).AILoader, { size: 12, color: "text-overlay-light" });
      } else {
        const obj9 = { size: "sm", color: tmp29(tmp3[6]).colors.TEXT_OVERLAY_LIGHT };
        const SparklesIcon = tmp2(tmp3[17]).SparklesIcon;
        tmp45Result = tmp45(SparklesIcon, obj9);
      }
      items12 = [tmp45Result, , ];
      const obj10 = { variant: "body-sm/semibold", color: "text-overlay-light", lineClamp: 1, style: tmp.title, accessibilityLabel: combined, children: stringResult };
      combined = stringResult;
      const Text = tmp2(tmp3[18]).Text;
      if (tmp9) {
        const intl2 = tmp2(tmp3[14]).intl;
        const _HermesInternal = HermesInternal;
        combined = "" + stringResult + ". " + intl2.string(tmp29(tmp3[15]).fg1sor);
      }
      items12[1] = closure_7(Text, obj10);
      let tmp45Result3 = null;
      if (tmp9) {
        tmp45Result3 = null;
        if (null != stop) {
          const obj11 = { style: tmp.actions, children: closure_7(Button, obj12) };
          obj12 = { variant: "primary-overlay", size: "sm", text: intl3.string(tmp29(tmp3[15]).oU59sU), loading: stopping, onPress: stop };
          Button = tmp2(tmp3[19]).Button;
          intl3 = tmp2(tmp3[14]).intl;
          tmp45Result3 = tmp45(tmp34, obj11);
        }
      }
      items12[2] = tmp45Result3;
      tmp45Result4 = tmp45(View, obj7);
    }
  }
  items13 = [tmp45Result4, , ];
  const obj13 = { style: tmp.content, children: items14 };
  items14 = [children, ];
  let tmp40 = null;
  if (tmp9) {
    const obj14 = { style: tmp.block, pointerEvents: "box-only" };
    tmp40 = closure_7(tmp34, obj14);
  }
  items14[1] = tmp40;
  items13[1] = closure_8(sharedValue, obj13);
  let tmp33Result = null;
  if (tmp9) {
    const obj16 = { style: items15, pointerEvents: "none" };
    items15 = [tmp.glow, animatedStyle2];
    const obj15 = { children: items16 };
    items16 = [closure_7(tmp29(tmp3[10]).View, obj16), ];
    const obj17 = { style: tmp.border, pointerEvents: "none" };
    items16[1] = closure_7(sharedValue, obj17);
    tmp33Result = tmp33(closure_9, obj15);
  }
  items13[2] = tmp33Result;
  return closure_8(sharedValue, obj6);
};
