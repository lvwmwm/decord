// Module ID: 19899
// Function ID: 19900
// Name: ConjureProjectList
// Dependencies: [5, 32, 19, 17, 5262, 21, 575, 5398, 1662, 5952, 6862, 7587, 1114, 4499, 14449, 13500, 5926, 19900, 19901, 7058, 9303, 5917, 5537, 1637, 1383, 504, 18984, 19902, 18985, 19548, 1509, 19903, 5937, 5943, 15106, 19555, 11318, 19894, 19883, 19891, 19904, 19906, 5835, 11314, 11319, 11022, 19583, 8276, 7588, 12999, 5940, 7987, 6868, 10820, 19908, 10768, 7039, 6131, 19909, 13794, 5910, 19871, 19540, 13767, 17597, 2]
// Exports: default

// Module 19899 (ConjureProjectList)
import nativeDefault from "native" /* 575 */;
import _modDef4499 from "module_4499" /* 4499 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5835 */;
import Text_Text from "Text/Text" /* 5926 */;
import spring_spring from "spring/spring" /* 5937 */;
import timing_timing from "timing/timing" /* 5952 */;
import ConjureActionCreators from "ConjureActionCreators" /* 7987 */;
import useIsUsingClientThemeDefault from "useIsUsingClientTheme" /* 9303 */;
import ConjureRemixSheet from "ConjureRemixSheet" /* 11022 */;
import ConjureEffortPicker from "ConjureEffortPicker" /* 11314 */;
import filterConjureProjectsByName from "filterConjureProjectsByName" /* 15106 */;
import conjureStandaloneScenes from "conjureStandaloneScenes" /* 19555 */;
import useConjureCollapsedProjectsDefault from "useConjureCollapsedProjects" /* 19900 */;
import ConjureServerProjectRowDefault from "ConjureServerProjectRow" /* 19901 */;
import ConjureWorkVibeyardLinkSheet from "ConjureWorkVibeyardLinkSheet" /* 19906 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import GuildStore from "GuildStore" /* 5262 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

const ConjureRemixSheetDefault = ConjureRemixSheet;
let c3, dependencyMap, importDefault, navigation, set;

let c9;
let closure_12;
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
let tmp;
let tmp2;
let tmp9;
let unpackModuleId;
const useSafeAreaInsetsDefault = tmp9(1637);
const _modDef1662 = tmp9(1662);
const springPresets = tmp2(5943);
const timingPresets = tmp2(6862);
const ThemedGradientDefault = tmp9(10820);
const useConjureLandingModelCatalogDefault = tmp9(11318);
const ConjureLandingModelChoices = tmp(11319);
const ChatInputActionButtonDefault = tmp9(13767);
const useAnimatedKeyboardHeightDefault = tmp9(19548);
const ConjureNativeComposerDefault = tmp9(19871);
const useConjureNativeHomeCreateDefault = tmp9(19894);
const useConjureServerProjectsDefault = tmp9(19903);
const ConjureProjectListGradientDefault = tmp9(19908);
const ConjureHomeFeaturedProjectsDefault = tmp9(19909);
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
  const tmp = closure_15();
  let tmp2 = open;
  const tmp4 = open(sharedValue1[8]);
  let num = 0;
  const useSharedValue = tmp4.useSharedValue;
  if (open) {
    num = 1;
  }
  sharedValue = useSharedValue(num);
  const tmp2Result = tmp2(sharedValue1[8]);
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
  const items2 = [closure_17, sharedValue, sharedValue1];
  let c0;
  let c1;
  [tmp9, tmp10, tmp11] = items2;
  const tmp2Result2 = tmp2(sharedValue1[8]);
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
  let obj = { style: items4, pointerEvents: str, accessibilityElementsHidden: !open, importantForAccessibility: str2, children: closure_11(closure_9, obj2) };
  items4 = [tmp.searchClip, animatedStyle];
  str = "none";
  const View = sharedValue(tmp3[8]).View;
  const tmp14 = sharedValue;
  if (open) {
    str = "auto";
  }
  str2 = "no-hide-descendants";
  if (open) {
    str2 = "auto";
  }
  obj2 = { style: tmp.searchContent, onLayout: callback, children: closure_11(SearchBar, obj3) };
  obj3 = { ref, size: "md", onChange, onBlur, accessibilityLabel: intl.string(tmp14(sharedValue1[13]).u0kEN9) };
  SearchBar = tmp2(tmp3[11]).SearchBar;
  intl = tmp2(tmp3[12]).intl;
  return closure_11(View, obj);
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
  const tmp = closure_15();
  let closure_0 = tmp;
  if (expanded) {
    ChevronSmallDownIcon = tmp2(14449).ChevronSmallUpIcon;
    tmp4 = tmp2;
  } else {
    ChevronSmallDownIcon = tmp2(13500).ChevronSmallDownIcon;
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
  const obj2 = { style: tmp.showMoreIcon, "aria-hidden": true, children: unpackModuleId(ChevronSmallDownIcon, obj3) };
  obj3 = { size: "sm", color: nativeDefault.colors.ICON_MUTED };
  items = [unpackModuleId(React4, obj2), ];
  const obj4 = { variant: "body-sm/medium", color: "text-muted", style: tmp.showMoreLabel, children: string(expanded ? tmp9["ErYwU+"] : tmp9.Im1k9X) };
  const Text = tmp4(5926).Text;
  const intl = tmp4(1114).intl;
  string = intl.string;
  tmp9 = _modDef4499;
  items[1] = unpackModuleId(Text, obj4);
  return authStore2(metroRequire, obj);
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
  const tmp = closure_15();
  const tmp3 = useConjureCollapsedProjectsDefault(projects);
  ({ visibleProjects, collapsible, expanded } = tmp3);
  const setExpanded = tmp3.setExpanded;
  let tmp9Result = null;
  if (0 !== projects.length) {
    const items = [tmp.section, ];
    let collapsibleSection = collapsible;
    const tmp9 = closure_12;
    if (collapsible) {
      collapsibleSection = tmp.collapsibleSection;
    }
    let obj = { style: items, children: items1 };
    items[1] = collapsibleSection;
    const obj2 = { variant: "body-sm/medium", color: "text-subtle", accessibilityRole: "header", accessibilityLabel: title, lineClamp: titleLineClamp, style: tmp.sectionTitle, children: title };
    items1 = [closure_11(Text_Text.Text, obj2), , ];
    const obj3 = {
      style: tmp.rows,
      children: visibleProjects.map((project) => {
          const obj = { project, onPress: require, onMore: importDefault };
          return unpackModuleId(ConjureServerProjectRowDefault, obj, project.id);
        })
    };
    items1[1] = closure_11(closure_9, obj3);
    let tmp5Result = null;
    const tmp5 = closure_11;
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
({ Pressable: metroRequire, ScrollView: metroImportDefault, StyleSheet: metroImportAll, View: c9 } = react_native);
({ jsx: unpackModuleId, jsxs: closure_12, Fragment: map1 } = Fragment);
let rect = { top: nativeDefault.space.PX_8, bottom: nativeDefault.space.PX_12 };
let createStyles = createStyles_mod;
let obj = { root: obj2, body: { flex: 1 }, bottomStack: { position: "absolute", left: 0, right: 0, bottom: 0 }, heading: obj3, searchClip: { overflow: "hidden" }, searchContent: obj4, hero: obj5, workHero: obj6, workAction: { alignSelf: "flex-start" }, workHeadingRow: obj7, workLogo: size, workHeadingText: obj8, workBrandLine: obj9, section: obj10, collapsibleSection: { paddingBottom: rect.bottom, marginBottom: -rect.bottom }, sectionTitle: obj11, rows: obj12, showMore: obj13, showMorePressed: obj14, showMoreIcon: obj15, showMoreLabel: { flexShrink: 1 }, listState: obj16, headerActions: obj17, composerAccessory: { flex: 1, flexDirection: "row", justifyContent: "flex-end" } };
obj2 = { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
createStyles = createStyles.createStyles;
obj3 = { marginBottom: nativeDefault.space.PX_8 };
obj4 = { paddingTop: nativeDefault.space.PX_16 };
obj5 = { paddingHorizontal: nativeDefault.space.PX_8 };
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
let closure_15 = createStyles(obj);
createStyles = createStyles_mod;
let closure_16 = createStyles.createStyles((marginTop, height, bottom, arg3) => {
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
let closure_17 = { code: "(function ConjureProjectListTsx1(){let[progress,contentHeight]=this.__closure;const phase=progress.get()*2;return{height:Math.min(phase,1)*contentHeight.get(),opacity:Math.max(phase-1,0)};})" };
let closure_21 = { code: "(function ConjureProjectListTsx2(){let[keyboardHeight]=this.__closure;return{paddingBottom:keyboardHeight.get()};})" };
let closure_22 = { code: "(function ConjureProjectListTsx3(){let[keyboardHeight,bottomInset,disclaimerHeight]=this.__closure;return{paddingBottom:Math.max(keyboardHeight.get(),bottomInset+disclaimerHeight)};})" };
let closure_23 = { code: "(function ConjureProjectListTsx4(){let[dividerOpacity]=this.__closure;return{opacity:dividerOpacity.get()};})" };
size = size_mod;
let result = size.fileFinishedImporting("modules/conjure/projects/native/ConjureProjectList.tsx");

export default function ConjureProjectList(guildId) {
  let Button2;
  let ClydeIcon;
  let Text2;
  let _undefined;
  let _undefined2;
  let c1;
  let c4;
  let closure_2;
  let handleSend;
  let intl;
  let intl11;
  let intl12;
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
  let items38;
  let name;
  let obj11;
  let obj16;
  let obj24;
  let obj40;
  let obj44;
  let obj45;
  let obj6;
  let sending;
  let string;
  let tmp100;
  let tmp20;
  let tmp24;
  let tmp25;
  let tmp27;
  let tmp28;
  let tmp29;
  let tmp30;
  let tmp37;
  let tmp38;
  let tmp6;
  let tmp63;
  let tmp64;
  let tmp77Result;
  let tmp77Result2;
  let tmp89Result11;
  let tmp9Result7;
  let tmp9Result8;
  let tmpResult20;
  guildId = guildId.guildId;
  importDefault = undefined;
  dependencyMap = undefined;
  let result1;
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
  let callback8;
  let first2;
  let onChange;
  let ref2;
  let first3;
  let closure_24;
  sending = undefined;
  let callback13;
  let callback16;
  let tmp = guildId;
  let tmp2 = dependencyMap;
  let obj = guildId(7058);
  const headerHeight = obj.useHeaderHeight();
  let obj2 = navigation;
  let tmp4 = _slicedToArray;
  [tmp6, c1] = _slicedToArray(navigation.useState(0), 2);
  const tmp5 = _slicedToArray(navigation.useState(0), 2);
  const callback = navigation.useCallback((nativeEvent) => _undefined(nativeEvent.nativeEvent.layout.height), []);
  const tmp8 = callback3();
  dependencyMap = tmp8;
  let tmp9 = importDefault;
  const tmp10 = useIsUsingClientThemeDefault();
  let obj3 = guildId(5917);
  const token = obj3.useToken(nativeDefault.colors.BACKGROUND_BASE_LOWEST);
  let obj4 = guildId(5537);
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
  let items = [open];
  const items1 = [guildId];
  const tmpResult11 = tmp(504);
  const stateFromStores = tmpResult11.useStateFromStores(items, () => GuildStore.getGuild(guildId), items1);
  if (stateFromStores != null) {
    name = stateFromStores.name;
  }
  let result = null != stateFromStores;
  if (result) {
    const tmpResult12 = tmp(18984);
    result = tmpResult12.isConjureStaffOnlyServer(stateFromStores);
  }
  const isConjureEligibleGuild = tmp(19902).isConjureEligibleGuild;
  tmp(19902);
  const tmpResult14 = tmp(18985);
  result1 = isConjureEligibleGuild(tmpResult14.useConjureEligibleGuilds("ConjureProjectList"), guildId);
  [tmp20, c4] = tmp4(obj2.useState(0), 2);
  let num = 0;
  tmp4(obj2.useState(0), 2);
  const callback1 = obj2.useCallback((nativeEvent) => _undefined2(nativeEvent.nativeEvent.layout.height), []);
  if (result1) {
    num = 0;
    if (!result) {
      num = tmp20;
    }
  }
  const tmp22 = closure_16(headerHeight, tmp6, bound, num);
  const tmp23 = useAnimatedKeyboardHeightDefault();
  const items2 = [onChange, tmp23];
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
  const items4 = [ref2, tmp23, bound, num];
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
  const items7 = [first3, sharedValue];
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
  closure_11 = tmp4Result6[1];
  ref1 = obj2.useRef(null);
  const tmp4Result7 = tmp4(obj2.useState(""), 2);
  first1 = tmp4Result7[0];
  closure_14 = tmp45;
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
  closure_16 = tmp49;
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
  useConjureLandingModelCatalogDefault();
  const tmp4Result8 = tmp4(obj2.useState(null), 2);
  first2 = tmp4Result8[0];
  onChange = tmp4Result8[1];
  ref2 = obj2.useRef(null);
  const callback9 = obj2.useCallback(() => {
    const current = ref2.current;
    let blurResult;
    if (current != null) {
      blurResult = current.blur();
    }
    return blurResult;
  }, []);
  const callback10 = obj2.useCallback(() => {
    const current = ref2.current;
    let clearResult;
    if (current != null) {
      clearResult = current.clear();
    }
    return clearResult;
  }, []);
  const callback11 = obj2.useCallback((arg0, arg1, arg2) => {
    let flag = null != ref2.current;
    if (flag) {
      const current = tmp.current;
      current.restore(arg0, arg1, arg2);
      flag = true;
    }
    return flag;
  }, []);
  ({ sending, handleSend } = useConjureNativeHomeCreateDefault({ guildId, modelSettings: first2, onCreated: callback8, onResetComposer: callback10, onRestoreComposer: callback11, composerReady: result1 }));
  useConjureNativeHomeCreateDefault({ guildId, modelSettings: first2, onCreated: callback8, onResetComposer: callback10, onRestoreComposer: callback11, composerReady: result1 });
  [tmp63, tmp64] = tmp4(obj2.useState(false), 2);
  tmp4(obj2.useState(false), 2);
  const callback12 = obj2.useCallback((arg0) => {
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
  const tmp4Result10 = tmp4(obj2.useState(false), 2);
  first3 = tmp4Result10[0];
  closure_24 = tmp4Result10[1];
  if (!sending) {
    sending = first3;
  }
  const items17 = [sending, guildId, first2, navigation, callback6];
  callback13 = obj2.useCallback(result1(function*(arg0, value) {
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
        return { value: "JSON", done: null };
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
        return { value: "JSON", done: null };
      } catch (tmp21) {
        c3 = 3;
        throw tmp21;
      }
    }
  }), items17);
  const items18 = [sending, guildId, callback8];
  const items19 = [first2];
  const callback14 = obj2.useCallback(() => {
    const tmp = sending;
    if (!tmp) {
      const obj2 = { guildId, onOpenProject: callback8 };
      const obj = ConjureWorkVibeyardLinkSheet;
      const result = obj.showConjureWorkVibeyardLinkSheet(obj2);
    }
  }, items18);
  const items20 = [guildId, memo2];
  const callback15 = obj2.useCallback(() => {
    let ConjureEffortPickerSheet;
    let obj2;
    let tmp4;
    const tmp3 = ActionSheetActionCreators;
    const showActionSheet = tmp3.showActionSheet;
    let CONJURE_DEFAULT_TIER_SETTINGS = first2;
    const obj = { key: ConjureEffortPicker.CONJURE_EFFORT_PICKER_SHEET_KEY, content: tmp4(ConjureEffortPickerSheet, obj2) };
    ConjureEffortPickerSheet = ConjureEffortPicker.ConjureEffortPickerSheet;
    tmp4 = unpackModuleId;
    if (first2 == null) {
      CONJURE_DEFAULT_TIER_SETTINGS = ConjureLandingModelChoices.CONJURE_DEFAULT_TIER_SETTINGS;
    }
    obj2 = { initialSettings: CONJURE_DEFAULT_TIER_SETTINGS, onChange };
    showActionSheet(obj);
  }, items19);
  callback16 = obj2.useCallback((project) => {
    let obj2;
    const tmp = ActionSheetActionCreators;
    const showActionSheet = tmp.showActionSheet;
    const obj = { key: ConjureRemixSheet.CONJURE_REMIX_SHEET_KEY, content: unpackModuleId(ConjureRemixSheetDefault, obj2) };
    obj2 = { project, currentGuildId: guildId, onRemixed: memo2 };
    showActionSheet(obj);
  }, items20);
  const items21 = [guildId, callback6, callback16];
  const callback17 = obj2.useCallback((project) => {
    let obj2;
    guildId = project;
    const tmp = guildId(closure_2[42]);
    const showActionSheet = tmp.showActionSheet;
    const obj = { key: guildId(closure_2[46]).CONJURE_PROJECT_MORE_SHEET_KEY, content: closure_11(_undefined(closure_2[46]), obj2) };
    obj2 = {
      project,
      guildId,
      openChat() {
        return callback6(project.id);
      },
      onMakeCopy() {
        return callback16(project);
      }
    };
    showActionSheet(obj);
  }, items21);
  const items22 = [result1, participating.length > 0 || shared.length > 0, first3, navigation, callback13, open, tmp8.headerActions, callback3];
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
        const tmp = ref1;
        const tmp2 = sharedValue;
        if (closure_1_16) {
          const obj2 = { variant: "icon-only", icon: closure_11(MagnifyingGlassIcon, obj3), onPress, accessibilityLabel: intl.string(c1(headerActions[13]).u0kEN9), accessibilityState: obj4 };
          const IconButton = guildId(headerActions[47]).IconButton;
          obj3 = { color: c1(headerActions[6]).colors.CONTROL_ICON_ONLY_ICON_DEFAULT };
          MagnifyingGlassIcon = guildId(headerActions[48]).MagnifyingGlassIcon;
          intl = guildId(headerActions[12]).intl;
          obj4 = { expanded };
          tmp3 = closure_11(IconButton, obj2);
        }
        items = [tmp3, ];
        if (first3) {
          const obj5 = { variant: "icon-only", icon: closure_11(FileUpIcon, obj6), onPress: onPress2, loading: first3, disabled: first3, accessibilityLabel: intl2.string(c1(headerActions[13])["p/k5i7"]) };
          const IconButton2 = guildId(headerActions[47]).IconButton;
          obj6 = { color: c1(headerActions[6]).colors.CONTROL_ICON_ONLY_ICON_DEFAULT };
          FileUpIcon = guildId(headerActions[49]).FileUpIcon;
          intl2 = guildId(headerActions[12]).intl;
          tmp12 = closure_11(IconButton2, obj5);
        } else {
          tmp12 = null;
        }
        items[1] = tmp12;
        return tmp(tmp2, obj);
      };
    } else {
      let tmp2 = result1;
    }
    setOptions({ headerRight: fn });
  }, items22);
  if (participating.length > 0 || shared.length > 0) {
    if (0 === memo.length) {
      let tmp86Result;
      let tmp89;
      let tmp92;
      if (0 === memo1.length) {
        let obj5 = { style: tmp8.listState, children: closure_11(Text2, obj6) };
        obj6 = { variant: "body-md/normal", color: "text-muted", children: intl3.string(_modDef4499.X37fkR) };
        Text2 = tmp(5926).Text;
        intl3 = tmp(1114).intl;
        tmp77Result2 = closure_11(sharedValue, obj5);
      }
      const obj7 = { style: tmp8.root, children: items23 };
      if (tmp10) {
        tmp86Result = tmp86(ThemedGradientDefault, { absolute: true, mix: true });
        tmp89 = tmp86;
      } else {
        let str3 = "default";
        const tmp9Result = ConjureProjectListGradientDefault;
        if (result) {
          str3 = "work";
        }
        const obj8 = { variant: str3 };
        tmp86Result = tmp86(tmp9Result, obj8);
        tmp89 = tmp86;
      }
      items23 = [tmp86Result, , , , ];
      const obj9 = { style: items24, children: items33 };
      items24 = [tmp8.body, animatedStyle];
      const obj10 = { ref, style: null, contentContainerStyle: null, scrollIndicatorInsets: obj11, keyboardShouldPersistTaps: "handled", keyboardDismissMode: "on-drag", onScroll: callback2, scrollEventThrottle: 16, onScrollBeginDrag: callback9, children: items31 };
      ({ scroll: obj23.style, listContent: obj23.contentContainerStyle } = tmp22);
      const obj13 = { style: null, accessible: true, accessibilityRole: "header", children: null };
      obj11 = { bottom: tmp6 + num + bound };
      const obj12 = { style: tmp8.heading, children: items30 };
      const View = _modDef1662.View;
      const tmp90 = shared;
      if (result) {
        const obj14 = { style: null, children: items28 };
        ({ workHero: obj29.style, workHeadingRow: obj26.style } = tmp8);
        const obj15 = { style: tmp8.workLogo, children: tmp89(ClydeIcon, obj16) };
        obj16 = { size: "sm", color: nativeDefault.colors.ICON_OVERLAY_LIGHT, accessible: false };
        ClydeIcon = tmp(10768).ClydeIcon;
        const items25 = [tmp89(sharedValue, obj15), ];
        const obj17 = { style: tmp8.workHeadingText, children: items27 };
        const obj18 = { style: tmp8.workBrandLine, children: items26 };
        const obj19 = { variant: "body-sm/semibold", color: "text-default", children: intl5.string(_modDef4499["4orqSc"]) };
        const Text4 = tmp(5926).Text;
        intl5 = tmp(1114).intl;
        items26 = [tmp89(Text4, obj19), tmp89(tmp(7039).Badge, { type: "beta", variant: "secondary" })];
        items27 = [ref1(sharedValue, obj18), ];
        let tmp89Result = null;
        if (null != name) {
          const obj20 = { variant: "body-xs/medium", color: "text-muted", lineClamp: 1, children: name };
          tmp89Result = tmp89(tmp(5926).Text, obj20);
        }
        items27[1] = tmp89Result;
        items25[1] = ref1(sharedValue, obj17);
        obj13.children = items25;
        items28 = [ref1(sharedValue, obj13), , ];
        const obj21 = { variant: "nitro-sm", color: "text-default", accessibilityRole: "header", children: intl6.string(_modDef4499["YTSE/0"]) };
        const Text5 = tmp(5926).Text;
        intl6 = tmp(1114).intl;
        items28[1] = tmp89(Text5, obj21);
        let tmp89Result7 = null;
        if (result1) {
          const obj22 = { style: tmp8.workAction, children: tmp89(Button2, obj24) };
          obj24 = { variant: "secondary", size: "sm", icon: tmp89(tmp(6131).LinkIcon, { size: "xs" }), text: intl7.string(_modDef4499.pUwtr2), disabled: sending, onPress: callback14 };
          Button2 = tmp(5940).Button;
          intl7 = tmp(1114).intl;
          tmp89Result7 = tmp89(tmp85, obj22);
        }
        items28[2] = tmp89Result7;
        tmp92 = obj14;
      } else {
        obj13.style = tmp8.hero;
        const obj25 = { variant: "nitro-sm", color: "text-muted", children: intl4.string(_modDef4499["t5Ls6/"]) };
        const Text3 = tmp(5926).Text;
        intl4 = tmp(1114).intl;
        const items29 = [tmp89(Text3, obj25), ];
        let tmp89Result8 = null;
        if (null != name) {
          const obj27 = { variant: "nitro-sm", color: "text-default", lineClamp: 2, children: name };
          tmp89Result8 = tmp89(tmp(5926).Text, obj27);
        }
        items29[1] = tmp89Result8;
        obj13.children = items29;
        tmp92 = obj13;
      }
      items30 = [ref1(sharedValue, tmp92), ];
      let tmp89Result9 = null;
      if (participating.length > 0 || shared.length > 0) {
        const obj28 = { open, onChange: tmp4Result7[1], onBlur: callback5, ref: ref1 };
        tmp89Result9 = tmp89(memo2, obj28);
      }
      items30[1] = tmp89Result9;
      items31 = [ref1(sharedValue, obj12), , , , ];
      const obj30 = { title: tmpResult20.conjureHomeYourProjectsTitle(guildId, name), titleLineClamp: 1, projects: memo, onOpen: callback7, onMore: callback17, onShowLess: callback4 };
      tmpResult20 = tmp(19903);
      items31[1] = tmp89(first2, obj30);
      const obj31 = { title: intl8.string(_modDef4499["0A2hXa"]), projects: memo1, onOpen: callback7, onMore: callback17, onShowLess: callback4 };
      intl8 = tmp(1114).intl;
      items31[2] = tmp89(first2, obj31);
      items31[3] = tmp77Result2;
      let tmp84Result = null;
      if (!result) {
        const obj32 = { style: tmp8.section, children: items32 };
        const obj33 = { variant: "body-sm/medium", color: "text-subtle", accessibilityRole: "header", style: tmp8.sectionTitle, children: intl9.string(_modDef4499.sJEboV) };
        const Text6 = tmp(5926).Text;
        intl9 = tmp(1114).intl;
        items32 = [tmp89(Text6, obj33), ];
        const obj34 = { inspirations: memo3, onCopyPrompt: tmp100 };
        tmp100 = undefined;
        const tmp9Result5 = ConjureHomeFeaturedProjectsDefault;
        if (result1) {
          tmp100 = callback12;
        }
        items32[1] = tmp89(tmp9Result5, obj34);
        tmp84Result = tmp84(tmp85, obj32);
      }
      items31[4] = tmp84Result;
      items33 = [ref1(tmp90, obj10), ];
      const obj35 = { style: items34, pointerEvents: "none" };
      items34 = [tmp22.scrollDivider, animatedStyle2];
      items33[1] = tmp89(_modDef1662.View, obj35);
      items23[1] = ref1(View, obj9);
      const obj36 = { style: items35, pointerEvents: "none", children: items36 };
      items35 = [tmp8.bottomStack, animatedStyle1];
      const View2 = _modDef1662.View;
      const obj37 = { scrimBase: gradientValue };
      items36 = [tmp89(tmp(13794).ChatInputScrimGradient, obj37), ];
      const obj38 = { style: tmp22.scrimSpacer };
      items36[1] = tmp89(sharedValue, obj38);
      items23[2] = ref1(View2, obj36);
      let tmp89Result10 = null;
      if (result1) {
        tmp89Result10 = null;
        if (tmp63) {
          const obj39 = { style: ref.absoluteFill, entering: tmp(1662).FadeIn, exiting: tmp(1662).FadeOut, children: tmp89(tmp(5910).Backdrop, obj40) };
          const View3 = _modDef1662.View;
          obj40 = { onDismiss: callback9 };
          tmp89Result10 = tmp89(View3, obj39);
        }
      }
      items23[3] = tmp89Result10;
      const obj41 = { style: items37, children: tmp107 };
      items37 = [tmp8.bottomStack, animatedStyle1];
      const obj42 = { onLayout: callback, children: tmp89Result11 };
      tmp89Result11 = null;
      const View4 = _modDef1662.View;
      if (result1) {
        const obj43 = { projectId: tmp(19540).CONJURE_HOME_DRAFT_KEY, canSend: true, running: false, onSendFiles: handleSend, sending, ref: ref2, onFocusChange: tmp64, placeholder: string(result ? tmp9Result7.KIRJEJ : tmp9Result7.EuZPev), stackedAccessory: tmp89(sharedValue, obj44) };
        const tmp9Result6 = ConjureNativeComposerDefault;
        const intl10 = tmp(1114).intl;
        string = intl10.string;
        tmp9Result7 = _modDef4499;
        obj44 = { style: tmp8.composerAccessory, children: tmp89(tmp9Result8, obj45) };
        obj45 = { IconComponent: tmp(17597).FiltersHorizontalIcon, onPress: callback15, disabled: sending, accessibilityLabel: intl11.string(_modDef4499["k2JN/p"]) };
        tmp9Result8 = ChatInputActionButtonDefault;
        intl11 = tmp(1114).intl;
        tmp89Result11 = tmp89(tmp9Result6, obj43);
      }
      class ConjureProjectListTsx2 {
        constructor() {
          const obj = { paddingBottom: _undefined.get() };
          return obj;
        }
      }
      tmp107[0] = tmp89(sharedValue, obj42);
      let tmp89Result12 = null;
      if (result1) {
        tmp89Result12 = null;
        if (!result) {
          const obj46 = { variant: "footnote/normal", color: "text-muted", style: tmp22.disclaimer, onLayout: callback1, children: intl12.string(_modDef4499.hebdhA) };
          const Text7 = tmp(5926).Text;
          intl12 = tmp(1114).intl;
          tmp89Result12 = tmp89(Text7, obj46);
        }
      }
      tmp107[1] = tmp89Result12;
      items23[4] = ref1(View4, obj41);
      return ref1(sharedValue, obj7);
    }
  }
  let tmp75 = tmp49;
  if (!tmp75) {
    let str = "success";
    tmp75 = "success" === fetchState;
  }
  tmp77Result2 = null;
  if (!tmp75) {
    const obj47 = { style: tmp8.listState, children: tmp77Result };
    const tmp78 = sharedValue;
    if ("error" === fetchState) {
      const obj48 = { children: items38 };
      const obj49 = { variant: "body-md/normal", color: "text-muted", children: intl.string(_modDef4499.DJAPMO) };
      const Text = tmp(5926).Text;
      intl = tmp(1114).intl;
      items38 = [closure_11(Text, obj49), ];
      const obj50 = {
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
      items38[1] = closure_11(Button, obj50);
      tmp77Result = ref1(first1, obj48);
    } else {
      tmp77Result = tmp77(tmp(6868).ActivityIndicator, {});
    }
    tmp77Result2 = tmp77(tmp78, obj47);
  }
};
