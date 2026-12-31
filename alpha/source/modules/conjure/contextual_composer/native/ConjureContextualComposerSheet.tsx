// Module ID: 11358
// Function ID: 11359
// Name: ConjureContextualComposerSheet
// Dependencies: [32, 19, 17, 21, 5398, 575, 8216, 1637, 1383, 11359, 1662, 11362, 11366, 11045, 1114, 4499, 5407, 7877, 7162, 11170, 5926, 11369, 5910, 11389, 2]
// Exports: default

// Module 11358 (ConjureContextualComposerSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl7 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import AccessibilityAnnouncer2 from "AccessibilityAnnouncer" /* 5407 */;
import ExpressiveGradient2 from "ExpressiveGradient" /* 8216 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let importDefault;

let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let obj8;
let rect;
function SheetGradientBackground(arg0) {
  let ExpressiveGradient;
  let obj2;
  const obj = { children: metroRequire(ExpressiveGradient, obj2) };
  const merged = Object.assign(arg0);
  obj2 = { offsetBottom: 0.25, color: "blue", backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER };
  ExpressiveGradient = ExpressiveGradient2.ExpressiveGradient;
  return metroRequire(View, obj);
}
let View = react_native.View;
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
let createStyles = createStyles_mod;
let obj = { sheetBackground: obj2, body: { flex: 1, minHeight: 0 }, inner: { flex: 1, minHeight: 0 }, scroll: obj3, scrollContent: obj4, header: obj5, brand: obj6, backdrop: rect, backdropDismiss: { top: 0 }, composerWrap: obj7, targetError: obj8 };
obj2 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER };
createStyles = createStyles.createStyles;
obj3 = { flex: 1, minHeight: 0, marginHorizontal: -nativeDefault.space.PX_16 };
obj4 = { gap: nativeDefault.space.PX_20, paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_8, paddingBottom: nativeDefault.space.PX_24 };
obj5 = { gap: nativeDefault.space.PX_8 };
obj6 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_6 };
rect = { position: "absolute", top: 0, bottom: 0, left: -nativeDefault.space.PX_16, right: -nativeDefault.space.PX_16 };
obj7 = { marginHorizontal: -nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_8, gap: nativeDefault.space.PX_6 };
obj8 = { paddingHorizontal: nativeDefault.space.PX_16 };
let closure_8 = createStyles(obj);
let closure_10 = { code: "(function ConjureContextualComposerSheetTsx1(){let[keyboardHeight,bottomInset]=this.__closure;return{paddingBottom:Math.max(keyboardHeight.get(),bottomInset)};})" };
const result = size.fileFinishedImporting("modules/conjure/contextual_composer/native/ConjureContextualComposerSheet.tsx");

export default function ConjureContextualComposerSheet(target) {
  let Backdrop;
  let _undefined;
  let c1;
  let canChangeTarget;
  let guilds;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let items3;
  let items4;
  let items5;
  let items6;
  let items7;
  let items8;
  let obj11;
  let obj15;
  let obj18;
  let obj3;
  let obj4;
  let target2;
  let tmp10;
  let tmp15;
  let tmp18;
  let tmp19;
  let tmp30;
  let tmp8;
  let tmp9;
  target = target.target;
  let setTarget;
  importDefault = undefined;
  let ref;
  const tmp = closure_8();
  const bottom = require("useSafeAreaInsets")().bottom;
  let obj = setTarget(ref[8]);
  let bound = bottom;
  if (obj.isIOS()) {
    const _Math = Math;
    bound = Math.max(0, bottom - tmp2(tmp3[5]).space.PX_12);
  }
  const items = [closure_10, require("useAnimatedKeyboardHeight")(), bound];
  let c0;
  const tmp7 = require("useAnimatedKeyboardHeight")();
  importDefault = undefined;
  [tmp8, tmp9, tmp10] = items;
  const tmp4Result = setTarget(ref[10]);
  class ConjureContextualComposerSheetTsx1 {
    constructor() {
      const obj = { paddingBottom: Math.max(_undefined.get(), c1) };
      return obj;
    }
  }
  const items1 = [tmp9, tmp10];
  ConjureContextualComposerSheetTsx1.__closure = items1;
  ConjureContextualComposerSheetTsx1.__workletHash = 16357678138352;
  ConjureContextualComposerSheetTsx1.__initData = tmp8;
  const animatedStyle = tmp4Result.useAnimatedStyle(ConjureContextualComposerSheetTsx1);
  const tmp4Result2 = setTarget(ref[11]);
  const conjureContextualComposerConfig = tmp4Result2.getConjureContextualComposerConfig(target.surface);
  const tmp13 = require("useConjureContextualComposerTarget")(target, "ConjureContextualComposerSheet");
  setTarget = tmp13.setTarget;
  ({ target: target2, guilds, canChangeTarget } = tmp13);
  [tmp15, c1] = react.useState(null);
  _slicedToArray(react.useState(null), 2);
  ref = react.useRef(null);
  [tmp18, tmp19] = react.useState(false);
  _slicedToArray(react.useState(false), 2);
  const callback = react.useCallback(() => {
    const current = ref.current;
    let blurResult;
    if (current != null) {
      blurResult = current.blur();
    }
    return blurResult;
  }, []);
  const items2 = [setTarget];
  const callback1 = react.useCallback((arg0) => {
    _undefined(ref[13])(arg0, { entryPoint: "create" });
  }, []);
  const callback2 = react.useCallback((ref) => {
    setTarget(ref);
    _undefined(null);
  }, items2);
  const callback3 = react.useCallback(() => {
    const intl = intl7.intl;
    const stringResult = intl.string(_modDef4499["5WxaFS"]);
    _undefined(stringResult);
    const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
    AccessibilityAnnouncer.announce(stringResult, "assertive");
  }, []);
  const obj2 = { scrollable: true, startExpanded: true, keyboardShouldPersistTaps: "handled", backgroundStyles: tmp.sheetBackground, backgroundComponent: SheetGradientBackground, children: closure_6(View, obj3) };
  const ActionSheet = tmp4(tmp3[17]).ActionSheet;
  obj3 = { style: items3, children: closure_7(View, obj4) };
  items3 = [tmp.body, animatedStyle];
  obj4 = { style: tmp.inner, children: items7 };
  View = tmp2(tmp3[10]).View;
  const obj5 = { style: tmp.scroll, contentContainerStyle: tmp.scrollContent, keyboardShouldPersistTaps: "handled", keyboardDismissMode: "on-drag", onScrollBeginDrag: callback, children: items6 };
  const obj6 = { style: tmp.header, children: items5 };
  const obj7 = { style: tmp.brand, children: items4 };
  const BottomSheetScrollView = tmp4(tmp3[18]).BottomSheetScrollView;
  const obj8 = { size: "xs", color: require("native").colors.ICON_BRAND, accessible: false };
  const MagicWandIcon = tmp4(tmp3[19]).MagicWandIcon;
  items4 = [closure_6(MagicWandIcon, obj8), ];
  const obj9 = { variant: "body-sm/semibold", color: "text-strong", children: intl.string(require("module_4499").uk6jhJ) };
  const Text = tmp4(tmp3[20]).Text;
  intl = tmp4(tmp3[14]).intl;
  items4[1] = closure_6(Text, obj9);
  items5 = [closure_7(View, obj7), , ];
  const obj10 = { variant: "nitro-sm", color: "text-subtle", accessibilityRole: "header", children: intl2.format(conjureContextualComposerConfig.title, obj11) };
  const Text2 = tmp4(tmp3[20]).Text;
  intl2 = tmp4(tmp3[14]).intl;
  obj11 = {
    surfaceHook(children, arg1) {
      const obj = { variant: "nitro-sm", color: "text-strong", children };
      return closure_1_6(setTarget(ref[20]).Text, obj, arg1);
    }
  };
  items5[1] = closure_6(Text2, obj10);
  const obj12 = { variant: "body-sm/normal", color: "text-default", children: intl3.string(conjureContextualComposerConfig.body) };
  const Text3 = tmp4(tmp3[20]).Text;
  intl3 = tmp4(tmp3[14]).intl;
  items5[2] = closure_6(Text3, obj12);
  items6 = [closure_7(View, obj6), ];
  const obj13 = { surface: target.surface };
  items6[1] = closure_6(require("ConjureContextualComposerShowcase"), obj13);
  items7 = [closure_7(BottomSheetScrollView, obj5), , ];
  let tmp24Result = null;
  if (tmp18) {
    const obj14 = { style: tmp.backdrop, entering: setTarget(ref[10]).FadeIn, exiting: setTarget(ref[10]).FadeOut, children: closure_6(Backdrop, obj15) };
    const View2 = tmp2(tmp3[10]).View;
    obj15 = { onDismiss: callback, accessibilityLabel: intl4.string(require("module_4499")["teP/Rk"]), accessibleDismissStyle: tmp.backdropDismiss };
    Backdrop = tmp4(tmp3[22]).Backdrop;
    intl4 = tmp4(tmp3[14]).intl;
    tmp24Result = tmp24(View2, obj14);
  }
  items7[1] = tmp24Result;
  let tmp24Result2 = null;
  const obj16 = { style: tmp.composerWrap, children: items8 };
  if (null != tmp15) {
    const obj17 = { style: tmp.targetError, accessibilityRole: "alert", children: closure_6(setTarget(ref[20]).Text, obj18) };
    obj18 = { variant: "body-xs/normal", color: "text-feedback-critical", children: tmp15 };
    tmp24Result2 = tmp24(tmp26, obj17);
  }
  items8 = [tmp24Result2, ];
  const obj19 = { target: target2, guilds, onChangeTarget: tmp30, targetPlaceholder: intl5.string(require("module_4499").BRveuj), onTargetRequired: callback3, composePrompt: conjureContextualComposerConfig.composePrompt, onCreated: callback1, onFocusChange: tmp19, placeholder: intl6.string(conjureContextualComposerConfig.placeholder), ref };
  tmp30 = undefined;
  const tmp2Result = require("ConjureHomePromptComposer");
  if (canChangeTarget) {
    tmp30 = callback2;
  }
  intl5 = tmp4(tmp3[14]).intl;
  intl6 = tmp4(tmp3[14]).intl;
  items8[1] = closure_6(tmp2Result, obj19);
  items7[2] = closure_7(View, obj16);
  return closure_6(ActionSheet, obj2);
};
export const CONJURE_CONTEXTUAL_COMPOSER_SHEET_KEY = "ConjureContextualComposerSheet";
