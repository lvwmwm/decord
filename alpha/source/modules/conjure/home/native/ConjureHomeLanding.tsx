// Module ID: 19475
// Function ID: 19476
// Name: ConjureHomeLanding
// Dependencies: [32, 19, 17, 21, 575, 5244, 19476, 1506, 1634, 19072, 1659, 19491, 19189, 1507, 19078, 19492, 19498, 6873, 1113, 4381, 5762, 19499, 19470, 19493, 19501, 2]
// Exports: default

// Module 19475 (ConjureHomeLanding)
import nativeDefault from "native" /* 575 */;
import Link from "Link" /* 1507 */;
import conjureStandaloneScenes from "conjureStandaloneScenes" /* 19078 */;
import ConjureHomeCarousel from "ConjureHomeCarousel" /* 19476 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5244 */;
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
let _slicedToArray = _slicedToArray_mod;
({ ScrollView: hasOwnProperty, View: metroRequire } = react_native);
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
const PX_32 = nativeDefault.space.PX_32;
const PX_48 = nativeDefault.space.PX_48;
let createStyles = createStyles_mod;
let obj = { root: obj2, scroll: { flex: 1 }, content: obj3, hero: obj4, badgeRow: { flexDirection: "row" }, carousel: obj5, showcase: obj6, showcaseTitle: obj7, error: obj8 };
obj2 = { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW };
createStyles = createStyles.createStyles;
obj3 = { paddingTop: nativeDefault.space.PX_32, paddingBottom: nativeDefault.space.PX_32, gap: PX_32 };
obj4 = { gap: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_32 };
obj5 = { marginBottom: diff - ConjureHomeCarousel.CONJURE_HOME_CAROUSEL_ROOM_BELOW };
diff = PX_48 - PX_32;
obj6 = { gap: nativeDefault.space.PX_16 };
obj7 = { paddingHorizontal: nativeDefault.space.PX_16 };
obj8 = { paddingHorizontal: nativeDefault.space.PX_16, paddingBottom: nativeDefault.space.PX_8 };
let closure_9 = createStyles(obj);
let closure_10 = { code: "(function ConjureHomeLandingTsx1(){let[keyboardHeight,safeAreaBottom]=this.__closure;return{paddingBottom:Math.max(keyboardHeight.get(),safeAreaBottom)};})" };
const result = size.fileFinishedImporting("modules/conjure/home/native/ConjureHomeLanding.tsx");

export default function ConjureHomeLanding(focusRequest) {
  let Badge;
  let _undefined;
  let c3;
  let createError;
  let first;
  let handleSend;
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
  let obj8;
  let obj9;
  let sending;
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
  const tmp2 = closure_9();
  let obj = navigation(1506);
  navigation = obj.useNavigation();
  const bottom = first(1634)().bottom;
  const items = [closure_10, first(19072)(), bottom];
  let c0;
  let c1;
  [tmp8, tmp9, tmp10] = items;
  const tmp7 = first(19072)();
  const obj2 = navigation(1659);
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
  [first, tmp15] = ref.useState(navigation(19491).CONJURE_TARGET_USER);
  const tmp3Result = navigation(19189);
  const conjureEligibleGuilds = tmp3Result.useConjureEligibleGuilds("ConjureHomeLanding");
  let CONJURE_TARGET_USER = first;
  if (first !== navigation(19491).CONJURE_TARGET_USER) {
    CONJURE_TARGET_USER = first;
    if (!conjureEligibleGuilds.some((id) => id.id === first)) {
      CONJURE_TARGET_USER = tmp3(19491).CONJURE_TARGET_USER;
    }
  }
  let tmp16 = null;
  if (CONJURE_TARGET_USER !== navigation(19491).CONJURE_TARGET_USER) {
    tmp16 = CONJURE_TARGET_USER;
  }
  dependencyMap = obj3.useRef(0);
  [tmp18, c3] = _slicedToArray(ref.useState(true), 2);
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
  ({ createError, sending, handleSend } = first(19492)({ guildId: tmp16, onCreated: callback3 }));
  const obj4 = { style: items3, children: items4 };
  items3 = [tmp2.root, animatedStyle];
  first(19492)({ guildId: tmp16, onCreated: callback3 });
  const View = tmp6(1659).View;
  items4 = [closure_7(first(19498), {}), , , ];
  const obj5 = { style: tmp2.scroll, contentContainerStyle: tmp2.content, keyboardShouldPersistTaps: "handled", onScrollBeginDrag: callback2, onTouchEnd: callback2, onScroll: callback, scrollEventThrottle: 100, children: items6 };
  const obj6 = { style: tmp2.hero, children: items5 };
  const obj7 = { style: tmp2.badgeRow, children: closure_7(Badge, obj8) };
  obj8 = { type: obj9, variant: "primary" };
  obj9 = { text: intl.string(first(4381).y6T1Nu) };
  Badge = tmp3(6873).Badge;
  intl = tmp3(1113).intl;
  items5 = [closure_7(closure_6, obj7), , ];
  const obj10 = { variant: "display-md", color: "text-strong", accessibilityRole: "header", children: intl2.string(first(4381).doYpEy) };
  const Text = tmp3(5762).Text;
  intl2 = tmp3(1113).intl;
  items5[1] = closure_7(Text, obj10);
  const obj11 = { variant: "body-sm/normal", color: "text-strong", children: intl3.string(first(4381).BH58fD) };
  const Text2 = tmp3(5762).Text;
  intl3 = tmp3(1113).intl;
  items5[2] = closure_7(Text2, obj11);
  items6 = [closure_8(closure_6, obj6), , ];
  const obj12 = { style: tmp2.carousel, onLayout: callback1, children: closure_7(first(19476), { onScreen: tmp18 }) };
  items6[1] = closure_7(closure_6, obj12);
  const obj13 = { style: tmp2.showcase, children: items7 };
  const obj14 = { variant: "heading-lg/medium", color: "text-strong", accessibilityRole: "header", style: tmp2.showcaseTitle, children: intl4.string(first(4381).IiQEVd) };
  const Text3 = tmp3(5762).Text;
  intl4 = tmp3(1113).intl;
  items7 = [closure_7(Text3, obj14), closure_7(first(19499), {})];
  items6[2] = closure_8(closure_6, obj13);
  items4[1] = closure_8(closure_5, obj5);
  let tmp26Result = null;
  const tmp25 = closure_8;
  if (null != createError) {
    const obj15 = { variant: "body-sm/normal", color: "text-feedback-critical", style: tmp2.error, children: createError };
    tmp26Result = tmp26(tmp3(5762).Text, obj15);
  }
  items4[2] = tmp26Result;
  const obj16 = { projectId: navigation(19493).CONJURE_HOME_DRAFT_KEY, canSend: true, running: false, onSendFiles: handleSend, sending, focusRequest, ref, placeholder: intl5.string(first(4381).Hy0OLY), stackedAccessory: closure_7(first(19501), { target: CONJURE_TARGET_USER, guilds: conjureEligibleGuilds, onChange: tmp15 }) };
  const tmp6Result = first(19470);
  intl5 = tmp3(1113).intl;
  items4[3] = closure_7(tmp6Result, obj16);
  return tmp25(View, obj4);
};
