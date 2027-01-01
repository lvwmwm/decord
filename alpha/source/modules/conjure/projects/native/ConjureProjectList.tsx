// Module ID: 19944
// Function ID: 19945
// Name: ConjureProjectList
// Dependencies: [32, 19, 17, 5262, 21, 575, 5398, 1662, 5952, 6862, 7587, 1114, 4499, 11524, 11376, 5926, 19945, 19946, 7058, 9302, 5917, 5537, 1637, 1383, 504, 19071, 11372, 11371, 11363, 1509, 19947, 5937, 5943, 11557, 19632, 19931, 19939, 19948, 5835, 11022, 19651, 8274, 7589, 5940, 7990, 6868, 10820, 15220, 10768, 7039, 6131, 19950, 13912, 5910, 11393, 2]
// Exports: default

// Module 19944 (ConjureProjectList)
import nativeDefault from "native" /* 575 */;
import _modDef4499 from "module_4499" /* 4499 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5835 */;
import Text_Text from "Text/Text" /* 5926 */;
import spring_spring from "spring/spring" /* 5937 */;
import timing_timing from "timing/timing" /* 5952 */;
import ConjureActionCreators from "ConjureActionCreators" /* 7990 */;
import useIsUsingClientThemeDefault from "useIsUsingClientTheme" /* 9302 */;
import ConjureRemixSheet from "ConjureRemixSheet" /* 11022 */;
import filterConjureProjectsByName from "filterConjureProjectsByName" /* 11557 */;
import conjureStandaloneScenes from "conjureStandaloneScenes" /* 19632 */;
import useConjureCollapsedProjectsDefault from "useConjureCollapsedProjects" /* 19945 */;
import ConjureServerProjectRowDefault from "ConjureServerProjectRow" /* 19946 */;
import ConjureWorkVibeyardLinkSheet from "ConjureWorkVibeyardLinkSheet" /* 19948 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import GuildStore from "GuildStore" /* 5262 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

const ConjureRemixSheetDefault = ConjureRemixSheet;
let dependencyMap, importDefault, navigation, set;

let c10;
let closure_12;
let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let obj10;
let obj11;
let obj12;
let obj13;
let obj14;
let obj15;
let obj16;
let obj17;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let obj8;
let obj9;
let size;
let tmp2;
let tmp9;
let unpackModuleId;
const useSafeAreaInsetsDefault = tmp9(1637);
const _modDef1662 = tmp9(1662);
const springPresets = tmp2(5943);
const timingPresets = tmp2(6862);
const ThemedGradientDefault = tmp9(10820);
const useAnimatedKeyboardHeightDefault = tmp9(11363);
const ConjureHomePromptComposerDefault = tmp9(11393);
const ConjureProjectListGradientDefault = tmp9(15220);
const useConjureServerProjectsDefault = tmp9(19947);
const ConjureHomeFeaturedProjectsDefault = tmp9(19950);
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
  const tmp = closure_14();
  let tmp2 = open;
  const tmp4 = open(sharedValue1[7]);
  let num = 0;
  const useSharedValue = tmp4.useSharedValue;
  if (open) {
    num = 1;
  }
  sharedValue = useSharedValue(num);
  const tmp2Result = tmp2(sharedValue1[7]);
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
  const items2 = [closure_16, sharedValue, sharedValue1];
  let c0;
  let c1;
  [tmp9, tmp10, tmp11] = items2;
  const tmp2Result2 = tmp2(sharedValue1[7]);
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
  let obj = { style: items4, pointerEvents: str, accessibilityElementsHidden: !open, importantForAccessibility: str2, children: closure_10(closure_8, obj2) };
  items4 = [tmp.searchClip, animatedStyle];
  str = "none";
  const View = sharedValue(tmp3[7]).View;
  const tmp14 = sharedValue;
  if (open) {
    str = "auto";
  }
  str2 = "no-hide-descendants";
  if (open) {
    str2 = "auto";
  }
  obj2 = { style: tmp.searchContent, onLayout: callback, children: closure_10(SearchBar, obj3) };
  obj3 = { ref, size: "md", onChange, onBlur, accessibilityLabel: intl.string(tmp14(sharedValue1[12]).u0kEN9) };
  SearchBar = tmp2(tmp3[10]).SearchBar;
  intl = tmp2(tmp3[11]).intl;
  return closure_10(View, obj);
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
  const tmp = closure_14();
  let closure_0 = tmp;
  if (expanded) {
    ChevronSmallDownIcon = tmp2(11524).ChevronSmallUpIcon;
    tmp4 = tmp2;
  } else {
    ChevronSmallDownIcon = tmp2(11376).ChevronSmallDownIcon;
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
  const obj2 = { style: tmp.showMoreIcon, "aria-hidden": true, children: authStore(ChevronSmallDownIcon, obj3) };
  obj3 = { size: "sm", color: nativeDefault.colors.ICON_MUTED };
  items = [authStore(metroImportAll, obj2), ];
  const obj4 = { variant: "body-sm/medium", color: "text-muted", style: tmp.showMoreLabel, children: string(expanded ? tmp9["ErYwU+"] : tmp9.Im1k9X) };
  const Text = tmp4(5926).Text;
  const intl = tmp4(1114).intl;
  string = intl.string;
  tmp9 = _modDef4499;
  items[1] = authStore(Text, obj4);
  return unpackModuleId(hasOwnProperty, obj);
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
  const tmp = closure_14();
  const tmp3 = useConjureCollapsedProjectsDefault(projects);
  ({ visibleProjects, collapsible, expanded } = tmp3);
  const setExpanded = tmp3.setExpanded;
  let tmp9Result = null;
  if (0 !== projects.length) {
    const items = [tmp.section, ];
    let collapsibleSection = collapsible;
    const tmp9 = closure_11;
    if (collapsible) {
      collapsibleSection = tmp.collapsibleSection;
    }
    let obj = { style: items, children: items1 };
    items[1] = collapsibleSection;
    const obj2 = { variant: "body-sm/medium", color: "text-subtle", accessibilityRole: "header", accessibilityLabel: title, lineClamp: titleLineClamp, style: tmp.sectionTitle, children: title };
    items1 = [closure_10(Text_Text.Text, obj2), , ];
    const obj3 = {
      style: tmp.rows,
      children: visibleProjects.map((project) => {
          const obj = { project, onPress: require, onMore: importDefault };
          return authStore(ConjureServerProjectRowDefault, obj, project.id);
        })
    };
    items1[1] = closure_10(closure_8, obj3);
    let tmp5Result = null;
    const tmp5 = closure_10;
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
let _slicedToArray = _slicedToArray_mod;
({ Pressable: hasOwnProperty, ScrollView: metroRequire, StyleSheet: metroImportDefault, View: metroImportAll } = react_native);
({ jsx: c10, jsxs: unpackModuleId, Fragment: closure_12 } = Fragment);
let rect = { top: nativeDefault.space.PX_8, bottom: nativeDefault.space.PX_12 };
let createStyles = createStyles_mod;
let obj = { root: obj2, body: { flex: 1 }, bottomStack: { position: "absolute", left: 0, right: 0, bottom: 0 }, heading: obj3, searchClip: { overflow: "hidden" }, searchContent: obj4, hero: obj5, workHero: obj6, workAction: { alignSelf: "flex-start" }, workHeadingRow: obj7, workLogo: size, workHeadingText: obj8, workBrandLine: obj9, section: obj10, collapsibleSection: { paddingBottom: rect.bottom, marginBottom: -rect.bottom }, sectionTitle: obj11, rows: obj12, showMore: obj13, showMorePressed: obj14, showMoreIcon: obj15, showMoreLabel: { flexShrink: 1 }, listState: obj16, headerActions: obj17 };
obj2 = { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
createStyles = createStyles.createStyles;
obj3 = { marginBottom: nativeDefault.space.PX_8 };
obj4 = { paddingTop: nativeDefault.space.PX_16 };
obj5 = { paddingHorizontal: nativeDefault.space.PX_8, gap: nativeDefault.space.PX_8 };
obj6 = { paddingHorizontal: nativeDefault.space.PX_8, gap: nativeDefault.space.PX_12 };
obj7 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
size = { width: nativeDefault.space.PX_32, height: nativeDefault.space.PX_32, borderRadius: nativeDefault.radii.sm, backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_NOTIFICATION, alignItems: "center", justifyContent: "center" };
obj8 = { flex: 1, gap: nativeDefault.space.PX_4 };
obj9 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
obj10 = { gap: nativeDefault.space.PX_8 };
obj11 = { paddingHorizontal: nativeDefault.space.PX_8 };
obj12 = { gap: nativeDefault.space.PX_4 };
obj13 = { flexDirection: "row", alignItems: "center", minHeight: nativeDefault.space.PX_24, gap: nativeDefault.space.PX_12, paddingHorizontal: nativeDefault.space.PX_8, borderRadius: nativeDefault.radii.md };
obj14 = { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_MUTED };
obj15 = { width: nativeDefault.space.PX_40, alignItems: "center" };
obj16 = { alignItems: "center", gap: nativeDefault.space.PX_12, paddingVertical: nativeDefault.space.PX_24 };
obj17 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
let closure_14 = createStyles(obj);
createStyles = createStyles_mod;
let closure_15 = createStyles.createStyles((marginTop, height, bottom, arg3) => {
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
let closure_16 = { code: "(function ConjureProjectListTsx1(){let[progress,contentHeight]=this.__closure;const phase=progress.get()*2;return{height:Math.min(phase,1)*contentHeight.get(),opacity:Math.max(phase-1,0)};})" };
let closure_20 = { code: "(function ConjureProjectListTsx2(){let[keyboardHeight]=this.__closure;return{paddingBottom:keyboardHeight.get()};})" };
let closure_21 = { code: "(function ConjureProjectListTsx3(){let[keyboardHeight,bottomInset,disclaimerHeight]=this.__closure;return{paddingBottom:Math.max(keyboardHeight.get(),bottomInset+disclaimerHeight)};})" };
let closure_22 = { code: "(function ConjureProjectListTsx4(){let[dividerOpacity]=this.__closure;return{opacity:dividerOpacity.get()};})" };
size = size_mod;
let result = size.fileFinishedImporting("modules/conjure/projects/native/ConjureProjectList.tsx");

export default function ConjureProjectList(guildId) {
  let Button2;
  let ClydeIcon;
  let Text2;
  let _undefined;
  let _undefined2;
  let c1;
  let c3;
  let closure_2;
  let intl;
  let intl10;
  let intl12;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let intl7;
  let intl8;
  let intl9;
  let items21;
  let items22;
  let items23;
  let items24;
  let items25;
  let items29;
  let items30;
  let items31;
  let items32;
  let items33;
  let items34;
  let items35;
  let items38;
  let items39;
  let items40;
  let name;
  let obj11;
  let obj16;
  let obj24;
  let obj40;
  let obj6;
  let string;
  let tmp20;
  let tmp24;
  let tmp25;
  let tmp27;
  let tmp28;
  let tmp29;
  let tmp30;
  let tmp37;
  let tmp38;
  let tmp55;
  let tmp56;
  let tmp6;
  let tmp63;
  let tmp64;
  let tmp73Result;
  let tmp73Result2;
  let tmp85Result13;
  let tmp97;
  let tmp9Result6;
  let tmpResult20;
  guildId = guildId.guildId;
  importDefault = undefined;
  dependencyMap = undefined;
  _slicedToArray = undefined;
  navigation = undefined;
  let participating;
  let shared;
  let ref;
  let sharedValue;
  let open;
  let closure_10;
  let ref1;
  let first1;
  let closure_13;
  let callback3;
  closure_15 = undefined;
  let callback6;
  let memo2;
  let callback8;
  let first2;
  let ref2;
  let callback12;
  let tmp = guildId;
  let tmp2 = dependencyMap;
  let obj = guildId(7058);
  const headerHeight = obj.useHeaderHeight();
  let obj2 = navigation;
  const tmp4 = _slicedToArray;
  [tmp6, c1] = _slicedToArray(navigation.useState(0), 2);
  const tmp5 = _slicedToArray(navigation.useState(0), 2);
  const callback = navigation.useCallback((nativeEvent) => _undefined(nativeEvent.nativeEvent.layout.height), []);
  const tmp8 = callback3();
  dependencyMap = tmp8;
  let tmp9 = importDefault;
  const tmp10 = useIsUsingClientThemeDefault();
  let obj3 = guildId(5917);
  const token = obj3.useToken(nativeDefault.colors.BACKGROUND_BASE_LOWEST);
  const obj4 = guildId(5537);
  let gradientValue = obj4.useGradientValue(guildId(5537).GradientPercentage.END);
  if (gradientValue == null) {
    gradientValue = token;
  }
  const bottom = useSafeAreaInsetsDefault().bottom;
  let bound = bottom;
  const tmpResult = tmp(1383);
  if (tmpResult.isIOS()) {
    const _Math = Math;
    bound = Math.max(0, bottom - nativeDefault.space.PX_12);
  }
  const items = [open];
  const items1 = [guildId];
  const tmpResult11 = tmp(504);
  const stateFromStores = tmpResult11.useStateFromStores(items, () => GuildStore.getGuild(guildId), items1);
  if (stateFromStores != null) {
    name = stateFromStores.name;
  }
  let result = null != stateFromStores;
  if (result) {
    const tmpResult12 = tmp(19071);
    result = tmpResult12.isConjureStaffOnlyServer(stateFromStores);
  }
  const isConjureEligibleGuild = tmp(11372).isConjureEligibleGuild;
  tmp(11372);
  const tmpResult14 = tmp(11371);
  const result1 = isConjureEligibleGuild(tmpResult14.useConjureEligibleGuilds("ConjureProjectList"), guildId);
  [tmp20, c3] = tmp4(obj2.useState(0), 2);
  let num = 0;
  tmp4(obj2.useState(0), 2);
  const callback1 = obj2.useCallback((nativeEvent) => _undefined2(nativeEvent.nativeEvent.layout.height), []);
  if (result1) {
    num = 0;
    if (!result) {
      num = tmp20;
    }
  }
  const tmp22 = closure_15(headerHeight, tmp6, bound, num);
  const tmp23 = useAnimatedKeyboardHeightDefault();
  const items2 = [ref2, tmp23];
  let c0;
  [tmp24, tmp25] = items2;
  const tmpResult15 = tmp(1662);
  class ConjureProjectListTsx2 {
    constructor() {
      const obj = { paddingBottom: _undefined.get() };
      return obj;
    }
  }
  const items3 = [tmp25];
  ConjureProjectListTsx2.__closure = items3;
  ConjureProjectListTsx2.__workletHash = 5625378693885;
  ConjureProjectListTsx2.__initData = tmp24;
  const animatedStyle = tmpResult15.useAnimatedStyle(ConjureProjectListTsx2);
  const items4 = [callback12, tmp23, bound, num];
  c0 = undefined;
  importDefault = undefined;
  let c2;
  [tmp27, tmp28, tmp29, tmp30] = items4;
  const tmpResult16 = tmp(1662);
  class ConjureProjectListTsx3 {
    constructor() {
      const obj = { paddingBottom: Math.max(_undefined.get(), c1 + c2) };
      return obj;
    }
  }
  const items5 = [tmp28, tmp29, tmp30];
  ConjureProjectListTsx3.__closure = items5;
  ConjureProjectListTsx3.__workletHash = 12965725992816;
  ConjureProjectListTsx3.__initData = tmp27;
  const animatedStyle1 = tmpResult16.useAnimatedStyle(ConjureProjectListTsx3);
  const tmpResult17 = tmp(1509);
  navigation = tmpResult17.useNavigation();
  const tmp33 = useConjureServerProjectsDefault(guildId);
  participating = tmp33.participating;
  shared = tmp33.shared;
  const fetchState = tmp33.fetchState;
  ref = obj2.useRef(null);
  const tmpResult18 = tmp(1662);
  sharedValue = tmpResult18.useSharedValue(0);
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
  const items7 = [closure_22, sharedValue];
  c0 = undefined;
  [tmp37, tmp38] = items7;
  const tmpResult19 = tmp(1662);
  class ConjureProjectListTsx4 {
    constructor() {
      const obj = { opacity: _undefined.get() };
      return obj;
    }
  }
  const items8 = [tmp38];
  ConjureProjectListTsx4.__closure = items8;
  ConjureProjectListTsx4.__workletHash = 11400051640540;
  ConjureProjectListTsx4.__initData = tmp37;
  const animatedStyle2 = tmpResult19.useAnimatedStyle(ConjureProjectListTsx4);
  const tmp4Result6 = tmp4(obj2.useState(false), 2);
  open = tmp4Result6[0];
  closure_10 = tmp4Result6[1];
  ref1 = obj2.useRef(null);
  const tmp4Result7 = tmp4(obj2.useState(""), 2);
  first1 = tmp4Result7[0];
  closure_13 = tmp45;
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
      closure_13("");
      closure_10(false);
    } else {
      closure_10(true);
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
      closure_10(false);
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
  closure_15 = tmp49;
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
  const items16 = [navigation];
  callback8 = obj2.useCallback((projectId) => {
    const arr = navigation;
    if (navigation.isFocused()) {
      const obj = { projectId, entryPoint: "create" };
      arr.push(conjureStandaloneScenes.ConjureScreenScenes.CHAT, obj);
    }
  }, items16);
  [tmp55, tmp56] = tmp4(obj2.useState(null), 2);
  tmp4(obj2.useState(null), 2);
  const tmp4Result9 = tmp4(obj2.useState(false), 2);
  first2 = tmp4Result9[0];
  const tmp59 = tmp4Result9[1];
  ref2 = obj2.useRef(null);
  const callback9 = obj2.useCallback(() => {
    const current = ref2.current;
    let blurResult;
    if (current != null) {
      blurResult = current.blur();
    }
    return blurResult;
  }, []);
  [tmp63, tmp64] = tmp4(obj2.useState(false), 2);
  tmp4(obj2.useState(false), 2);
  const callback10 = obj2.useCallback((arg0) => {
    const current = ref2.current;
    let replaceTextResult;
    if (current != null) {
      replaceTextResult = current.replaceText(arg0);
    }
    return replaceTextResult;
  }, []);
  const items17 = [guildId, callback8, first2];
  const memo3 = obj2.useMemo(() => {
    const obj = guildId(closure_2[35]);
    const result = obj.conjureHomeCarouselEntries();
    return result.slice(0, guildId(closure_2[36]).CONJURE_FEATURED_PROJECT_COUNT);
  }, []);
  const items18 = [guildId, memo2];
  const callback11 = obj2.useCallback(() => {
    const tmp = first2;
    if (!tmp) {
      const obj2 = { guildId, onOpenProject: callback8 };
      const obj = ConjureWorkVibeyardLinkSheet;
      const result = obj.showConjureWorkVibeyardLinkSheet(obj2);
    }
  }, items17);
  callback12 = obj2.useCallback((project) => {
    let obj2;
    const tmp = ActionSheetActionCreators;
    const showActionSheet = tmp.showActionSheet;
    const obj = { key: ConjureRemixSheet.CONJURE_REMIX_SHEET_KEY, content: authStore(ConjureRemixSheetDefault, obj2) };
    obj2 = { project, currentGuildId: guildId, onRemixed: memo2 };
    showActionSheet(obj);
  }, items18);
  const items19 = [guildId, callback6, callback12];
  const callback13 = obj2.useCallback((project) => {
    let obj2;
    guildId = project;
    const tmp = guildId(closure_2[38]);
    const showActionSheet = tmp.showActionSheet;
    const obj = { key: guildId(closure_2[40]).CONJURE_PROJECT_MORE_SHEET_KEY, content: closure_10(_undefined(closure_2[40]), obj2) };
    obj2 = {
      project,
      guildId,
      openChat() {
        return callback6(project.id);
      },
      onMakeCopy() {
        return callback12(project);
      }
    };
    showActionSheet(obj);
  }, items19);
  const items20 = [participating.length > 0 || shared.length > 0, navigation, open, tmp8.headerActions, callback3];
  const effect = obj2.useEffect(() => {
    let expanded;
    let headerActions;
    let onPress;
    let fn;
    const setOptions = navigation.setOptions;
    if (closure_15) {
      fn = () => {
        let IconButton;
        let intl;
        let obj2;
        let obj3;
        const obj = { style: headerActions.headerActions, children: closure_10(IconButton, obj2) };
        obj2 = { variant: "icon-only", icon: c1(headerActions[42]), onPress, accessibilityLabel: intl.string(c1(headerActions[12]).u0kEN9), accessibilityState: obj3 };
        IconButton = guildId(headerActions[41]).IconButton;
        intl = guildId(headerActions[11]).intl;
        obj3 = { expanded };
        return closure_10(sharedValue, obj);
      };
    }
    setOptions({ headerRight: fn });
  }, items20);
  if (participating.length > 0 || shared.length > 0) {
    if (0 === memo.length) {
      let tmp82Result;
      let tmp85;
      let tmp89;
      if (0 === memo1.length) {
        const obj5 = { style: tmp8.listState, children: closure_10(Text2, obj6) };
        obj6 = { variant: "body-md/normal", color: "text-muted", children: intl3.string(_modDef4499.X37fkR) };
        Text2 = tmp(5926).Text;
        intl3 = tmp(1114).intl;
        tmp73Result2 = closure_10(sharedValue, obj5);
      }
      const obj7 = { style: tmp8.root, children: items21 };
      if (tmp10) {
        tmp82Result = tmp82(ThemedGradientDefault, { absolute: true, mix: true });
        tmp85 = tmp82;
      } else {
        let str3 = "default";
        const tmp9Result = ConjureProjectListGradientDefault;
        if (result) {
          str3 = "work";
        }
        const obj8 = { variant: str3 };
        tmp82Result = tmp82(tmp9Result, obj8);
        tmp85 = tmp82;
      }
      items21 = [tmp82Result, , , , ];
      const obj9 = { style: items22, children: items32 };
      items22 = [tmp8.body, animatedStyle];
      const obj10 = { ref, style: null, contentContainerStyle: null, scrollIndicatorInsets: obj11, keyboardShouldPersistTaps: "handled", keyboardDismissMode: "on-drag", onScroll: callback2, scrollEventThrottle: 16, onScrollBeginDrag: callback9, children: items30 };
      ({ scroll: obj23.style, listContent: obj23.contentContainerStyle } = tmp22);
      const obj13 = { style: null, children: null };
      obj11 = { bottom: tmp6 + num + bound };
      const obj12 = { style: tmp8.heading, children: items29 };
      const View = _modDef1662.View;
      const tmp86 = shared;
      if (result) {
        obj13.style = tmp8.workHero;
        const obj14 = { style: tmp8.workHeadingRow, accessible: true, accessibilityRole: "header", children: items23 };
        const obj15 = { style: tmp8.workLogo, children: tmp85(ClydeIcon, obj16) };
        obj16 = { size: "sm", color: nativeDefault.colors.ICON_OVERLAY_LIGHT, accessible: false };
        ClydeIcon = tmp(10768).ClydeIcon;
        items23 = [tmp85(sharedValue, obj15), ];
        const obj17 = { style: tmp8.workHeadingText, children: items25 };
        const obj18 = { style: tmp8.workBrandLine, children: items24 };
        const obj19 = { variant: "body-sm/semibold", color: "text-default", children: intl6.string(_modDef4499["4orqSc"]) };
        const Text5 = tmp(5926).Text;
        intl6 = tmp(1114).intl;
        items24 = [tmp85(Text5, obj19), tmp85(tmp(7039).Badge, { type: "beta", variant: "secondary" })];
        items25 = [ref1(sharedValue, obj18), ];
        let tmp85Result = null;
        if (null != name) {
          const obj20 = { variant: "body-xs/medium", color: "text-muted", lineClamp: 1, children: name };
          tmp85Result = tmp85(tmp(5926).Text, obj20);
        }
        items25[1] = tmp85Result;
        items23[1] = ref1(sharedValue, obj17);
        const items26 = [ref1(sharedValue, obj14), , ];
        const obj21 = { variant: "nitro-sm", color: "text-default", accessibilityRole: "header", children: intl7.string(_modDef4499["YTSE/0"]) };
        const Text6 = tmp(5926).Text;
        intl7 = tmp(1114).intl;
        items26[1] = tmp85(Text6, obj21);
        let tmp85Result8 = null;
        if (result1) {
          const obj22 = { style: tmp8.workAction, children: tmp85(Button2, obj24) };
          obj24 = { variant: "secondary", size: "sm", icon: tmp85(tmp(6131).LinkIcon, { size: "xs" }), text: intl8.string(_modDef4499.pUwtr2), disabled: first2, onPress: callback11 };
          Button2 = tmp(5940).Button;
          intl8 = tmp(1114).intl;
          tmp85Result8 = tmp85(tmp81, obj22);
        }
        items26[2] = tmp85Result8;
        obj13.children = items26;
        tmp89 = obj13;
      } else {
        obj13.style = tmp8.hero;
        const obj25 = { variant: "nitro-sm", color: "text-muted", children: intl4.string(_modDef4499["t5Ls6/"]) };
        const Text3 = tmp(5926).Text;
        intl4 = tmp(1114).intl;
        const items27 = [tmp85(Text3, obj25), ];
        let tmp85Result9 = null;
        if (null != name) {
          const obj26 = { variant: "nitro-sm", color: "text-default", lineClamp: 2, children: name };
          tmp85Result9 = tmp85(tmp(5926).Text, obj26);
        }
        const obj27 = { accessible: true, accessibilityRole: "header", children: items27 };
        items27[1] = tmp85Result9;
        const items28 = [ref1(sharedValue, obj27), ];
        let tmp85Result10 = null;
        if (!(participating.length > 0 || shared.length > 0)) {
          const obj28 = { variant: "body-sm/normal", color: "text-muted", children: intl5.string(_modDef4499.pSeyOn) };
          const Text4 = tmp(5926).Text;
          intl5 = tmp(1114).intl;
          tmp85Result10 = tmp85(Text4, obj28);
        }
        items28[1] = tmp85Result10;
        obj13.children = items28;
        tmp89 = obj13;
      }
      items29 = [ref1(sharedValue, tmp89), ];
      let tmp85Result11 = null;
      if (participating.length > 0 || shared.length > 0) {
        const obj29 = { open, onChange: tmp4Result7[1], onBlur: callback5, ref: ref1 };
        tmp85Result11 = tmp85(memo2, obj29);
      }
      items29[1] = tmp85Result11;
      items30 = [ref1(sharedValue, obj12), , , , ];
      const obj30 = { title: tmpResult20.conjureHomeYourProjectsTitle(guildId), titleLineClamp: 1, projects: memo, onOpen: callback7, onMore: callback13, onShowLess: callback4 };
      tmpResult20 = tmp(19947);
      items30[1] = tmp85(first2, obj30);
      const obj31 = { title: intl9.string(_modDef4499["0A2hXa"]), projects: memo1, onOpen: callback7, onMore: callback13, onShowLess: callback4 };
      intl9 = tmp(1114).intl;
      items30[2] = tmp85(first2, obj31);
      items30[3] = tmp73Result2;
      let tmp80Result = null;
      if (!result) {
        const obj32 = { style: tmp8.section, children: items31 };
        const obj33 = { variant: "body-sm/medium", color: "text-subtle", accessibilityRole: "header", style: tmp8.sectionTitle, children: intl10.string(_modDef4499.sJEboV) };
        const Text7 = tmp(5926).Text;
        intl10 = tmp(1114).intl;
        items31 = [tmp85(Text7, obj33), ];
        const obj34 = { inspirations: memo3, onCopyPrompt: tmp97 };
        tmp97 = undefined;
        const tmp9Result4 = ConjureHomeFeaturedProjectsDefault;
        if (result1) {
          tmp97 = callback10;
        }
        items31[1] = tmp85(tmp9Result4, obj34);
        tmp80Result = tmp80(tmp81, obj32);
      }
      items30[4] = tmp80Result;
      items32 = [ref1(tmp86, obj10), ];
      const obj35 = { style: items33, pointerEvents: "none" };
      items33 = [tmp22.scrollDivider, animatedStyle2];
      items32[1] = tmp85(_modDef1662.View, obj35);
      items21[1] = ref1(View, obj9);
      const obj36 = { style: items34, pointerEvents: "none", children: items35 };
      items34 = [tmp8.bottomStack, animatedStyle1];
      const View2 = _modDef1662.View;
      const obj37 = { scrimBase: gradientValue };
      items35 = [tmp85(tmp(13912).ChatInputScrimGradient, obj37), ];
      const obj38 = { style: tmp22.scrimSpacer };
      items35[1] = tmp85(sharedValue, obj38);
      items21[2] = ref1(View2, obj36);
      let tmp85Result12 = null;
      if (result1) {
        tmp85Result12 = null;
        if (tmp63) {
          const obj39 = { style: ref.absoluteFill, entering: tmp(1662).FadeIn, exiting: tmp(1662).FadeOut, children: tmp85(tmp(5910).Backdrop, obj40) };
          const View3 = _modDef1662.View;
          obj40 = { onDismiss: callback9 };
          tmp85Result12 = tmp85(View3, obj39);
        }
      }
      items21[3] = tmp85Result12;
      const items36 = [tmp8.bottomStack, animatedStyle1];
      const obj41 = { style: null, children: items39 };
      class ConjureProjectListTsx2 {
        constructor() {
          const obj = { paddingBottom: _undefined.get() };
          return obj;
        }
      }
      const obj42 = { onLayout: callback, children: tmp85Result13 };
      tmp85Result13 = null;
      const View4 = _modDef1662.View;
      if (result1) {
        const obj43 = { target: guildId, guilds: items38, modelSettings: tmp55, onChangeModelSettings: tmp56, onCreated: callback8, onSendingChange: tmp59, composerReady: result1, ref: ref2, onFocusChange: tmp64, placeholder: string(result ? tmp9Result6.KIRJEJ : tmp9Result6.EuZPev) };
        const tmp9Result5 = ConjureHomePromptComposerDefault;
        if (null != stateFromStores) {
          const items37 = [stateFromStores];
          items38 = items37;
        } else {
          items38 = [];
        }
        const intl11 = tmp(1114).intl;
        string = intl11.string;
        tmp9Result6 = _modDef4499;
        tmp85Result13 = tmp85(tmp9Result5, obj43);
      }
      items39 = [tmp85(sharedValue, obj42), ];
      let tmp85Result14 = null;
      if (result1) {
        tmp85Result14 = null;
        if (!result) {
          const obj44 = { variant: "footnote/normal", color: "text-muted", style: tmp22.disclaimer, onLayout: callback1, children: intl12.string(_modDef4499.hebdhA) };
          const Text8 = tmp(5926).Text;
          intl12 = tmp(1114).intl;
          tmp85Result14 = tmp85(Text8, obj44);
        }
      }
      items39[1] = tmp85Result14;
      items21[4] = ref1(View4, obj41);
      return ref1(sharedValue, obj7);
    }
  }
  let tmp71 = tmp49;
  if (!tmp71) {
    let str = "success";
    tmp71 = "success" === fetchState;
  }
  tmp73Result2 = null;
  if (!tmp71) {
    const obj45 = { style: tmp8.listState, children: tmp73Result };
    const tmp74 = sharedValue;
    if ("error" === fetchState) {
      const obj46 = { children: items40 };
      const obj47 = { variant: "body-md/normal", color: "text-muted", children: intl.string(_modDef4499.DJAPMO) };
      const Text = tmp(5926).Text;
      intl = tmp(1114).intl;
      items40 = [closure_10(Text, obj47), ];
      const obj48 = {
        variant: "secondary",
        size: "sm",
        text: intl2.string(_modDef4499["WFJ/vb"]),
        onPress() {
              const obj = ConjureActionCreators;
              return obj.listGuildProjects(guildId);
            }
      };
      const Button = tmp(5940).Button;
      intl2 = tmp(1114).intl;
      items40[1] = closure_10(Button, obj48);
      tmp73Result = ref1(first1, obj46);
    } else {
      tmp73Result = tmp73(tmp(6868).ActivityIndicator, {});
    }
    tmp73Result2 = tmp73(tmp74, obj45);
  }
};
