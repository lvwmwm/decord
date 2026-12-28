// Module ID: 19618
// Function ID: 19619
// Name: ConjureEditorFooter
// Dependencies: [109, 19, 17, 5399, 8040, 21, 1662, 575, 5398, 19619, 5944, 19620, 7992, 19528, 1114, 4499, 14073, 5598, 504, 5951, 5945, 8090, 5952, 5925, 15948, 19527, 19623, 9017, 15141, 2]
// Exports: default

// Module 19618 (ConjureEditorFooter)
import nativeDefault from "native" /* 575 */;
import _mod1662 from "module_1662" /* 1662 */;
import ButtonConstants from "ButtonConstants" /* 5944 */;
import timing_timing from "timing/timing" /* 5951 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 8040 */;
import ConjureEditorIconButton from "ConjureEditorIconButton" /* 19619 */;
import _objectWithoutProperties from "_objectWithoutProperties" /* 109 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import AccessibilityStore from "AccessibilityStore" /* 5399 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

const module_1662 = _mod1662;
let dependencyMap, set, set2;

let Pressable;
let c10;
let c9;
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
const interruptTurn = ConjureConnectionStore.interruptTurn;
({ jsx: c9, jsxs: c10 } = Fragment);
let closure_11 = module_1662.createAnimatedComponent(Pressable);
let items = [nativeDefault.unsafe_rawColors.ILLO_BLUE_40, nativeDefault.unsafe_rawColors.ILLO_PINK_40];
let items1 = [nativeDefault.unsafe_rawColors.ILLO_BLUE_40, nativeDefault.unsafe_rawColors.ILLO_PURPLE_40, nativeDefault.unsafe_rawColors.ILLO_PINK_40];
const start = { x: 0, y: 0.5 };
const end = { x: 1, y: 0.5 };
let createStyles = createStyles_mod;
let obj = { footer: obj2, prompt: obj3, workingTint: rect, promptPress: obj4, promptText: { flex: 1 }, statusLine: { flex: 1, overflow: "hidden" }, avatarWrap: size, avatarHalo: rect1, avatarInner: size1, unreadBadge: rect2 };
obj2 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_12, paddingVertical: nativeDefault.space.PX_4 };
createStyles = createStyles.createStyles;
obj3 = { flex: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_6, minHeight: ConjureEditorIconButton.CONJURE_EDITOR_BUTTON_SIZES.lg.size, paddingRight: nativeDefault.space.PX_6, borderWidth: ButtonConstants.BUTTON_BORDER_WIDTH, borderRadius: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_BORDER_RADIUS, overflow: "hidden" };
rect = { position: "absolute", top: -ButtonConstants.BUTTON_BORDER_WIDTH, bottom: -ButtonConstants.BUTTON_BORDER_WIDTH, left: -ButtonConstants.BUTTON_BORDER_WIDTH, right: -ButtonConstants.BUTTON_BORDER_WIDTH, opacity: 0.18 };
obj4 = { flex: 1, alignSelf: "stretch", flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_10, paddingLeft: nativeDefault.space.PX_16 };
size = { width: 28 + nativeDefault.space.PX_4, height: 28 + nativeDefault.space.PX_4, alignItems: "center", justifyContent: "center" };
rect1 = { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, borderRadius: nativeDefault.radii.round, overflow: "hidden" };
size1 = { width: 28, height: 28, borderRadius: nativeDefault.radii.round, overflow: "hidden" };
rect2 = { position: "absolute", top: -1, right: -1, borderRadius: nativeDefault.radii.round, borderWidth: 2, borderColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
let closure_16 = createStyles(obj);
let closure_17 = { code: "(function ConjureEditorFooterTsx1(){let[working,pulse]=this.__closure;return{opacity:working?0.35+pulse.get()*0.65:0,transform:[{scale:working?0.98+pulse.get()*0.08:1}]};})" };
size = size_mod;
let result = size.fileFinishedImporting("modules/conjure/builder/native/ConjureEditorFooter.tsx");

export default function ConjureEditorFooter(projectId) {
  let closure_2;
  let intl4;
  let intl5;
  let items10;
  let items5;
  let items6;
  let items7;
  let items8;
  let items9;
  let obj13;
  let obj16;
  let onOpenChat;
  let onOpenMenu;
  let tmp20;
  let tmp21;
  let tmp22;
  let tmp30Result7;
  let tmp30Result8;
  let useReducedMotion;
  projectId = projectId.projectId;
  let flag = projectId.paused;
  const guildId = projectId.guildId;
  if (flag === undefined) {
    flag = false;
  }
  dependencyMap = undefined;
  let stateFromStores;
  let sharedValue;
  ({ onOpenMenu, onOpenChat } = projectId);
  const tmp = closure_16();
  let tmp2 = flag;
  let tmp3 = dependencyMap;
  const tmp4 = flag(19620)(projectId);
  dependencyMap = tmp5;
  let obj = projectId(7992);
  const tmp7 = null != obj.useConjureProjectBadge(projectId) && !tmp5;
  const arr = tmp2(19528)(projectId);
  let obj2 = react;
  items = [projectId];
  const callback = react.useCallback(() => interruptTurn(projectId), items);
  const intl = tmp6(1114).intl;
  const stringResult = intl.string(tmp2(4499).vq1Qlq);
  let tmp10 = tmp4;
  if (null == tmp4) {
    let combined = stringResult;
    if (tmp7) {
      const intl2 = tmp6(1114).intl;
      const _HermesInternal = HermesInternal;
      combined = "" + stringResult + ", " + intl2.string(tmp2(4499)["N+3Pzk"]);
    }
    tmp10 = combined;
  }
  let combined1 = tmp10;
  if (arr.length > 0) {
    const intl3 = tmp6(1114).intl;
    const _HermesInternal2 = HermesInternal;
    const stringResult1 = intl3.string(tmp2(4499).pQZqMA);
    const tmp6Result = projectId(14073);
    combined1 = "" + tmp10 + ", " + stringResult1 + ": " + tmp6Result.getListSummaryLabel(arr.map((item) => {
      const obj = projectId(closure_2[17]);
      return obj.getName(item);
    }), arr.length);
  }
  items1 = [AccessibilityStore];
  const tmp6Result7 = projectId(504);
  stateFromStores = tmp6Result7.useStateFromStores(items1, () => useReducedMotion.useReducedMotion);
  const tmp6Result8 = projectId(1662);
  sharedValue = tmp6Result8.useSharedValue(0);
  const items2 = [flag, sharedValue, stateFromStores, tmp5];
  const effect = obj2.useEffect(() => {
    let Easing;
    let Easing2;
    if (closure_2) {
      const tmp2 = flag;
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
            const obj = projectId(closure_2[6]);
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
    if (closure_2) {
      num4 = 0;
      if (stateFromStores) {
        num4 = 0.5;
      }
    }
    set2(num4);
  }, items2);
  const items3 = [closure_17, tmp5, sharedValue];
  let c0;
  let c1;
  [tmp20, tmp21, tmp22] = items3;
  const tmp6Result9 = projectId(1662);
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
  const items4 = [tmp21, tmp22];
  ConjureEditorFooterTsx1.__closure = items4;
  ConjureEditorFooterTsx1.__workletHash = 5737557315508;
  ConjureEditorFooterTsx1.__initData = tmp20;
  const animatedStyle = tmp6Result9.useAnimatedStyle(ConjureEditorFooterTsx1);
  const tmp6Result10 = projectId(1662);
  const sharedValue1 = tmp6Result10.useSharedValue(0);
  const tmp6Result11 = projectId(5945);
  const buttonPressAnimationProps = tmp6Result11.useButtonPressAnimationProps(sharedValue1);
  const style = buttonPressAnimationProps.style;
  let obj3 = { style: tmp.footer, children: items5 };
  const tmp26 = sharedValue(buttonPressAnimationProps, stateFromStores);
  const tmp6Result12 = projectId(5945);
  const buttonPillStyles = tmp6Result12.useButtonPillStyles("secondary", sharedValue1);
  const obj4 = { IconComponent: projectId(8090).MoreHorizontalIcon, size: "lg", onPress: onOpenMenu, accessibilityLabel: intl4.string(projectId(1114).t["UKOtz+"]) };
  const tmp2Result = tmp2(19619);
  intl4 = tmp6(1114).intl;
  items5 = [closure_9(tmp2Result, obj4), ];
  const obj5 = { style: items6, children: items7 };
  items6 = [tmp.prompt, buttonPillStyles, style];
  let tmp30Result = null;
  const View = tmp2(1662).View;
  if (null != tmp4) {
    const obj6 = { colors: items, start, end, style: tmp.workingTint };
    tmp30Result = tmp30(tmp2(5952), obj6);
  }
  items7 = [tmp30Result, , ];
  const obj7 = { style: tmp.promptPress, onPress: onOpenChat, accessibilityRole: "button", accessibilityLabel: combined1, children: items8 };
  const merged = Object.assign(tmp26);
  const tmp36 = closure_11;
  if (null != tmp4) {
    const obj8 = { style: tmp.statusLine, children: tmp30Result7 };
    if (flag) {
      const obj9 = { variant: "body-md/normal", color: "text-strong", lineClamp: 1, children: tmp4 };
      tmp30Result7 = tmp30(tmp6(5925).Text, obj9);
    } else {
      const obj10 = { text: tmp4, variant: "body-md/normal", color: "text-strong" };
      tmp30Result7 = tmp30(tmp6(15948).AIShimmer, obj10);
    }
    tmp30Result8 = tmp30(tmp29, obj8);
  } else {
    const obj11 = { variant: "body-md/normal", color: "text-muted", lineClamp: 1, style: tmp.promptText, children: stringResult };
    tmp30Result8 = tmp30(tmp6(5925).Text, obj11);
  }
  items8 = [tmp30Result8, , ];
  let tmp30Result9 = null;
  if (arr.length > 0) {
    const obj12 = { importantForAccessibility: "no-hide-descendants", accessibilityElementsHidden: true, children: closure_9(tmp2(19527), obj13) };
    obj13 = { projectId, guildId, maxAvatars: 2, animate: !flag };
    tmp30Result9 = tmp30(tmp29, obj12);
  }
  items8[1] = tmp30Result9;
  let tmp30Result10 = null;
  const obj14 = { style: tmp.avatarWrap, importantForAccessibility: "no-hide-descendants", accessibilityElementsHidden: true, children: items10 };
  if (null != tmp4) {
    const obj15 = { style: items9, children: closure_9(tmp2(5952), obj16) };
    items9 = [tmp.avatarHalo, animatedStyle];
    const View2 = tmp2(1662).View;
    obj16 = { colors: items1, start, end, style: tmp.avatarHalo };
    tmp30Result10 = tmp30(View2, obj15);
  }
  items10 = [tmp30Result10, , ];
  const obj17 = { style: tmp.avatarInner, children: closure_9(projectId(19623).ConjureAvatar, { size: 28 }) };
  items10[1] = closure_9(closure_6, obj17);
  let tmp30Result11 = null;
  if (tmp7) {
    const obj18 = { style: tmp.unreadBadge, children: closure_9(projectId(9017).IndicatorDot, { variant: "primary", size: "sm" }) };
    tmp30Result11 = tmp30(tmp29, obj18);
  }
  items10[2] = tmp30Result11;
  items8[2] = closure_10(closure_6, obj14);
  items7[1] = closure_10(tmp36, obj7);
  let tmp30Result12 = null;
  if (null != tmp4) {
    const obj19 = { IconComponent: projectId(15141).StopIcon, size: "sm", muted: true, onPress: callback, accessibilityLabel: intl5.string(tmp2(4499).wiguT0) };
    const tmp2Result2 = tmp2(19619);
    intl5 = tmp6(1114).intl;
    tmp30Result12 = tmp30(tmp2Result2, obj19);
  }
  items7[2] = tmp30Result12;
  items5[1] = closure_10(View, obj5);
  return closure_10(closure_6, obj3);
};
