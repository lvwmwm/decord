// Module ID: 19925
// Function ID: 19926
// Name: ConjureHomeLanding
// Dependencies: [32, 19, 17, 21, 575, 5398, 19926, 1509, 1637, 11363, 1662, 11393, 1510, 19632, 19941, 7039, 1114, 4499, 5926, 19942, 2]
// Exports: default

// Module 19925 (ConjureHomeLanding)
import nativeDefault from "native" /* 575 */;
import Link from "Link" /* 1510 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1637 */;
import _modDef4499 from "module_4499" /* 4499 */;
import useAnimatedKeyboardHeightDefault from "useAnimatedKeyboardHeight" /* 11363 */;
import ConjureHomePromptComposerDefault from "ConjureHomePromptComposer" /* 11393 */;
import conjureStandaloneScenes from "conjureStandaloneScenes" /* 19632 */;
import ConjureHomeCarousel from "ConjureHomeCarousel" /* 19926 */;
import ConjureHomeBackdropDefault from "ConjureHomeBackdrop" /* 19941 */;
import ConjureHomeFeatureListDefault from "ConjureHomeFeatureList" /* 19942 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

const ConjureHomeCarouselDefault = ConjureHomeCarousel;
let dependencyMap, importDefault, navigation;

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
({ ScrollView: hasOwnProperty, View: metroRequire } = react_native);
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
const PX_32 = nativeDefault.space.PX_32;
const PX_48 = nativeDefault.space.PX_48;
let createStyles = createStyles_mod;
let obj = { root: obj2, scroll: { flex: 1 }, content: obj3, hero: obj4, badgeRow: { flexDirection: "row" }, carousel: obj5, showcase: obj6, showcaseTitle: obj7 };
obj2 = { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW };
createStyles = createStyles.createStyles;
obj3 = { paddingTop: nativeDefault.space.PX_32, paddingBottom: nativeDefault.space.PX_32, gap: PX_32 };
obj4 = { gap: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_32 };
obj5 = { marginBottom: diff - ConjureHomeCarousel.CONJURE_HOME_CAROUSEL_ROOM_BELOW };
diff = PX_48 - PX_32;
obj6 = { gap: nativeDefault.space.PX_16 };
obj7 = { paddingHorizontal: nativeDefault.space.PX_16 };
let closure_9 = createStyles(obj);
let closure_10 = { code: "(function ConjureHomeLandingTsx1(){let[keyboardHeight,safeAreaBottom]=this.__closure;return{paddingBottom:Math.max(keyboardHeight.get(),safeAreaBottom)};})" };
const result = size.fileFinishedImporting("modules/conjure/home/native/ConjureHomeLanding.tsx");

export default function ConjureHomeLanding(focusRequest) {
  let Badge;
  let _undefined;
  let c2;
  let guilds;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let items3;
  let items4;
  let items5;
  let items6;
  let items7;
  let obj7;
  let obj8;
  let setTarget;
  let target;
  let tmp10;
  let tmp14;
  let tmp8;
  let tmp9;
  focusRequest = focusRequest.focusRequest;
  if (focusRequest === undefined) {
    focusRequest = null;
  }
  navigation = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  let ref;
  const tmp2 = closure_9();
  let obj = navigation(1509);
  navigation = obj.useNavigation();
  const bottom = useSafeAreaInsetsDefault().bottom;
  const items = [closure_10, useAnimatedKeyboardHeightDefault(), bottom];
  let c0;
  let c1;
  [tmp8, tmp9, tmp10] = items;
  const tmp7 = useAnimatedKeyboardHeightDefault();
  const obj2 = navigation(1662);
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
  const tmp3Result = navigation(11393);
  const conjureHomeTarget = tmp3Result.useConjureHomeTarget("ConjureHomeLanding");
  ({ target, setTarget, guilds } = conjureHomeTarget);
  importDefault = react.useRef(0);
  [tmp14, c2] = ref(react.useState(true), 2);
  ref(react.useState(true), 2);
  const callback = react.useCallback((nativeEvent) => {
    _undefined(nativeEvent.nativeEvent.contentOffset.y < ref.current);
  }, []);
  const callback1 = react.useCallback((nativeEvent) => {
    const layout = nativeEvent.nativeEvent.layout;
    ref.current = layout.y + layout.height;
  }, []);
  ref = react.useRef(null);
  const callback2 = react.useCallback(() => {
    const current = ref.current;
    let blurResult;
    if (current != null) {
      blurResult = current.blur();
    }
    return blurResult;
  }, []);
  const items2 = [navigation];
  const callback3 = react.useCallback((projectId) => {
    const tmp = navigation;
    if (navigation.isFocused()) {
      const dispatch = tmp.dispatch;
      const obj = { projectId, entryPoint: "create" };
      const str = Link.StackActions;
      dispatch(str.replace(conjureStandaloneScenes.ConjureScreenScenes.CHAT, obj));
    }
  }, items2);
  const obj3 = { style: items3, children: items4 };
  items3 = [tmp2.root, animatedStyle];
  const View = tmp6(1662).View;
  items4 = [closure_7(ConjureHomeBackdropDefault, {}), , ];
  const obj4 = { style: tmp2.scroll, contentContainerStyle: tmp2.content, keyboardShouldPersistTaps: "handled", onScrollBeginDrag: callback2, onTouchEnd: callback2, onScroll: callback, scrollEventThrottle: 100, children: items6 };
  const obj5 = { style: tmp2.hero, children: items5 };
  const obj6 = { style: tmp2.badgeRow, children: closure_7(Badge, obj7) };
  obj7 = { type: obj8, variant: "primary" };
  obj8 = { text: intl.string(_modDef4499.y6T1Nu) };
  Badge = tmp3(7039).Badge;
  intl = tmp3(1114).intl;
  items5 = [closure_7(closure_6, obj6), , ];
  const obj9 = { variant: "display-md", color: "text-strong", accessibilityRole: "header", children: intl2.string(_modDef4499.doYpEy) };
  const Text = tmp3(5926).Text;
  intl2 = tmp3(1114).intl;
  items5[1] = closure_7(Text, obj9);
  const obj10 = { variant: "body-sm/normal", color: "text-strong", children: intl3.string(_modDef4499.BH58fD) };
  const Text2 = tmp3(5926).Text;
  intl3 = tmp3(1114).intl;
  items5[2] = closure_7(Text2, obj10);
  items6 = [closure_8(closure_6, obj5), , ];
  const obj11 = { style: tmp2.carousel, onLayout: callback1, children: closure_7(ConjureHomeCarouselDefault, { onScreen: tmp14 }) };
  items6[1] = closure_7(closure_6, obj11);
  const obj12 = { style: tmp2.showcase, children: items7 };
  const obj13 = { variant: "heading-lg/medium", color: "text-strong", accessibilityRole: "header", style: tmp2.showcaseTitle, children: intl4.string(_modDef4499.IiQEVd) };
  const Text3 = tmp3(5926).Text;
  intl4 = tmp3(1114).intl;
  items7 = [closure_7(Text3, obj13), closure_7(ConjureHomeFeatureListDefault, {})];
  items6[2] = closure_8(closure_6, obj12);
  items4[1] = closure_8(closure_5, obj4);
  const obj14 = { target, guilds, onChangeTarget: setTarget, onCreated: callback3, focusRequest, ref, placeholder: intl5.string(_modDef4499.Hy0OLY) };
  const tmp6Result = ConjureHomePromptComposerDefault;
  intl5 = tmp3(1114).intl;
  items4[2] = closure_7(tmp6Result, obj14);
  return closure_8(View, obj3);
};
