// Module ID: 19652
// Function ID: 19653
// Name: ConjureEditorFooter
// Dependencies: [109, 19, 17, 5399, 21, 1662, 575, 5398, 19653, 5945, 19654, 7993, 18983, 1114, 4499, 14141, 5599, 504, 5952, 5946, 8090, 5953, 5926, 16000, 18987, 19657, 9017, 2]
// Exports: default

// Module 19652 (ConjureEditorFooter)
import nativeDefault from "native" /* 575 */;
import _mod1662 from "module_1662" /* 1662 */;
import ButtonConstants from "ButtonConstants" /* 5945 */;
import timing_timing from "timing/timing" /* 5952 */;
import ConjureEditorIconButton from "ConjureEditorIconButton" /* 19653 */;
import _objectWithoutProperties from "_objectWithoutProperties" /* 109 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import AccessibilityStore from "AccessibilityStore" /* 5399 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
const module_1662 = _mod1662;
let importDefault, set, set2;

let Pressable;
let c9;
let metroImportAll;
let metroRequire;
let obj2;
let obj3;
let obj4;
let rect;
let rect1;
let rect2;
let size;
let size1;
let closure_3 = ["style"];
({ View: metroRequire, Pressable } = react_native);
({ jsx: metroImportAll, jsxs: c9 } = Fragment);
let closure_10 = module_1662.createAnimatedComponent(Pressable);
let items = [nativeDefault.unsafe_rawColors.ILLO_BLUE_40, nativeDefault.unsafe_rawColors.ILLO_PINK_40];
let items1 = [nativeDefault.unsafe_rawColors.ILLO_BLUE_40, nativeDefault.unsafe_rawColors.ILLO_PURPLE_40, nativeDefault.unsafe_rawColors.ILLO_PINK_40];
const start = { x: 0, y: 0.5 };
const end = { x: 1, y: 0.5 };
let createStyles = createStyles_mod;
let obj = { footer: obj2, prompt: obj3, workingTint: rect, promptPress: obj4, promptText: { flex: 1 }, statusLine: { flex: 1, overflow: "hidden" }, avatarWrap: size, avatarHalo: rect1, avatarInner: size1, unreadBadge: rect2 };
obj2 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_12, paddingVertical: nativeDefault.space.PX_4 };
createStyles = createStyles.createStyles;
obj3 = { flex: 1, flexDirection: "row", alignItems: "center", minHeight: ConjureEditorIconButton.CONJURE_EDITOR_BUTTON_SIZES.lg, borderWidth: ButtonConstants.BUTTON_BORDER_WIDTH, borderRadius: nativeDefault.radii.round, overflow: "hidden" };
rect = { position: "absolute", top: -ButtonConstants.BUTTON_BORDER_WIDTH, bottom: -ButtonConstants.BUTTON_BORDER_WIDTH, left: -ButtonConstants.BUTTON_BORDER_WIDTH, right: -ButtonConstants.BUTTON_BORDER_WIDTH, opacity: 0.18 };
obj4 = { flex: 1, alignSelf: "stretch", flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_10, paddingLeft: nativeDefault.space.PX_16, paddingRight: nativeDefault.space.PX_6 - ButtonConstants.BUTTON_BORDER_WIDTH };
size = { width: 28 + nativeDefault.space.PX_4, height: 28 + nativeDefault.space.PX_4, alignItems: "center", justifyContent: "center" };
rect1 = { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, borderRadius: nativeDefault.radii.round, overflow: "hidden" };
size1 = { width: 28, height: 28, borderRadius: nativeDefault.radii.round, overflow: "hidden" };
rect2 = { position: "absolute", top: -1, right: -1, borderRadius: nativeDefault.radii.round, borderWidth: 2, borderColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
let closure_15 = createStyles(obj);
let closure_16 = { code: "(function ConjureEditorFooterTsx1(){let[working,pulse]=this.__closure;return{opacity:working?0.35+pulse.get()*0.65:0,transform:[{scale:working?0.98+pulse.get()*0.08:1}]};})" };
size = size_mod;
let result = size.fileFinishedImporting("modules/conjure/builder/native/ConjureEditorFooter.tsx");

export default function ConjureEditorFooter(guildId) {
  let closure_1;
  let intl4;
  let items4;
  let items5;
  let items6;
  let items7;
  let items8;
  let items9;
  let obj12;
  let obj15;
  let onOpenChat;
  let onOpenMenu;
  let paused;
  let projectId;
  let tmp19;
  let tmp20;
  let tmp21;
  let tmp29Result6;
  let tmp29Result7;
  let useReducedMotion;
  ({ projectId, paused } = guildId);
  guildId = guildId.guildId;
  if (paused === undefined) {
    paused = false;
  }
  let surfaceActions = guildId.surfaceActions;
  if (surfaceActions === undefined) {
    surfaceActions = [];
  }
  importDefault = undefined;
  let stateFromStores;
  let sharedValue;
  ({ onOpenMenu, onOpenChat } = guildId);
  const tmp = closure_15();
  let tmp2 = importDefault;
  let tmp3 = stateFromStores;
  const tmp4 = require("useConjureActivityLine")(projectId);
  importDefault = tmp5;
  let obj = paused(stateFromStores[11]);
  const tmp7 = null != obj.useConjureProjectBadge(projectId) && !tmp5;
  const arr2 = tmp2(tmp3[12])(projectId);
  const intl = tmp6(tmp3[13]).intl;
  const stringResult = intl.string(tmp2(tmp3[14]).vq1Qlq);
  let tmp9 = tmp4;
  if (null == tmp4) {
    let combined = stringResult;
    if (tmp7) {
      const intl2 = tmp6(tmp3[13]).intl;
      const _HermesInternal = HermesInternal;
      combined = "" + stringResult + ", " + intl2.string(tmp2(tmp3[14])["N+3Pzk"]);
    }
    tmp9 = combined;
  }
  let combined1 = tmp9;
  if (arr2.length > 0) {
    const intl3 = tmp6(tmp3[13]).intl;
    const _HermesInternal2 = HermesInternal;
    const stringResult1 = intl3.string(tmp2(tmp3[14]).pQZqMA);
    const tmp6Result = paused(tmp3[15]);
    combined1 = "" + tmp9 + ", " + stringResult1 + ": " + tmp6Result.getListSummaryLabel(arr2.map((item) => {
      const obj = paused(stateFromStores[16]);
      return obj.getName(item);
    }), arr2.length);
  }
  items = [AccessibilityStore];
  const tmp6Result7 = paused(tmp3[17]);
  stateFromStores = tmp6Result7.useStateFromStores(items, () => useReducedMotion.useReducedMotion);
  const tmp6Result8 = paused(tmp3[5]);
  sharedValue = tmp6Result8.useSharedValue(0);
  items1 = [paused, sharedValue, stateFromStores, tmp5];
  const effect = react.useEffect(() => {
    let Easing;
    let Easing2;
    if (closure_1) {
      const tmp2 = paused;
      if (!tmp2) {
        let fn;
        const tmp3 = stateFromStores;
        if (!tmp3) {
          set = sharedValue.set;
          const withRepeat = _mod1662.withRepeat;
          _mod1662;
          const withSequence = _mod1662.withSequence;
          _mod1662;
          let obj = { duration: 900, easing: Easing.inOut(_mod1662.Easing.ease) };
          const withTiming = timing_timing.withTiming;
          timing_timing;
          Easing = _mod1662.Easing;
          const withTimingResult = withTiming(1, obj);
          const obj2 = { duration: 900, easing: Easing2.inOut(_mod1662.Easing.ease) };
          const withTiming2 = timing_timing.withTiming;
          timing_timing;
          Easing2 = _mod1662.Easing;
          const result = set(withRepeat(withSequence(withTimingResult, withTiming2(0.25, obj2)), -1, false));
          fn = () => {
            const obj = paused(stateFromStores[5]);
            return obj.cancelAnimation(sharedValue);
          };
        }
        return fn;
      }
    }
    const obj3 = _mod1662;
    obj3.cancelAnimation(sharedValue);
    let num4 = 0;
    set2 = sharedValue.set;
    if (closure_1) {
      num4 = 0;
      if (stateFromStores) {
        num4 = 0.5;
      }
    }
    set2(num4);
  }, items1);
  const items2 = [closure_16, tmp5, sharedValue];
  let c0;
  let c1;
  [tmp19, tmp20, tmp21] = items2;
  const tmp6Result9 = paused(tmp3[5]);
  class ConjureEditorFooterTsx1 {
    constructor() {
      let num = 0;
      if (c0) {
        num = 0.35 + 0.65 * _undefined.get();
      }
      let num4 = 1;
      const obj = { opacity: num, transform: items };
      if (c0) {
        num4 = 0.98 + 0.08 * _undefined.get();
      }
      items = [{ scale: num4 }];
      return obj;
    }
  }
  const items3 = [tmp20, tmp21];
  ConjureEditorFooterTsx1.__closure = items3;
  ConjureEditorFooterTsx1.__workletHash = 5737557315508;
  ConjureEditorFooterTsx1.__initData = tmp19;
  const animatedStyle = tmp6Result9.useAnimatedStyle(ConjureEditorFooterTsx1);
  const tmp6Result10 = paused(tmp3[5]);
  const sharedValue1 = tmp6Result10.useSharedValue(0);
  const tmp6Result11 = paused(tmp3[19]);
  const buttonPressAnimationProps = tmp6Result11.useButtonPressAnimationProps(sharedValue1);
  const style = buttonPressAnimationProps.style;
  let obj2 = { style: tmp.footer, children: items4 };
  const tmp25 = _objectWithoutProperties(buttonPressAnimationProps, sharedValue);
  const tmp6Result12 = paused(tmp3[19]);
  const buttonPillStyles = tmp6Result12.useButtonPillStyles("secondary", sharedValue1);
  let obj3 = { IconComponent: tmp6(tmp3[20]).MoreHorizontalIcon, onPress: onOpenMenu, accessibilityLabel: intl4.string(tmp6(tmp3[13]).t["UKOtz+"]) };
  const tmp2Result = tmp2(tmp3[8]);
  intl4 = tmp6(tmp3[13]).intl;
  items4 = [
    closure_8(tmp2Result, obj3),
    surfaceActions.map((IconComponent) => {
      const obj = { IconComponent: IconComponent.IconComponent, onPress: IconComponent.onPress, accessibilityLabel: IconComponent.accessibilityLabel, active: IconComponent.active, disabled: IconComponent.disabled };
      return closure_1_8(closure_1(stateFromStores[8]), obj, IconComponent.key);
    }),

  ];
  const obj4 = { style: items5, children: items6 };
  items5 = [tmp.prompt, buttonPillStyles, style];
  let tmp29Result = null;
  const View = tmp2(tmp3[5]).View;
  if (null != tmp4) {
    const obj5 = { colors: items, start, end, style: tmp.workingTint };
    tmp29Result = tmp29(tmp2(tmp3[21]), obj5);
  }
  items6 = [tmp29Result, ];
  const obj6 = { style: tmp.promptPress, onPress: onOpenChat, accessibilityRole: "button", accessibilityLabel: combined1, children: items7 };
  const merged = Object.assign(tmp25);
  const tmp35 = closure_10;
  if (null != tmp4) {
    const obj7 = { style: tmp.statusLine, children: tmp29Result6 };
    if (paused) {
      const obj8 = { variant: "body-md/normal", color: "text-strong", lineClamp: 1, children: tmp4 };
      tmp29Result6 = tmp29(tmp6(tmp3[22]).Text, obj8);
    } else {
      const obj9 = { text: tmp4, variant: "body-md/normal", color: "text-strong" };
      tmp29Result6 = tmp29(tmp6(tmp3[23]).AIShimmer, obj9);
    }
    tmp29Result7 = tmp29(tmp28, obj7);
  } else {
    const obj10 = { variant: "body-md/normal", color: "text-muted", lineClamp: 1, style: tmp.promptText, children: stringResult };
    tmp29Result7 = tmp29(tmp6(tmp3[22]).Text, obj10);
  }
  items7 = [tmp29Result7, , ];
  let tmp29Result8 = null;
  if (arr2.length > 0) {
    const obj11 = { importantForAccessibility: "no-hide-descendants", accessibilityElementsHidden: true, children: closure_8(tmp2(tmp3[24]), obj12) };
    obj12 = { projectId, guildId, maxAvatars: 2, animate: !paused };
    tmp29Result8 = tmp29(tmp28, obj11);
  }
  items7[1] = tmp29Result8;
  let tmp29Result9 = null;
  const obj13 = { style: tmp.avatarWrap, importantForAccessibility: "no-hide-descendants", accessibilityElementsHidden: true, children: items9 };
  if (null != tmp4) {
    const obj14 = { style: items8, children: closure_8(tmp2(tmp3[21]), obj15) };
    items8 = [tmp.avatarHalo, animatedStyle];
    const View2 = tmp2(tmp3[5]).View;
    obj15 = { colors: items1, start, end, style: tmp.avatarHalo };
    tmp29Result9 = tmp29(View2, obj14);
  }
  items9 = [tmp29Result9, , ];
  const obj16 = { style: tmp.avatarInner, children: closure_8(paused(tmp3[25]).ConjureAvatar, { size: 28 }) };
  items9[1] = closure_8(closure_6, obj16);
  let tmp29Result10 = null;
  if (tmp7) {
    const obj17 = { style: tmp.unreadBadge, children: closure_8(paused(tmp3[26]).IndicatorDot, { variant: "primary", size: "sm" }) };
    tmp29Result10 = tmp29(tmp28, obj17);
  }
  items9[2] = tmp29Result10;
  items7[2] = closure_9(closure_6, obj13);
  items6[1] = closure_9(tmp35, obj6);
  items4[2] = closure_9(View, obj4);
  return closure_9(closure_6, obj2);
};
