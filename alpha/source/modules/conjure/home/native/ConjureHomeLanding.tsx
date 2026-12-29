// Module ID: 19877
// Function ID: 19878
// Name: ConjureHomeLanding
// Dependencies: [32, 19, 17, 21, 575, 5398, 19878, 1509, 1637, 19548, 1662, 19893, 18985, 1510, 19555, 11318, 5835, 11314, 11319, 19894, 19895, 7039, 1114, 4499, 5926, 19896, 19871, 19540, 19898, 13767, 17597, 2]
// Exports: default

// Module 19877 (ConjureHomeLanding)
import nativeDefault from "native" /* 575 */;
import Link from "Link" /* 1510 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5835 */;
import ConjureEffortPicker from "ConjureEffortPicker" /* 11314 */;
import conjureStandaloneScenes from "conjureStandaloneScenes" /* 19555 */;
import ConjureHomeCarousel from "ConjureHomeCarousel" /* 19878 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let dependencyMap, navigation;

let diff;
let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let obj8;
let tmp;
const ConjureLandingModelChoices = tmp(11319);
let _slicedToArray = _slicedToArray_mod;
({ ScrollView: hasOwnProperty, View: metroRequire } = react_native);
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
const PX_32 = nativeDefault.space.PX_32;
const PX_48 = nativeDefault.space.PX_48;
let createStyles = createStyles_mod;
let obj = { root: obj2, scroll: { flex: 1 }, content: obj3, hero: obj4, badgeRow: { flexDirection: "row" }, carousel: obj5, showcase: obj6, showcaseTitle: obj7, composerAccessory: obj8 };
obj2 = { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW };
createStyles = createStyles.createStyles;
obj3 = { paddingTop: nativeDefault.space.PX_32, paddingBottom: nativeDefault.space.PX_32, gap: PX_32 };
obj4 = { gap: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_32 };
obj5 = { marginBottom: diff - ConjureHomeCarousel.CONJURE_HOME_CAROUSEL_ROOM_BELOW };
diff = PX_48 - PX_32;
obj6 = { gap: nativeDefault.space.PX_16 };
obj7 = { paddingHorizontal: nativeDefault.space.PX_16 };
obj8 = { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: nativeDefault.space.PX_8 };
let closure_9 = createStyles(obj);
let closure_10 = { code: "(function ConjureHomeLandingTsx1(){let[keyboardHeight,safeAreaBottom]=this.__closure;return{paddingBottom:Math.max(keyboardHeight.get(),safeAreaBottom)};})" };
const result = size.fileFinishedImporting("modules/conjure/home/native/ConjureHomeLanding.tsx");

export default function ConjureHomeLanding(focusRequest) {
  let Badge;
  let _undefined;
  let c3;
  let first;
  let first1;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let items4;
  let items5;
  let items6;
  let items7;
  let items8;
  let items9;
  let obj16;
  let obj8;
  let obj9;
  let onChange;
  let tmp10;
  let tmp15;
  let tmp18;
  let tmp8;
  let tmp9;
  focusRequest = focusRequest.focusRequest;
  if (focusRequest === undefined) {
    focusRequest = null;
  }
  navigation = undefined;
  first = undefined;
  dependencyMap = undefined;
  _slicedToArray = undefined;
  let ref;
  first1 = undefined;
  onChange = undefined;
  const tmp2 = closure_9();
  let tmp3 = navigation;
  let tmp4 = dependencyMap;
  let obj = navigation(1509);
  navigation = obj.useNavigation();
  const bottom = first(1637)().bottom;
  const tmp7 = first(19548)();
  let obj2 = navigation(1662);
  const items = [closure_10, tmp7, bottom];
  let c0;
  let c1;
  [tmp8, tmp9, tmp10] = items;
  class ConjureHomeLandingTsx1 {
    constructor() {
      const obj = { paddingBottom: Math.max(_undefined.get(), c1) };
      return obj;
    }
  }
  const items1 = [tmp9, tmp10];
  ConjureHomeLandingTsx1.__closure = items1;
  ConjureHomeLandingTsx1.__workletHash = 1190769444170;
  ConjureHomeLandingTsx1.__initData = tmp8;
  const animatedStyle = obj2.useAnimatedStyle(ConjureHomeLandingTsx1);
  [first, tmp15] = ref.useState(tmp3(19893).CONJURE_TARGET_USER);
  const tmp3Result = tmp3(18985);
  const conjureEligibleGuilds = tmp3Result.useConjureEligibleGuilds("ConjureHomeLanding");
  let CONJURE_TARGET_USER = first;
  if (first !== tmp3(19893).CONJURE_TARGET_USER) {
    CONJURE_TARGET_USER = first;
    if (!conjureEligibleGuilds.some((id) => id.id === first)) {
      CONJURE_TARGET_USER = tmp3(19893).CONJURE_TARGET_USER;
    }
  }
  let tmp16 = null;
  if (CONJURE_TARGET_USER !== tmp3(19893).CONJURE_TARGET_USER) {
    tmp16 = CONJURE_TARGET_USER;
  }
  dependencyMap = obj3.useRef(0);
  [tmp18, c3] = ref.useState(true);
  _slicedToArray(ref.useState(true), 2);
  const callback = obj3.useCallback((nativeEvent) => {
    _undefined(nativeEvent.nativeEvent.contentOffset.y < ref.current);
  }, []);
  const callback1 = obj3.useCallback((nativeEvent) => {
    const layout = nativeEvent.nativeEvent.layout;
    ref.current = layout.y + layout.height;
  }, []);
  ref = obj3.useRef(null);
  const callback2 = obj3.useCallback(() => {
    const current = ref.current;
    let blurResult;
    if (current != null) {
      blurResult = current.blur();
    }
    return blurResult;
  }, []);
  const items2 = [navigation];
  const callback3 = obj3.useCallback((projectId) => {
    const tmp = navigation;
    if (navigation.isFocused()) {
      const dispatch = tmp.dispatch;
      const obj = { projectId, entryPoint: "create" };
      const str = Link.StackActions;
      dispatch(str.replace(conjureStandaloneScenes.ConjureScreenScenes.CHAT, obj));
    }
  }, items2);
  first(11318)();
  [first1, onChange] = ref.useState(null);
  const items3 = [first1];
  const callback4 = obj3.useCallback(() => {
    let ConjureEffortPickerSheet;
    let obj2;
    let tmp4;
    const tmp3 = ActionSheetActionCreators;
    const showActionSheet = tmp3.showActionSheet;
    let CONJURE_DEFAULT_TIER_SETTINGS = first1;
    const obj = { key: ConjureEffortPicker.CONJURE_EFFORT_PICKER_SHEET_KEY, content: tmp4(ConjureEffortPickerSheet, obj2) };
    ConjureEffortPickerSheet = ConjureEffortPicker.ConjureEffortPickerSheet;
    tmp4 = metroImportDefault;
    if (first1 == null) {
      CONJURE_DEFAULT_TIER_SETTINGS = ConjureLandingModelChoices.CONJURE_DEFAULT_TIER_SETTINGS;
    }
    obj2 = { initialSettings: CONJURE_DEFAULT_TIER_SETTINGS, onChange };
    showActionSheet(obj);
  }, items3);
  const callback5 = obj3.useCallback(() => {
    const current = ref.current;
    let clearResult;
    if (current != null) {
      clearResult = current.clear();
    }
    return clearResult;
  }, []);
  const callback6 = obj3.useCallback((arg0, arg1, arg2) => {
    let flag = null != ref.current;
    if (flag) {
      const current = tmp.current;
      current.restore(arg0, arg1, arg2);
      flag = true;
    }
    return flag;
  }, []);
  const tmp30 = first(19894)({ guildId: tmp16, modelSettings: first1, onCreated: callback3, onResetComposer: callback5, onRestoreComposer: callback6 });
  const sending = tmp30.sending;
  const handleSend = tmp30.handleSend;
  const obj4 = { style: items4, children: items5 };
  items4 = [tmp2.root, animatedStyle];
  const View = tmp6(1662).View;
  items5 = [closure_7(first(19895), {}), , ];
  const obj5 = { style: tmp2.scroll, contentContainerStyle: tmp2.content, keyboardShouldPersistTaps: "handled", onScrollBeginDrag: callback2, onTouchEnd: callback2, onScroll: callback, scrollEventThrottle: 100, children: items7 };
  const obj6 = { style: tmp2.hero, children: items6 };
  const obj7 = { style: tmp2.badgeRow, children: closure_7(Badge, obj8) };
  obj8 = { type: obj9, variant: "primary" };
  obj9 = { text: intl.string(first(4499).y6T1Nu) };
  Badge = tmp3(7039).Badge;
  intl = tmp3(1114).intl;
  items6 = [closure_7(onChange, obj7), , ];
  const obj10 = { variant: "display-md", color: "text-strong", accessibilityRole: "header", children: intl2.string(first(4499).doYpEy) };
  const Text = tmp3(5926).Text;
  intl2 = tmp3(1114).intl;
  items6[1] = closure_7(Text, obj10);
  const obj11 = { variant: "body-sm/normal", color: "text-strong", children: intl3.string(first(4499).BH58fD) };
  const Text2 = tmp3(5926).Text;
  intl3 = tmp3(1114).intl;
  items6[2] = closure_7(Text2, obj11);
  items7 = [closure_8(onChange, obj6), , ];
  const obj12 = { style: tmp2.carousel, onLayout: callback1, children: closure_7(first(19878), { onScreen: tmp18 }) };
  items7[1] = closure_7(onChange, obj12);
  const obj13 = { style: tmp2.showcase, children: items8 };
  const obj14 = { variant: "heading-lg/medium", color: "text-strong", accessibilityRole: "header", style: tmp2.showcaseTitle, children: intl4.string(first(4499).IiQEVd) };
  const Text3 = tmp3(5926).Text;
  intl4 = tmp3(1114).intl;
  items8 = [closure_7(Text3, obj14), closure_7(first(19896), {})];
  items7[2] = closure_8(onChange, obj13);
  items5[1] = closure_8(first1, obj5);
  const obj15 = { projectId: tmp3(19540).CONJURE_HOME_DRAFT_KEY, canSend: true, running: false, onSendFiles: handleSend, sending, focusRequest, ref, placeholder: intl5.string(first(4499).Hy0OLY), stackedAccessory: closure_8(onChange, obj16) };
  const tmp6Result = first(19871);
  intl5 = tmp3(1114).intl;
  obj16 = { style: tmp2.composerAccessory, children: items9 };
  items9 = [closure_7(first(19898), { target: CONJURE_TARGET_USER, guilds: conjureEligibleGuilds, onChange: tmp15 }), ];
  const obj17 = { IconComponent: tmp3(17597).FiltersHorizontalIcon, onPress: callback4, disabled: sending, accessibilityLabel: intl6.string(first(4499)["k2JN/p"]) };
  const tmp6Result2 = first(13767);
  intl6 = tmp3(1114).intl;
  items9[1] = closure_7(tmp6Result2, obj17);
  items5[2] = closure_7(tmp6Result, obj15);
  return closure_8(View, obj4);
};
