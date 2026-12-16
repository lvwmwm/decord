// Module ID: 19650
// Function ID: 19651
// Name: ConjureProjectList
// Dependencies: [5, 32, 19, 17, 5885, 5174, 21, 575, 5310, 1660, 5857, 6766, 7491, 1114, 4451, 14079, 13088, 5831, 19651, 19652, 6962, 9185, 5822, 5475, 1635, 1382, 19653, 19272, 19191, 1507, 504, 19654, 5842, 5848, 14731, 19197, 19335, 19641, 19630, 19638, 19655, 5740, 19331, 19336, 10902, 19257, 8178, 7492, 12586, 5845, 7884, 6772, 10700, 19657, 10943, 19658, 13391, 5815, 19619, 19642, 13364, 17193, 2]
// Exports: default

// Module 19650 (ConjureProjectList)
import nativeDefault from "native" /* 575 */;
import _modDef4451 from "module_4451" /* 4451 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5740 */;
import Text_Text from "Text/Text" /* 5831 */;
import spring_spring from "spring/spring" /* 5842 */;
import timing_timing from "timing/timing" /* 5857 */;
import ConjureActionCreators from "ConjureActionCreators" /* 7884 */;
import useIsUsingClientThemeDefault from "useIsUsingClientTheme" /* 9185 */;
import ConjureRemixSheet from "ConjureRemixSheet" /* 10902 */;
import filterConjureProjectsByName from "filterConjureProjectsByName" /* 14731 */;
import conjureStandaloneScenes from "conjureStandaloneScenes" /* 19197 */;
import ConjureEffortPicker from "ConjureEffortPicker" /* 19331 */;
import useConjureCollapsedProjectsDefault from "useConjureCollapsedProjects" /* 19651 */;
import ConjureServerProjectRowDefault from "ConjureServerProjectRow" /* 19652 */;
import _asyncToGenerator_mod from "_asyncToGenerator" /* 5 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import GatewayConnectionStore from "GatewayConnectionStore" /* 5885 */;
import GuildStore from "GuildStore" /* 5174 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5310 */;
import size from "module_2" /* 2 */;

const ConjureRemixSheetDefault = ConjureRemixSheet;
let c3, dependencyMap, importDefault, navigation, set;

let c9;
let closure_12;
let closure_14;
let map1;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let obj10;
let obj11;
let obj12;
let obj13;
let obj14;
let obj15;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let obj8;
let obj9;
let tmp;
let tmp2;
let tmp9;
const useSafeAreaInsetsDefault = tmp9(1635);
const _modDef1660 = tmp9(1660);
const springPresets = tmp2(5848);
const timingPresets = tmp2(6766);
const ThemedGradientDefault = tmp9(10700);
const ChatInputActionButtonDefault = tmp9(13364);
const useAnimatedKeyboardHeightDefault = tmp9(19191);
const useConjureLandingModelCatalogDefault = tmp9(19335);
const ConjureLandingModelChoices = tmp(19336);
const ConjureNativeComposerDefault = tmp9(19619);
const useConjureNativeHomeCreateDefault = tmp9(19641);
const useConjureServerProjectsDefault = tmp9(19654);
const ConjureProjectListGradientDefault = tmp9(19657);
const ConjureHomeFeaturedProjectsDefault = tmp9(19658);
function ExpandingSearchBar(open) {
  let SearchBar;
  let intl;
  let items4;
  let obj2;
  let obj3;
  let onBlur;
  let onChange;
  let ref;
  let str;
  let str2;
  let tmp10;
  let tmp11;
  let tmp9;
  open = open.open;
  let sharedValue;
  let sharedValue1;
  ({ onChange, onBlur, ref } = open);
  const tmp = closure_16();
  let tmp2 = open;
  const tmp4 = open(sharedValue1[9]);
  let num = 0;
  const useSharedValue = tmp4.useSharedValue;
  if (open) {
    num = 1;
  }
  sharedValue = useSharedValue(num);
  const tmp2Result = tmp2(sharedValue1[9]);
  sharedValue1 = tmp2Result.useSharedValue(0);
  const items = [open, sharedValue];
  const effect = react.useEffect(() => {
    let num = 0;
    set = sharedValue.set;
    const withTiming = timing_timing.withTiming;
    timing_timing;
    if (open) {
      num = 1;
    }
    const result = set(withTiming(num, timingPresets.timingFast));
  }, items);
  const items1 = [sharedValue1];
  const callback = react.useCallback((nativeEvent) => sharedValue1.set(nativeEvent.nativeEvent.layout.height), items1);
  const items2 = [closure_18, sharedValue, sharedValue1];
  let c0;
  let c1;
  [tmp9, tmp10, tmp11] = items2;
  const tmp2Result2 = tmp2(sharedValue1[9]);
  class ConjureProjectListTsx1 {
    constructor() {
      let bound;
      const result = 2 * _undefined.get();
      const obj = { height: bound * _undefined2.get(), opacity: Math.max(result - 1, 0) };
      bound = Math.min(result, 1);
      return obj;
    }
  }
  const items3 = [tmp10, tmp11];
  ConjureProjectListTsx1.__closure = items3;
  ConjureProjectListTsx1.__workletHash = 14281768749176;
  ConjureProjectListTsx1.__initData = tmp9;
  const animatedStyle = tmp2Result2.useAnimatedStyle(ConjureProjectListTsx1);
  let obj = { style: items4, pointerEvents: str, accessibilityElementsHidden: !open, importantForAccessibility: str2, children: closure_12(closure_9, obj2) };
  items4 = [tmp.searchClip, animatedStyle];
  str = "none";
  const View = sharedValue(tmp3[9]).View;
  const tmp14 = sharedValue;
  if (open) {
    str = "auto";
  }
  str2 = "no-hide-descendants";
  if (open) {
    str2 = "auto";
  }
  obj2 = { style: tmp.searchContent, onLayout: callback, children: closure_12(SearchBar, obj3) };
  obj3 = { ref, size: "md", onChange, onBlur, accessibilityLabel: intl.string(tmp14(sharedValue1[14]).u0kEN9) };
  SearchBar = tmp2(tmp3[12]).SearchBar;
  intl = tmp2(tmp3[13]).intl;
  return closure_12(View, obj);
}
function ShowMoreToggle(expanded) {
  let ChevronSmallDownIcon;
  let items;
  let obj3;
  let string;
  let tmp4;
  let tmp9;
  expanded = expanded.expanded;
  const onPress = expanded.onPress;
  const tmp = closure_16();
  let closure_0 = tmp;
  if (expanded) {
    ChevronSmallDownIcon = tmp2(14079).ChevronSmallUpIcon;
    tmp4 = tmp2;
  } else {
    ChevronSmallDownIcon = tmp2(13088).ChevronSmallDownIcon;
    tmp4 = tmp2;
  }
  const obj = {
    style(pressed) {
      let showMorePressed = pressed.pressed;
      const items = [closure_0.showMore, ];
      if (showMorePressed) {
        showMorePressed = closure_0.showMorePressed;
      }
      items[1] = showMorePressed;
      return items;
    },
    hitSlop: rect,
    accessibilityRole: "button",
    accessibilityState: { expanded },
    onPress,
    children: items
  };
  const obj2 = { style: tmp.showMoreIcon, "aria-hidden": true, children: authStore2(ChevronSmallDownIcon, obj3) };
  obj3 = { size: "sm", color: nativeDefault.colors.ICON_MUTED };
  items = [authStore2(React4, obj2), ];
  const obj4 = { variant: "body-sm/medium", color: "text-muted", style: tmp.showMoreLabel, children: string(expanded ? tmp9["ErYwU+"] : tmp9.Im1k9X) };
  const Text = tmp4(5831).Text;
  const intl = tmp4(1114).intl;
  string = intl.string;
  tmp9 = _modDef4451;
  items[1] = authStore2(Text, obj4);
  return map1(metroRequire, obj);
}
function ProjectSection(titleLineClamp) {
  let collapsible;
  let expanded;
  let items1;
  let onMore;
  let onPress;
  let projects;
  let require;
  let title;
  let visibleProjects;
  ({ title, projects, onOpen: require, onMore: importDefault, onShowLess: dependencyMap } = titleLineClamp);
  expanded = undefined;
  titleLineClamp = titleLineClamp.titleLineClamp;
  const tmp = closure_16();
  const tmp3 = useConjureCollapsedProjectsDefault(projects);
  ({ visibleProjects, collapsible, expanded } = tmp3);
  const setExpanded = tmp3.setExpanded;
  let tmp9Result = null;
  if (0 !== projects.length) {
    const items = [tmp.section, ];
    let collapsibleSection = collapsible;
    const tmp9 = closure_13;
    if (collapsible) {
      collapsibleSection = tmp.collapsibleSection;
    }
    let obj = { style: items, children: items1 };
    items[1] = collapsibleSection;
    const obj2 = { variant: "body-sm/medium", color: "text-subtle", accessibilityRole: "header", accessibilityLabel: title, lineClamp: titleLineClamp, style: tmp.sectionTitle, children: title };
    items1 = [closure_12(Text_Text.Text, obj2), , ];
    const obj3 = {
      style: tmp.rows,
      children: visibleProjects.map((project) => {
          const obj = { project, onPress: require, onMore: importDefault };
          return authStore2(ConjureServerProjectRowDefault, obj, project.id);
        })
    };
    items1[1] = closure_12(closure_9, obj3);
    let tmp5Result = null;
    const tmp5 = closure_12;
    if (collapsible) {
      const obj4 = {
        expanded,
        onPress() {
              if (expanded) {
                dependencyMap();
              }
              setExpanded(!expanded);
            }
      };
      tmp5Result = tmp5(ShowMoreToggle, obj4);
    }
    items1[2] = tmp5Result;
    tmp9Result = tmp9(tmp10, obj);
  }
  return tmp9Result;
}
let _asyncToGenerator = _asyncToGenerator_mod;
let _slicedToArray = _slicedToArray_mod;
({ Pressable: metroRequire, ScrollView: metroImportDefault, StyleSheet: metroImportAll, View: c9 } = react_native);
({ jsx: closure_12, jsxs: map1, Fragment: closure_14 } = Fragment);
let rect = { top: nativeDefault.space.PX_8, bottom: nativeDefault.space.PX_12 };
let createStyles = createStyles_mod;
let obj = { root: obj2, body: { flex: 1 }, bottomStack: { position: "absolute", left: 0, right: 0, bottom: 0 }, heading: obj3, searchClip: { overflow: "hidden" }, searchContent: obj4, hero: obj5, section: obj6, collapsibleSection: { paddingBottom: rect.bottom, marginBottom: -rect.bottom }, sectionTitle: obj7, rows: obj8, showMore: obj9, showMorePressed: obj10, showMoreIcon: obj11, showMoreLabel: { flexShrink: 1 }, listState: obj12, noAccess: obj13, noAccessButton: { alignSelf: "flex-start" }, error: obj14, headerActions: obj15, composerAccessory: { flex: 1, flexDirection: "row", justifyContent: "flex-end" } };
obj2 = { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
createStyles = createStyles.createStyles;
obj3 = { marginBottom: nativeDefault.space.PX_8 };
obj4 = { paddingTop: nativeDefault.space.PX_16 };
obj5 = { paddingHorizontal: nativeDefault.space.PX_8 };
obj6 = { gap: nativeDefault.space.PX_8 };
obj7 = { paddingHorizontal: nativeDefault.space.PX_8 };
obj8 = { gap: nativeDefault.space.PX_4 };
obj9 = { flexDirection: "row", alignItems: "center", minHeight: nativeDefault.space.PX_24, gap: nativeDefault.space.PX_12, paddingHorizontal: nativeDefault.space.PX_8, borderRadius: nativeDefault.radii.md };
obj10 = { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_MUTED };
obj11 = { width: nativeDefault.space.PX_40, alignItems: "center" };
obj12 = { alignItems: "center", gap: nativeDefault.space.PX_12, paddingVertical: nativeDefault.space.PX_24 };
obj13 = { gap: nativeDefault.space.PX_12, paddingHorizontal: nativeDefault.space.PX_8 };
obj14 = { paddingHorizontal: nativeDefault.space.PX_16, paddingBottom: nativeDefault.space.PX_8 };
obj15 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
let closure_16 = createStyles(obj);
createStyles = createStyles_mod;
let closure_17 = createStyles.createStyles((marginTop, height, bottom, arg3) => {
  let obj2;
  let rect1;
  let sum;
  const obj = { scroll: { flex: 1, marginTop }, scrollDivider: rect, listContent: obj2, scrimSpacer: { height }, disclaimer: rect1 };
  rect = { position: "absolute", top: marginTop, left: 0, right: 0, height: 1, backgroundColor: nativeDefault.colors.BORDER_SUBTLE };
  obj2 = { paddingTop: nativeDefault.space.PX_24, paddingHorizontal: nativeDefault.space.PX_16, paddingBottom: sum + nativeDefault.space.PX_24, gap: nativeDefault.space.PX_32 };
  sum = height + arg3 + bottom;
  rect1 = { position: "absolute", left: 0, right: 0, bottom, paddingHorizontal: nativeDefault.space.PX_16, textAlign: "center" };
  return obj;
});
let closure_18 = { code: "(function ConjureProjectListTsx1(){let[progress,contentHeight]=this.__closure;const phase=progress.get()*2;return{height:Math.min(phase,1)*contentHeight.get(),opacity:Math.max(phase-1,0)};})" };
let closure_22 = { code: "(function ConjureProjectListTsx2(){let[keyboardHeight]=this.__closure;return{paddingBottom:keyboardHeight.get()};})" };
let closure_23 = { code: "(function ConjureProjectListTsx3(){let[keyboardHeight,bottomInset,disclaimerHeight]=this.__closure;return{paddingBottom:Math.max(keyboardHeight.get(),bottomInset+disclaimerHeight)};})" };
let closure_24 = { code: "(function ConjureProjectListTsx4(){let[dividerOpacity]=this.__closure;return{opacity:dividerOpacity.get()};})" };
let result = size.fileFinishedImporting("modules/conjure/projects/native/ConjureProjectList.tsx");

export default function ConjureProjectList(guildId) {
  let Button2;
  let Text2;
  let _undefined;
  let _undefined2;
  let c1;
  let c4;
  let closure_2;
  let createError;
  let handleSend;
  let intl;
  let intl10;
  let intl11;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let intl7;
  let intl8;
  let intl9;
  let items23;
  let items24;
  let items25;
  let items26;
  let items27;
  let items28;
  let items30;
  let items31;
  let items32;
  let items33;
  let items34;
  let items35;
  let items36;
  let items37;
  let obj10;
  let obj19;
  let obj31;
  let obj37;
  let obj38;
  let obj6;
  let sending;
  let tmp18;
  let tmp22;
  let tmp23;
  let tmp25;
  let tmp26;
  let tmp27;
  let tmp28;
  let tmp36;
  let tmp37;
  let tmp6;
  let tmp60;
  let tmp61;
  let tmp74Result;
  let tmp74Result2;
  let tmp81Result2;
  let tmp93;
  let tmp9Result4;
  let tmpResult20;
  guildId = guildId.guildId;
  importDefault = undefined;
  dependencyMap = undefined;
  _asyncToGenerator = undefined;
  _slicedToArray = undefined;
  navigation = undefined;
  let participating;
  let shared;
  let ref;
  let sharedValue;
  let open;
  let closure_11;
  let ref1;
  let first1;
  let closure_14;
  let callback3;
  closure_16 = undefined;
  let callback6;
  let memo2;
  let first2;
  let onChange;
  let ref2;
  let first3;
  closure_23 = undefined;
  sending = undefined;
  let callback11;
  let callback13;
  let tmp = guildId;
  let tmp2 = dependencyMap;
  let obj = guildId(6962);
  const headerHeight = obj.useHeaderHeight();
  let obj2 = navigation;
  let tmp4 = _slicedToArray;
  [tmp6, c1] = _slicedToArray(navigation.useState(0), 2);
  const tmp5 = _slicedToArray(navigation.useState(0), 2);
  const callback = navigation.useCallback((nativeEvent) => _undefined(nativeEvent.nativeEvent.layout.height), []);
  const tmp8 = closure_16();
  dependencyMap = tmp8;
  let tmp9 = importDefault;
  const tmp10 = useIsUsingClientThemeDefault();
  let obj3 = guildId(5822);
  const token = obj3.useToken(nativeDefault.colors.BACKGROUND_BASE_LOWEST);
  let obj4 = guildId(5475);
  let gradientValue = obj4.useGradientValue(guildId(5475).GradientPercentage.END);
  if (gradientValue == null) {
    gradientValue = token;
  }
  const bottom = useSafeAreaInsetsDefault().bottom;
  let bound = bottom;
  const tmpResult = tmp(1382);
  if (tmpResult.isIOS()) {
    const _Math = Math;
    bound = Math.max(0, bottom - nativeDefault.space.PX_12);
  }
  const isConjureEligibleGuild = tmp(19653).isConjureEligibleGuild;
  tmp(19653);
  const tmpResult12 = tmp(19272);
  let result = isConjureEligibleGuild(tmpResult12.useConjureEligibleGuilds("ConjureProjectList"), guildId);
  _asyncToGenerator = result;
  [tmp18, c4] = tmp4(obj2.useState(0), 2);
  let num = 0;
  tmp4(obj2.useState(0), 2);
  const callback1 = obj2.useCallback((nativeEvent) => _undefined2(nativeEvent.nativeEvent.layout.height), []);
  if (result) {
    num = tmp18;
  }
  const tmp20 = callback6(headerHeight, tmp6, bound, num);
  const tmp21 = useAnimatedKeyboardHeightDefault();
  let items = [first3, tmp21];
  let c0;
  [tmp22, tmp23] = items;
  const tmpResult13 = tmp(1660);
  class ConjureProjectListTsx2 {
    constructor() {
      const obj = { paddingBottom: _undefined.get() };
      return obj;
    }
  }
  const items1 = [tmp23];
  ConjureProjectListTsx2.__closure = items1;
  ConjureProjectListTsx2.__workletHash = 5625378693885;
  ConjureProjectListTsx2.__initData = tmp22;
  const animatedStyle = tmpResult13.useAnimatedStyle(ConjureProjectListTsx2);
  const items2 = [closure_23, tmp21, bound, num];
  c0 = undefined;
  importDefault = undefined;
  let c2;
  [tmp25, tmp26, tmp27, tmp28] = items2;
  const tmpResult14 = tmp(1660);
  class ConjureProjectListTsx3 {
    constructor() {
      const obj = { paddingBottom: Math.max(_undefined.get(), c1 + c2) };
      return obj;
    }
  }
  const items3 = [tmp26, tmp27, tmp28];
  ConjureProjectListTsx3.__closure = items3;
  ConjureProjectListTsx3.__workletHash = 12965725992816;
  ConjureProjectListTsx3.__initData = tmp25;
  const animatedStyle1 = tmpResult14.useAnimatedStyle(ConjureProjectListTsx3);
  const tmpResult15 = tmp(1507);
  navigation = tmpResult15.useNavigation();
  const items4 = [closure_11];
  const items5 = [guildId];
  const tmpResult16 = tmp(504);
  const stateFromStores = tmpResult16.useStateFromStores(items4, () => {
    const guild = GuildStore.getGuild(guildId);
    let name;
    if (guild != null) {
      name = guild.name;
    }
    return name;
  }, items5);
  const tmp32 = useConjureServerProjectsDefault(guildId);
  participating = tmp32.participating;
  shared = tmp32.shared;
  const fetchState = tmp32.fetchState;
  ref = obj2.useRef(null);
  const tmpResult17 = tmp(1660);
  sharedValue = tmpResult17.useSharedValue(0);
  const items6 = [sharedValue];
  const callback2 = obj2.useCallback((nativeEvent) => {
    let num = 0;
    set = sharedValue.set;
    const withSpring = spring_spring.withSpring;
    spring_spring;
    if (nativeEvent.nativeEvent.contentOffset.y > 8) {
      num = 1;
    }
    const result = set(withSpring(num, springPresets.Reanimated3DefaultSpringConfig));
  }, items6);
  const items7 = [sending, sharedValue];
  c0 = undefined;
  [tmp36, tmp37] = items7;
  const tmpResult18 = tmp(1660);
  class ConjureProjectListTsx4 {
    constructor() {
      const obj = { opacity: _undefined.get() };
      return obj;
    }
  }
  const items8 = [tmp37];
  ConjureProjectListTsx4.__closure = items8;
  ConjureProjectListTsx4.__workletHash = 11400051640540;
  ConjureProjectListTsx4.__initData = tmp36;
  const animatedStyle2 = tmpResult18.useAnimatedStyle(ConjureProjectListTsx4);
  const tmp4Result6 = tmp4(obj2.useState(false), 2);
  open = tmp4Result6[0];
  closure_11 = tmp4Result6[1];
  ref1 = obj2.useRef(null);
  const tmp4Result7 = tmp4(obj2.useState(""), 2);
  first1 = tmp4Result7[0];
  closure_14 = tmp44;
  const items9 = [open];
  callback3 = obj2.useCallback(() => {
    const tmp = first;
    if (tmp) {
      const current3 = ref1.current;
      const tmp9 = ref1;
      if (current3 != null) {
        current3.blur();
      }
      const current4 = tmp9.current;
      if (current4 != null) {
        current4.setText("");
      }
      closure_14("");
      closure_11(false);
    } else {
      closure_11(true);
      const current = ref.current;
      if (current != null) {
        current.scrollTo({ y: 0 });
      }
      const current2 = ref1.current;
      if (current2 != null) {
        current2.focus();
      }
    }
  }, items9);
  const callback4 = obj2.useCallback(() => {
    const current = ref.current;
    let scrollToResult;
    if (current != null) {
      scrollToResult = current.scrollTo({ y: 0 });
    }
    return scrollToResult;
  }, []);
  const items10 = [first1];
  const items11 = [participating, first1];
  const callback5 = obj2.useCallback(() => {
    if ("" === first1.trim()) {
      closure_11(false);
    }
  }, items10);
  const memo = obj2.useMemo(() => {
    const obj = filterConjureProjectsByName;
    return obj.filterConjureProjectsByName(participating, first1);
  }, items11);
  const items12 = [shared, first1];
  const memo1 = obj2.useMemo(() => {
    const obj = filterConjureProjectsByName;
    return obj.filterConjureProjectsByName(shared, first1);
  }, items12);
  closure_16 = tmp48;
  const items13 = [guildId];
  callback6 = obj2.useCallback((id, project_list) => {
    let str = project_list;
    if (project_list === undefined) {
      str = "project_list";
    }
    const obj = conjureStandaloneScenes;
    const result = obj.pushServerProjectScreen(guildId, id, str);
  }, items13);
  const items14 = [callback6];
  const callback7 = obj2.useCallback((id) => callback6(id.id), items14);
  const items15 = [guildId, callback6];
  memo2 = obj2.useMemo(() => {
    const obj = conjureStandaloneScenes;
    return obj.projectOpener(guildId, (arg0) => callback6(arg0, "remix"));
  }, items15);
  const items16 = [navigation, callback6];
  const callback8 = obj2.useCallback((arg0) => {
    if (navigation.isFocused()) {
      callback6(arg0, "create");
    }
  }, items16);
  useConjureLandingModelCatalogDefault();
  const tmp4Result8 = tmp4(obj2.useState(null), 2);
  first2 = tmp4Result8[0];
  onChange = tmp4Result8[1];
  ({ sending, createError, handleSend } = useConjureNativeHomeCreateDefault({ guildId, modelSettings: first2, onCreated: callback8 }));
  useConjureNativeHomeCreateDefault({ guildId, modelSettings: first2, onCreated: callback8 });
  ref2 = obj2.useRef(null);
  const callback9 = obj2.useCallback(() => {
    const current = ref2.current;
    let blurResult;
    if (current != null) {
      blurResult = current.blur();
    }
    return blurResult;
  }, []);
  [tmp60, tmp61] = tmp4(obj2.useState(false), 2);
  tmp4(obj2.useState(false), 2);
  const callback10 = obj2.useCallback((arg0) => {
    const current = ref2.current;
    let replaceTextResult;
    if (current != null) {
      replaceTextResult = current.replaceText(arg0);
    }
    return replaceTextResult;
  }, []);
  const memo3 = obj2.useMemo(() => {
    const obj = guildId(closure_2[38]);
    const result = obj.conjureHomeCarouselEntries();
    return result.slice(0, guildId(closure_2[39]).CONJURE_FEATURED_PROJECT_COUNT);
  }, []);
  const items17 = [open];
  const tmpResult19 = tmp(504);
  const stateFromStores1 = tmpResult19.useStateFromStores(items17, () => first.isConnected());
  const tmp4Result10 = tmp4(obj2.useState(false), 2);
  first3 = tmp4Result10[0];
  closure_23 = tmp4Result10[1];
  if (!sending) {
    sending = first3;
  }
  const items18 = [sending, guildId, first2, navigation, callback6];
  callback11 = obj2.useCallback(_asyncToGenerator(async (arg0, value) => {
    let closure_1;
    if (c3 === 2) {
      c3 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        let closure_0;
        c3 = 2;
        if (0 === c2) {
          if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_0 = undefined;
            const tmp25 = sending;
            if (!tmp25) {
              const obj4 = { guildId, modelSettings: first2, onImporting };
              c2 = 1;
              c3 = 1;
              const obj5 = { value: tmp(c2[40])(obj4), done: false };
              return obj5;
            }
          }
        } else if (arg0 === 1) {
          c3 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          closure_0 = value;
          const isFocusedResult = null != closure_0 && closure_129_5.isFocused();
          if (isFocusedResult) {
            closure_129_17(closure_0, "create");
          }
        }
        c3 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      } catch (tmp21) {
        c3 = 3;
        throw tmp21;
      }
    }
  }), items18);
  const items19 = [first2];
  const items20 = [guildId, memo2];
  const callback12 = obj2.useCallback(() => {
    let ConjureEffortPickerSheet;
    let obj2;
    let tmp4;
    const tmp3 = ActionSheetActionCreators;
    const showActionSheet = tmp3.showActionSheet;
    let CONJURE_DEFAULT_TIER_SETTINGS = first2;
    const obj = { key: ConjureEffortPicker.CONJURE_EFFORT_PICKER_SHEET_KEY, content: tmp4(ConjureEffortPickerSheet, obj2) };
    ConjureEffortPickerSheet = ConjureEffortPicker.ConjureEffortPickerSheet;
    tmp4 = authStore2;
    if (first2 == null) {
      CONJURE_DEFAULT_TIER_SETTINGS = ConjureLandingModelChoices.CONJURE_DEFAULT_TIER_SETTINGS;
    }
    obj2 = { initialSettings: CONJURE_DEFAULT_TIER_SETTINGS, onChange };
    showActionSheet(obj);
  }, items19);
  callback13 = obj2.useCallback((project) => {
    let obj2;
    const tmp = ActionSheetActionCreators;
    const showActionSheet = tmp.showActionSheet;
    const obj = { key: ConjureRemixSheet.CONJURE_REMIX_SHEET_KEY, content: authStore2(ConjureRemixSheetDefault, obj2) };
    obj2 = { project, currentGuildId: guildId, onRemixed: memo2 };
    showActionSheet(obj);
  }, items20);
  const items21 = [guildId, callback6, callback13];
  const callback14 = obj2.useCallback((project) => {
    let obj2;
    guildId = project;
    const tmp = guildId(closure_2[41]);
    const showActionSheet = tmp.showActionSheet;
    const obj = { key: guildId(closure_2[45]).CONJURE_PROJECT_MORE_SHEET_KEY, content: ref1(_undefined(closure_2[45]), obj2) };
    obj2 = {
      project,
      guildId,
      openChat() {
        return callback6(project.id);
      },
      onMakeCopy() {
        return callback13(project);
      }
    };
    showActionSheet(obj);
  }, items21);
  const items22 = [result, participating.length > 0 || shared.length > 0, first3, navigation, callback11, open, tmp8.headerActions, callback3];
  const effect = obj2.useEffect(() => {
    let expanded;
    let fn;
    let headerActions;
    let onPress;
    let onPress2;
    let tmp = navigation;
    const setOptions = navigation.setOptions;
    if (closure_16) {
      fn = () => {
        let FileUpIcon;
        let MagnifyingGlassIcon;
        let intl;
        let intl2;
        let items;
        let obj3;
        let obj4;
        let obj6;
        let tmp12;
        let tmp3 = null;
        const obj = { style: headerActions.headerActions, children: items };
        const tmp = first1;
        const tmp2 = sharedValue;
        if (closure_1_16) {
          const obj2 = { variant: "icon-only", icon: ref1(MagnifyingGlassIcon, obj3), onPress, accessibilityLabel: intl.string(c1(headerActions[14]).u0kEN9), accessibilityState: obj4 };
          const IconButton = guildId(headerActions[46]).IconButton;
          obj3 = { color: c1(headerActions[7]).colors.CONTROL_ICON_ONLY_ICON_DEFAULT };
          MagnifyingGlassIcon = guildId(headerActions[47]).MagnifyingGlassIcon;
          intl = guildId(headerActions[13]).intl;
          obj4 = { expanded };
          tmp3 = ref1(IconButton, obj2);
        }
        items = [tmp3, ];
        if (first3) {
          const obj5 = { variant: "icon-only", icon: ref1(FileUpIcon, obj6), onPress: onPress2, loading: first3, disabled: first3, accessibilityLabel: intl2.string(c1(headerActions[14])["p/k5i7"]) };
          const IconButton2 = guildId(headerActions[46]).IconButton;
          obj6 = { color: c1(headerActions[7]).colors.CONTROL_ICON_ONLY_ICON_DEFAULT };
          FileUpIcon = guildId(headerActions[48]).FileUpIcon;
          intl2 = guildId(headerActions[13]).intl;
          tmp12 = ref1(IconButton2, obj5);
        } else {
          tmp12 = null;
        }
        items[1] = tmp12;
        return tmp(tmp2, obj);
      };
    } else {
      let tmp2 = c3;
    }
    setOptions({ headerRight: fn });
  }, items22);
  if (participating.length > 0 || shared.length > 0) {
    if (0 === memo.length) {
      let tmp83Result;
      let tmp85;
      if (0 === memo1.length) {
        let obj5 = { style: tmp8.listState, children: ref1(Text2, obj6) };
        obj6 = { variant: "body-md/normal", color: "text-muted", children: intl3.string(_modDef4451.X37fkR) };
        Text2 = tmp(5831).Text;
        intl3 = tmp(1114).intl;
        tmp74Result2 = ref1(sharedValue, obj5);
      }
      const obj7 = { style: tmp8.root, children: items23 };
      if (tmp10) {
        tmp83Result = tmp83(ThemedGradientDefault, { absolute: true, mix: true });
        tmp85 = tmp83;
      } else {
        tmp83Result = tmp83(ConjureProjectListGradientDefault, {});
        tmp85 = tmp83;
      }
      items23 = [tmp83Result, , , , ];
      const obj8 = { style: items24, children: items30 };
      items24 = [tmp8.body, animatedStyle];
      const obj9 = { ref, style: null, contentContainerStyle: null, scrollIndicatorInsets: obj10, keyboardShouldPersistTaps: "handled", keyboardDismissMode: "on-drag", onScroll: callback2, scrollEventThrottle: 16, onScrollBeginDrag: callback9, children: items27 };
      ({ scroll: obj22.style, listContent: obj22.contentContainerStyle } = tmp20);
      obj10 = { bottom: tmp6 + num + bound };
      const obj11 = { style: tmp8.heading, children: items26 };
      const obj12 = { style: tmp8.hero, accessible: true, accessibilityRole: "header", children: items25 };
      const View = _modDef1660.View;
      const obj13 = { variant: "nitro-sm", color: "text-muted", children: intl4.string(_modDef4451["t5Ls6/"]) };
      const Text3 = tmp(5831).Text;
      intl4 = tmp(1114).intl;
      items25 = [tmp85(Text3, obj13), ];
      let tmp85Result = null;
      const tmp86 = shared;
      if (null != stateFromStores) {
        const obj14 = { variant: "nitro-sm", color: "text-default", lineClamp: 2, children: stateFromStores };
        tmp85Result = tmp85(tmp(5831).Text, obj14);
      }
      items25[1] = tmp85Result;
      items26 = [first1(sharedValue, obj12), ];
      let tmp85Result5 = null;
      if (participating.length > 0 || shared.length > 0) {
        const obj15 = { open, onChange: tmp4Result7[1], onBlur: callback5, ref: ref1 };
        tmp85Result5 = tmp85(first2, obj15);
      }
      items26[1] = tmp85Result5;
      items27 = [first1(sharedValue, obj11), , , , , ];
      let tmp81Result = null;
      if (!result) {
        tmp81Result = null;
        if (stateFromStores1) {
          const obj16 = { style: tmp8.noAccess, children: items28 };
          const obj17 = { variant: "body-md/normal", color: "text-default", children: intl5.string(_modDef4451["+aodaP"]) };
          const Text4 = tmp(5831).Text;
          intl5 = tmp(1114).intl;
          items28 = [tmp85(Text4, obj17), ];
          const obj18 = { style: tmp8.noAccessButton, children: tmp85(Button2, obj19) };
          obj19 = {
            variant: "primary",
            text: intl6.string(_modDef4451.q5uYqG),
            onPress() {
                      return _undefined(closure_2[54])(undefined, { focusComposer: true });
                    }
          };
          Button2 = tmp(5845).Button;
          intl6 = tmp(1114).intl;
          items28[1] = tmp85(sharedValue, obj18);
          tmp81Result = tmp81(tmp82, obj16);
        }
      }
      items27[1] = tmp81Result;
      const obj20 = { title: tmpResult20.conjureHomeYourProjectsTitle(guildId, stateFromStores), titleLineClamp: 1, projects: memo, onOpen: callback7, onMore: callback14, onShowLess: callback4 };
      tmpResult20 = tmp(19654);
      items27[2] = tmp85(ref2, obj20);
      const obj21 = { title: intl7.string(_modDef4451["0A2hXa"]), projects: memo1, onOpen: callback7, onMore: callback14, onShowLess: callback4 };
      intl7 = tmp(1114).intl;
      items27[3] = tmp85(ref2, obj21);
      items27[4] = tmp74Result2;
      const obj23 = { style: tmp8.section, children: null };
      const obj24 = { variant: "body-sm/medium", color: "text-subtle", accessibilityRole: "header", style: tmp8.sectionTitle, children: intl8.string(_modDef4451.sJEboV) };
      const Text5 = tmp(5831).Text;
      intl8 = tmp(1114).intl;
      const items29 = [tmp85(Text5, obj24), ];
      const obj25 = { inspirations: memo3, onCopyPrompt: tmp93 };
      tmp93 = undefined;
      const tmp9Result = ConjureHomeFeaturedProjectsDefault;
      if (result) {
        tmp93 = callback10;
      }
      items29[1] = tmp85(tmp9Result, obj25);
      class ConjureProjectListTsx2 {
        constructor() {
          const obj = { paddingBottom: _undefined.get() };
          return obj;
        }
      }
      items27[5] = first1(sharedValue, obj23);
      items30 = [first1(tmp86, obj9), ];
      const obj26 = { style: items31, pointerEvents: "none" };
      items31 = [tmp20.scrollDivider, animatedStyle2];
      items30[1] = tmp85(_modDef1660.View, obj26);
      items23[1] = first1(View, obj8);
      const obj27 = { style: items32, pointerEvents: "none", children: items33 };
      items32 = [tmp8.bottomStack, animatedStyle1];
      const View2 = _modDef1660.View;
      const obj28 = { scrimBase: null };
      class ConjureProjectListTsx3 {
        constructor() {
          const obj = { paddingBottom: Math.max(_undefined.get(), c1 + c2) };
          return obj;
        }
      }
      items33 = [tmp85(tmp(13391).ChatInputScrimGradient, obj28), ];
      const obj29 = { style: tmp20.scrimSpacer };
      items33[1] = tmp85(sharedValue, obj29);
      items23[2] = first1(View2, obj27);
      let tmp85Result6 = null;
      if (tmp60) {
        const obj30 = { style: ref.absoluteFill, entering: tmp(1660).FadeIn, exiting: tmp(1660).FadeOut, children: tmp85(tmp(5815).Backdrop, obj31) };
        const View3 = _modDef1660.View;
        obj31 = { onDismiss: callback9 };
        tmp85Result6 = tmp85(View3, obj30);
      }
      items23[3] = tmp85Result6;
      const obj32 = { style: items34, children: items36 };
      items34 = [tmp8.bottomStack, animatedStyle1];
      const obj33 = { onLayout: callback, children: tmp81Result2 };
      tmp81Result2 = null;
      const View4 = _modDef1660.View;
      if (result) {
        let tmp85Result7 = null;
        const tmp97 = closure_14;
        if (null != createError) {
          const obj34 = { variant: "body-sm/normal", color: "text-feedback-critical", style: tmp8.error, children: createError };
          tmp85Result7 = tmp85(tmp(5831).Text, obj34);
        }
        const obj35 = { children: items35 };
        items35 = [tmp85Result7, ];
        const obj36 = { projectId: tmp(19642).CONJURE_HOME_DRAFT_KEY, canSend: true, running: false, onSendFiles: handleSend, sending, ref: ref2, onFocusChange: tmp61, placeholder: intl9.string(_modDef4451.EuZPev), stackedAccessory: tmp85(sharedValue, obj37) };
        const tmp9Result3 = ConjureNativeComposerDefault;
        intl9 = tmp(1114).intl;
        obj37 = { style: tmp8.composerAccessory, children: tmp85(tmp9Result4, obj38) };
        obj38 = { IconComponent: tmp(17193).FiltersHorizontalIcon, onPress: callback12, disabled: sending, accessibilityLabel: intl10.string(_modDef4451["k2JN/p"]) };
        tmp9Result4 = ChatInputActionButtonDefault;
        intl10 = tmp(1114).intl;
        items35[1] = tmp85(tmp9Result3, obj36);
        tmp81Result2 = tmp81(tmp97, obj35);
      }
      items36 = [tmp85(sharedValue, obj33), ];
      let tmp85Result8 = null;
      if (result) {
        const obj39 = { variant: "footnote/normal", color: "text-muted", style: tmp20.disclaimer, onLayout: callback1, children: intl11.string(_modDef4451.hebdhA) };
        const Text6 = tmp(5831).Text;
        intl11 = tmp(1114).intl;
        tmp85Result8 = tmp85(Text6, obj39);
      }
      items36[1] = tmp85Result8;
      items23[4] = first1(View4, obj32);
      return first1(sharedValue, obj7);
    }
  }
  let tmp72 = tmp48;
  if (!tmp72) {
    let str = "success";
    tmp72 = "success" === fetchState;
  }
  tmp74Result2 = null;
  if (!tmp72) {
    const obj40 = { style: tmp8.listState, children: tmp74Result };
    const tmp75 = sharedValue;
    if ("error" === fetchState) {
      const obj41 = { children: items37 };
      const obj42 = { variant: "body-md/normal", color: "text-muted", children: intl.string(_modDef4451.DJAPMO) };
      const Text = tmp(5831).Text;
      intl = tmp(1114).intl;
      items37 = [ref1(Text, obj42), ];
      const obj43 = {
        variant: "secondary",
        size: "sm",
        text: intl2.string(_modDef4451["WFJ/vb"]),
        onPress() {
              const obj = ConjureActionCreators;
              return obj.listGuildProjects(guildId);
            }
      };
      const Button = tmp(5845).Button;
      intl2 = tmp(1114).intl;
      items37[1] = ref1(Button, obj43);
      tmp74Result = first1(closure_14, obj41);
    } else {
      tmp74Result = tmp74(tmp(6772).ActivityIndicator, {});
    }
    tmp74Result2 = tmp74(tmp75, obj40);
  }
};
