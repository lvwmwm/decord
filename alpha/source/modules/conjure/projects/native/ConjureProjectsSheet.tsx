// Module ID: 15216
// Function ID: 15217
// Name: ConjureProjectsSheet
// Dependencies: [32, 19, 17, 21, 5398, 575, 15217, 9302, 10820, 15220, 7162, 7587, 1637, 1383, 5917, 5537, 11363, 1662, 11393, 9925, 11047, 5935, 7990, 1114, 4499, 7877, 5926, 8274, 7589, 11564, 15221, 13912, 5910, 2]
// Exports: default

// Module 15216 (ConjureProjectsSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1637 */;
import BottomSheetModal from "BottomSheetModal" /* 7162 */;
import SearchBar2 from "SearchBar" /* 7587 */;
import useIsUsingClientThemeDefault from "useIsUsingClientTheme" /* 9302 */;
import confirmConjureYouBarPinDefault from "confirmConjureYouBarPin" /* 15217 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let dependencyMap, importDefault;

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
let rect1;
let tmp;
const _modDef1662 = tmp(1662);
const _modDef4499 = tmp(4499);
const useMountEffectDefault = tmp(5935);
const AssetRegistryDefault = tmp(7589);
const useConjureEntryPointPlacementDefault = tmp(9925);
const useAnimatedKeyboardHeightDefault = tmp(11363);
const ConjureHomePromptComposerDefault = tmp(11393);
const AssetRegistryDefault2 = tmp(11564);
const ConjureProjectGroupListDefault = tmp(15221);
function confirmPin() {
  confirmConjureYouBarPinDefault(true);
}
function SheetBackground(style) {
  let tmp5Result;
  style = style.style;
  const merged = Object.assign(style, Object.assign({ style: 0 }));
  const obj = { style, children: tmp5Result };
  const tmp4 = useIsUsingClientThemeDefault();
  const merged1 = Object.assign(merged);
  const tmp6 = View;
  if (tmp4) {
    tmp5Result = tmp5(tmp2(10820), { absolute: true, mix: true });
  } else {
    tmp5Result = tmp5(tmp2(15220), {});
  }
  return metroRequire(tmp6, obj);
}
function ProjectSearchBar(arg0) {
  const obj = BottomSheetModal;
  const shouldHandleKeyboardEvents = obj.useBottomSheetInternal().shouldHandleKeyboardEvents;
  const items = [shouldHandleKeyboardEvents];
  const callback = react.useCallback(() => shouldHandleKeyboardEvents.set(false), items);
  const obj2 = { onFocus: callback };
  const SearchBar = SearchBar2.SearchBar;
  const merged = Object.assign(arg0);
  return metroRequire(SearchBar, obj2);
}
let View = react_native.View;
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
const ConjureProjectsSheet_str = "ConjureProjectsSheet";
let createStyles = createStyles_mod;
let obj = { sheetBackground: obj2, header: obj3, headerRow: obj4, title: { flex: 1 }, headerActions: obj5, body: { flex: 1, minHeight: 0 }, inner: { flex: 1, minHeight: 0 }, scroll: obj6, scrollContent: obj7, scrimLayer: rect, backdrop: rect1, backdropDismiss: { top: 0 }, composerWrap: obj8 };
obj2 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
createStyles = createStyles.createStyles;
obj3 = { gap: nativeDefault.space.PX_12 };
obj4 = { flexDirection: "row", alignItems: "flex-start", gap: nativeDefault.space.PX_12 };
obj5 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
obj6 = { flex: 1, minHeight: 0, marginHorizontal: -nativeDefault.space.PX_16 };
obj7 = { gap: nativeDefault.space.PX_24, paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_8, paddingBottom: nativeDefault.space.PX_32 };
rect = { position: "absolute", left: -nativeDefault.space.PX_16, right: -nativeDefault.space.PX_16, bottom: 0 };
rect1 = { position: "absolute", top: 0, bottom: 0, left: -nativeDefault.space.PX_16, right: -nativeDefault.space.PX_16 };
obj8 = { marginHorizontal: -nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_8 };
let closure_9 = createStyles(obj);
let closure_13 = { code: "(function ConjureProjectsSheetTsx1(){let[keyboardHeight,bottomInset]=this.__closure;return{paddingBottom:Math.max(keyboardHeight.get(),bottomInset)};})" };
const result = size.fileFinishedImporting("modules/conjure/projects/native/ConjureProjectsSheet.tsx");

export default function ConjureProjectsSheet() {
  let Backdrop;
  let closure_1;
  let closure_2;
  let expanded;
  let guilds;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let intl7;
  let items10;
  let items4;
  let items5;
  let items6;
  let items7;
  let items8;
  let items9;
  let obj16;
  let obj18;
  let obj3;
  let obj4;
  let ref;
  let ref1;
  let setTarget;
  let target;
  let tmp10;
  let tmp11;
  let tmp12;
  let tmp26;
  let tmp27;
  let tmp29;
  let tmpResult;
  let tmp = importDefault;
  const bottom = useSafeAreaInsetsDefault().bottom;
  let obj = expanded(1383);
  let bound = bottom;
  if (obj.isIOS()) {
    const _Math = Math;
    bound = Math.max(0, bottom - nativeDefault.space.PX_12);
  }
  const tmp6 = closure_9();
  const tmp3Result = expanded(5917);
  const token = tmp3Result.useToken(nativeDefault.colors.BACKGROUND_BASE_LOWEST);
  const tmp3Result4 = expanded(5537);
  let gradientValue = tmp3Result4.useGradientValue(tmp3(5537).GradientPercentage.END);
  if (gradientValue == null) {
    gradientValue = token;
  }
  const items = [closure_13, useAnimatedKeyboardHeightDefault(), bound];
  let c0;
  let c1;
  [tmp10, tmp11, tmp12] = items;
  const tmp9 = useAnimatedKeyboardHeightDefault();
  const tmp3Result5 = expanded(1662);
  class ConjureProjectsSheetTsx1 {
    constructor() {
      const obj = { paddingBottom: Math.max(_undefined.get(), c1) };
      return obj;
    }
  }
  const items1 = [tmp11, tmp12];
  ConjureProjectsSheetTsx1.__closure = items1;
  ConjureProjectsSheetTsx1.__workletHash = 9662456592107;
  ConjureProjectsSheetTsx1.__initData = tmp10;
  const animatedStyle = tmp3Result5.useAnimatedStyle(ConjureProjectsSheetTsx1);
  const tmp15 = ref(ref1.useState(false), 2);
  expanded = tmp15[0];
  importDefault = tmp15[1];
  const tmp17 = ref(ref1.useState(""), 2);
  dependencyMap = tmp19;
  const first1 = tmp17[0];
  ref = ref1.useRef(null);
  const tmp3Result6 = expanded(11393);
  const conjureHomeTarget = tmp3Result6.useConjureHomeTarget(ConjureProjectsSheet_str);
  ({ target, setTarget, guilds } = conjureHomeTarget);
  const tmp22 = useConjureEntryPointPlacementDefault(ConjureProjectsSheet_str);
  let placement;
  if (tmp22 != null) {
    placement = tmp22.placement;
  }
  ref1 = obj5.useRef(null);
  [tmp26, tmp27] = ref(ref1.useState(false), 2);
  ref(ref1.useState(false), 2);
  [tmp29, View] = ref(ref1.useState(0), 2);
  ref(ref1.useState(0), 2);
  const callback = obj5.useCallback((nativeEvent) => View(nativeEvent.nativeEvent.layout.height), []);
  const callback1 = obj5.useCallback(() => {
    const current = ref1.current;
    let blurResult;
    if (current != null) {
      blurResult = current.blur();
    }
    return blurResult;
  }, []);
  const items2 = [expanded];
  const items3 = [expanded];
  const callback2 = obj5.useCallback(() => {
    const tmp = first;
    if (tmp) {
      const current2 = ref.current;
      const tmp7 = ref;
      if (current2 != null) {
        current2.blur();
      }
      const current3 = tmp7.current;
      if (current3 != null) {
        current3.setText("");
      }
      closure_2("");
      closure_1(false);
    } else {
      const current = ref1.current;
      if (current != null) {
        current.blur();
      }
      closure_1(true);
    }
  }, items2);
  const effect = obj5.useEffect(() => {
    const tmp = first;
    if (tmp) {
      const current = ref.current;
      if (current != null) {
        current.focus();
      }
    }
  }, items3);
  const callback3 = obj5.useCallback((arg0) => {
    closure_1(closure_2[20])(arg0, { entryPoint: "create" });
  }, []);
  useMountEffectDefault(() => {
    const obj = first(closure_2[22]);
    obj.listMyProjects();
  });
  const intl = tmp3(1114).intl;
  const str = intl.string(_modDef4499.ykCgos);
  const replaced = str.replace(/\n/g, " ");
  const obj2 = { scrollable: true, startExpanded: true, keyboardShouldPersistTaps: "handled", backgroundStyles: tmp6.sheetBackground, backgroundComponent: SheetBackground, children: closure_6(View, obj3) };
  const ActionSheet = tmp3(7877).ActionSheet;
  obj3 = { style: items4, children: closure_7(View, obj4) };
  items4 = [tmp6.body, animatedStyle];
  obj4 = { style: tmp6.inner, children: items9 };
  View = _modDef1662.View;
  const obj6 = { style: tmp6.scroll, contentContainerStyle: tmp6.scrollContent, keyboardShouldPersistTaps: "handled", keyboardDismissMode: "on-drag", onScrollBeginDrag: callback1, children: items8 };
  const obj7 = { style: tmp6.header, children: items7 };
  const obj8 = { style: tmp6.headerRow, children: items5 };
  const BottomSheetScrollView = tmp3(7162).BottomSheetScrollView;
  items5 = [, ];
  const obj9 = { variant: "nitro-sm", color: "text-default", accessibilityRole: "header", style: tmp6.title, children: replaced };
  items5[0] = closure_6(expanded(5926).Text, obj9);
  const obj10 = { style: tmp6.headerActions, children: items6 };
  const obj11 = { icon: AssetRegistryDefault, variant: "icon-only", size: "sm", accessibilityLabel: intl2.string(_modDef4499.u0kEN9), accessibilityState: { expanded }, onPress: callback2 };
  const IconButton = tmp3(8274).IconButton;
  intl2 = tmp3(1114).intl;
  items6 = [closure_6(IconButton, obj11), ];
  let tmp37Result = null;
  if ("you_screen" === placement) {
    const obj12 = { icon: AssetRegistryDefault2, variant: "icon-only", size: "sm", accessibilityLabel: intl3.string(_modDef4499.qCBh6V), onPress: confirmPin };
    const IconButton2 = tmp3(8274).IconButton;
    intl3 = tmp3(1114).intl;
    tmp37Result = tmp37(IconButton2, obj12);
  }
  items6[1] = tmp37Result;
  items5[1] = closure_7(View, obj10);
  items7 = [closure_7(View, obj8), ];
  let tmp37Result3 = null;
  if (expanded) {
    const obj13 = { ref, size: "md", onChange: tmp17[1], placeholder: intl4.string(_modDef4499["2y8sUh"]), accessibilityLabel: intl5.string(_modDef4499.u0kEN9) };
    intl4 = tmp3(1114).intl;
    intl5 = tmp3(1114).intl;
    tmp37Result3 = tmp37(ProjectSearchBar, obj13);
  }
  items7[1] = tmp37Result3;
  items8 = [closure_7(View, obj7), closure_6(ConjureProjectGroupListDefault, { query: first1 })];
  items9 = [closure_7(BottomSheetScrollView, obj6), , , ];
  const obj14 = { style: items10, pointerEvents: "none", children: closure_6(expanded(13912).ChatInputScrimGradient, { inline: true, scrimBase: gradientValue }) };
  items10 = [tmp6.scrimLayer, { height: tmp29 }];
  items9[1] = closure_6(View, obj14);
  let tmp37Result4 = null;
  if (tmp26) {
    const obj15 = { style: tmp6.backdrop, entering: expanded(1662).FadeIn, exiting: expanded(1662).FadeOut, children: closure_6(Backdrop, obj16) };
    const View2 = _modDef1662.View;
    obj16 = { onDismiss: callback1, accessibilityLabel: intl6.string(_modDef4499["teP/Rk"]), accessibleDismissStyle: tmp6.backdropDismiss };
    Backdrop = tmp3(5910).Backdrop;
    intl6 = tmp3(1114).intl;
    tmp37Result4 = tmp37(View2, obj15);
  }
  items9[2] = tmp37Result4;
  const obj17 = { style: tmp6.composerWrap, onLayout: callback, children: closure_6(tmpResult, obj18) };
  obj18 = { target, guilds, onChangeTarget: setTarget, onCreated: callback3, onFocusChange: tmp27, placeholder: intl7.string(_modDef4499.Hy0OLY), ref: ref1 };
  tmpResult = ConjureHomePromptComposerDefault;
  intl7 = tmp3(1114).intl;
  items9[3] = closure_6(View, obj17);
  return closure_6(ActionSheet, obj2);
};
