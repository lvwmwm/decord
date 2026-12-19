// Module ID: 19722
// Function ID: 19723
// Name: ConjureProjectList
// Dependencies: [5, 32, 19, 17, 5163, 21, 575, 5299, 1661, 5853, 6763, 7488, 1114, 4434, 14207, 13255, 5827, 19723, 19724, 6959, 9183, 5818, 5438, 1636, 1382, 19725, 19406, 19364, 1508, 504, 19726, 5838, 5844, 14870, 19370, 11156, 19713, 19702, 19710, 19727, 5736, 11152, 11157, 10903, 19392, 8173, 7489, 12754, 5841, 7884, 6769, 10701, 19729, 19730, 13551, 5811, 19691, 19714, 13524, 17403, 2]
// Exports: default

// Module 19722 (ConjureProjectList)
import nativeDefault from "native" /* 575 */;
import _modDef4434 from "module_4434" /* 4434 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5736 */;
import Text_Text from "Text/Text" /* 5827 */;
import spring_spring from "spring/spring" /* 5838 */;
import timing_timing from "timing/timing" /* 5853 */;
import ConjureActionCreators from "ConjureActionCreators" /* 7884 */;
import useIsUsingClientThemeDefault from "useIsUsingClientTheme" /* 9183 */;
import ConjureRemixSheet from "ConjureRemixSheet" /* 10903 */;
import ConjureEffortPicker from "ConjureEffortPicker" /* 11152 */;
import filterConjureProjectsByName from "filterConjureProjectsByName" /* 14870 */;
import conjureStandaloneScenes from "conjureStandaloneScenes" /* 19370 */;
import useConjureCollapsedProjectsDefault from "useConjureCollapsedProjects" /* 19723 */;
import ConjureServerProjectRowDefault from "ConjureServerProjectRow" /* 19724 */;
import _asyncToGenerator_mod from "_asyncToGenerator" /* 5 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import GuildStore from "GuildStore" /* 5163 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5299 */;
import size from "module_2" /* 2 */;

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
let unpackModuleId;
const useSafeAreaInsetsDefault = tmp9(1636);
const _modDef1661 = tmp9(1661);
const springPresets = tmp2(5844);
const timingPresets = tmp2(6763);
const ThemedGradientDefault = tmp9(10701);
const useConjureLandingModelCatalogDefault = tmp9(11156);
const ConjureLandingModelChoices = tmp(11157);
const ChatInputActionButtonDefault = tmp9(13524);
const useAnimatedKeyboardHeightDefault = tmp9(19364);
const ConjureNativeComposerDefault = tmp9(19691);
const useConjureNativeHomeCreateDefault = tmp9(19713);
const useConjureServerProjectsDefault = tmp9(19726);
const ConjureProjectListGradientDefault = tmp9(19729);
const ConjureHomeFeaturedProjectsDefault = tmp9(19730);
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
    ChevronSmallDownIcon = tmp2(14207).ChevronSmallUpIcon;
    tmp4 = tmp2;
  } else {
    ChevronSmallDownIcon = tmp2(13255).ChevronSmallDownIcon;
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
  const Text = tmp4(5827).Text;
  const intl = tmp4(1114).intl;
  string = intl.string;
  tmp9 = _modDef4434;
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
let _asyncToGenerator = _asyncToGenerator_mod;
let _slicedToArray = _slicedToArray_mod;
({ Pressable: metroRequire, ScrollView: metroImportDefault, StyleSheet: metroImportAll, View: c9 } = react_native);
({ jsx: unpackModuleId, jsxs: closure_12, Fragment: map1 } = Fragment);
let rect = { top: nativeDefault.space.PX_8, bottom: nativeDefault.space.PX_12 };
let createStyles = createStyles_mod;
let obj = { root: obj2, body: { flex: 1 }, bottomStack: { position: "absolute", left: 0, right: 0, bottom: 0 }, heading: obj3, searchClip: { overflow: "hidden" }, searchContent: obj4, hero: obj5, section: obj6, collapsibleSection: { paddingBottom: rect.bottom, marginBottom: -rect.bottom }, sectionTitle: obj7, rows: obj8, showMore: obj9, showMorePressed: obj10, showMoreIcon: obj11, showMoreLabel: { flexShrink: 1 }, listState: obj12, error: obj13, headerActions: obj14, composerAccessory: { flex: 1, flexDirection: "row", justifyContent: "flex-end" } };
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
obj13 = { paddingHorizontal: nativeDefault.space.PX_16, paddingBottom: nativeDefault.space.PX_8 };
obj14 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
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
let result = size.fileFinishedImporting("modules/conjure/projects/native/ConjureProjectList.tsx");

export default function ConjureProjectList(guildId) {
  let Text2;
  let _undefined;
  let _undefined2;
  let c1;
  let c4;
  let closure_2;
  let createError;
  let handleSend;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let intl7;
  let intl8;
  let intl9;
  let items22;
  let items23;
  let items24;
  let items25;
  let items26;
  let items27;
  let items28;
  let items29;
  let items30;
  let items31;
  let items32;
  let items33;
  let items34;
  let obj10;
  let obj26;
  let obj32;
  let obj33;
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
  let tmp73Result;
  let tmp73Result2;
  let tmp80Result;
  let tmp91;
  let tmp9Result4;
  let tmpResult18;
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
  let obj = guildId(6959);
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
  let obj3 = guildId(5818);
  const token = obj3.useToken(nativeDefault.colors.BACKGROUND_BASE_LOWEST);
  let obj4 = guildId(5438);
  let gradientValue = obj4.useGradientValue(guildId(5438).GradientPercentage.END);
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
  const isConjureEligibleGuild = tmp(19725).isConjureEligibleGuild;
  tmp(19725);
  const tmpResult11 = tmp(19406);
  let result = isConjureEligibleGuild(tmpResult11.useConjureEligibleGuilds("ConjureProjectList"), guildId);
  _asyncToGenerator = result;
  [tmp18, c4] = tmp4(obj2.useState(0), 2);
  let num = 0;
  tmp4(obj2.useState(0), 2);
  const callback1 = obj2.useCallback((nativeEvent) => _undefined2(nativeEvent.nativeEvent.layout.height), []);
  if (result) {
    num = tmp18;
  }
  const tmp20 = closure_16(headerHeight, tmp6, bound, num);
  const tmp21 = useAnimatedKeyboardHeightDefault();
  let items = [ref2, tmp21];
  let c0;
  [tmp22, tmp23] = items;
  const tmpResult12 = tmp(1661);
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
  const animatedStyle = tmpResult12.useAnimatedStyle(ConjureProjectListTsx2);
  const items2 = [first3, tmp21, bound, num];
  c0 = undefined;
  importDefault = undefined;
  let c2;
  [tmp25, tmp26, tmp27, tmp28] = items2;
  const tmpResult13 = tmp(1661);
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
  const animatedStyle1 = tmpResult13.useAnimatedStyle(ConjureProjectListTsx3);
  const tmpResult14 = tmp(1508);
  navigation = tmpResult14.useNavigation();
  const items4 = [open];
  const items5 = [guildId];
  const tmpResult15 = tmp(504);
  const stateFromStores = tmpResult15.useStateFromStores(items4, () => {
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
  const tmpResult16 = tmp(1661);
  sharedValue = tmpResult16.useSharedValue(0);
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
  const items7 = [closure_23, sharedValue];
  c0 = undefined;
  [tmp36, tmp37] = items7;
  const tmpResult17 = tmp(1661);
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
  const animatedStyle2 = tmpResult17.useAnimatedStyle(ConjureProjectListTsx4);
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
    const obj = guildId(closure_2[37]);
    const result = obj.conjureHomeCarouselEntries();
    return result.slice(0, guildId(closure_2[38]).CONJURE_FEATURED_PROJECT_COUNT);
  }, []);
  const tmp4Result10 = tmp4(obj2.useState(false), 2);
  first3 = tmp4Result10[0];
  closure_23 = tmp4Result10[1];
  if (!sending) {
    sending = first3;
  }
  const items17 = [sending, guildId, first2, navigation, callback6];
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
        return { value: "JSON", done: "+95" };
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
              const obj5 = { value: tmp(c2[39])(obj4), done: false };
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
        return { value: "JSON", done: "+95" };
      } catch (tmp21) {
        c3 = 3;
        throw tmp21;
      }
    }
  }), items17);
  const items18 = [first2];
  const items19 = [guildId, memo2];
  const callback12 = obj2.useCallback(() => {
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
  }, items18);
  callback13 = obj2.useCallback((project) => {
    let obj2;
    const tmp = ActionSheetActionCreators;
    const showActionSheet = tmp.showActionSheet;
    const obj = { key: ConjureRemixSheet.CONJURE_REMIX_SHEET_KEY, content: unpackModuleId(ConjureRemixSheetDefault, obj2) };
    obj2 = { project, currentGuildId: guildId, onRemixed: memo2 };
    showActionSheet(obj);
  }, items19);
  const items20 = [guildId, callback6, callback13];
  const callback14 = obj2.useCallback((project) => {
    let obj2;
    guildId = project;
    const tmp = guildId(closure_2[40]);
    const showActionSheet = tmp.showActionSheet;
    const obj = { key: guildId(closure_2[44]).CONJURE_PROJECT_MORE_SHEET_KEY, content: closure_11(_undefined(closure_2[44]), obj2) };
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
  }, items20);
  const items21 = [result, participating.length > 0 || shared.length > 0, first3, navigation, callback11, open, tmp8.headerActions, callback3];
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
          const IconButton = guildId(headerActions[45]).IconButton;
          obj3 = { color: c1(headerActions[6]).colors.CONTROL_ICON_ONLY_ICON_DEFAULT };
          MagnifyingGlassIcon = guildId(headerActions[46]).MagnifyingGlassIcon;
          intl = guildId(headerActions[12]).intl;
          obj4 = { expanded };
          tmp3 = closure_11(IconButton, obj2);
        }
        items = [tmp3, ];
        if (first3) {
          const obj5 = { variant: "icon-only", icon: closure_11(FileUpIcon, obj6), onPress: onPress2, loading: first3, disabled: first3, accessibilityLabel: intl2.string(c1(headerActions[13])["p/k5i7"]) };
          const IconButton2 = guildId(headerActions[45]).IconButton;
          obj6 = { color: c1(headerActions[6]).colors.CONTROL_ICON_ONLY_ICON_DEFAULT };
          FileUpIcon = guildId(headerActions[47]).FileUpIcon;
          intl2 = guildId(headerActions[12]).intl;
          tmp12 = closure_11(IconButton2, obj5);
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
  }, items21);
  if (participating.length > 0 || shared.length > 0) {
    if (0 === memo.length) {
      let tmp82Result;
      let tmp84;
      if (0 === memo1.length) {
        let obj5 = { style: tmp8.listState, children: closure_11(Text2, obj6) };
        obj6 = { variant: "body-md/normal", color: "text-muted", children: intl3.string(_modDef4434.X37fkR) };
        Text2 = tmp(5827).Text;
        intl3 = tmp(1114).intl;
        tmp73Result2 = closure_11(sharedValue, obj5);
      }
      const obj7 = { style: tmp8.root, children: items22 };
      if (tmp10) {
        tmp82Result = tmp82(ThemedGradientDefault, { absolute: true, mix: true });
        tmp84 = tmp82;
      } else {
        tmp82Result = tmp82(ConjureProjectListGradientDefault, {});
        tmp84 = tmp82;
      }
      items22 = [tmp82Result, , , , ];
      const obj8 = { style: items23, children: tmp92 };
      items23 = [tmp8.body, animatedStyle];
      const obj9 = { ref, style: null, contentContainerStyle: null, scrollIndicatorInsets: obj10, keyboardShouldPersistTaps: "handled", keyboardDismissMode: "on-drag", onScroll: callback2, scrollEventThrottle: 16, onScrollBeginDrag: callback9, children: items26 };
      ({ scroll: obj21.style, listContent: obj21.contentContainerStyle } = tmp20);
      obj10 = { bottom: tmp6 + num + bound };
      const obj11 = { style: tmp8.heading, children: items25 };
      const obj12 = { style: tmp8.hero, accessible: true, accessibilityRole: "header", children: items24 };
      const View = _modDef1661.View;
      const obj13 = { variant: "nitro-sm", color: "text-muted", children: intl4.string(_modDef4434["t5Ls6/"]) };
      const Text3 = tmp(5827).Text;
      intl4 = tmp(1114).intl;
      items24 = [tmp84(Text3, obj13), ];
      let tmp84Result = null;
      const tmp85 = shared;
      if (null != stateFromStores) {
        const obj14 = { variant: "nitro-sm", color: "text-default", lineClamp: 2, children: stateFromStores };
        tmp84Result = tmp84(tmp(5827).Text, obj14);
      }
      items24[1] = tmp84Result;
      items25 = [ref1(sharedValue, obj12), ];
      let tmp84Result5 = null;
      if (participating.length > 0 || shared.length > 0) {
        const obj15 = { open, onChange: tmp4Result7[1], onBlur: callback5, ref: ref1 };
        tmp84Result5 = tmp84(memo2, obj15);
      }
      items25[1] = tmp84Result5;
      items26 = [ref1(sharedValue, obj11), , , , ];
      const obj16 = { title: tmpResult18.conjureHomeYourProjectsTitle(guildId, stateFromStores), titleLineClamp: 1, projects: memo, onOpen: callback7, onMore: callback14, onShowLess: callback4 };
      tmpResult18 = tmp(19726);
      items26[1] = tmp84(onChange, obj16);
      const obj17 = { title: intl5.string(_modDef4434["0A2hXa"]), projects: memo1, onOpen: callback7, onMore: callback14, onShowLess: callback4 };
      intl5 = tmp(1114).intl;
      items26[2] = tmp84(onChange, obj17);
      items26[3] = tmp73Result2;
      const obj18 = { style: tmp8.section, children: items27 };
      const obj19 = { variant: "body-sm/medium", color: "text-subtle", accessibilityRole: "header", style: tmp8.sectionTitle, children: intl6.string(_modDef4434.sJEboV) };
      const Text4 = tmp(5827).Text;
      intl6 = tmp(1114).intl;
      items27 = [tmp84(Text4, obj19), ];
      const obj20 = { inspirations: memo3, onCopyPrompt: tmp91 };
      tmp91 = undefined;
      const tmp9Result = ConjureHomeFeaturedProjectsDefault;
      if (result) {
        tmp91 = callback10;
      }
      items27[1] = tmp84(tmp9Result, obj20);
      items26[4] = ref1(sharedValue, obj18);
      class ConjureProjectListTsx2 {
        constructor() {
          const obj = { paddingBottom: _undefined.get() };
          return obj;
        }
      }
      tmp92[0] = ref1(tmp85, obj9);
      const obj22 = { style: items28, pointerEvents: "none" };
      items28 = [tmp20.scrollDivider, animatedStyle2];
      tmp92[1] = tmp84(_modDef1661.View, obj22);
      items22[1] = ref1(View, obj8);
      const obj23 = { style: items29, pointerEvents: "none", children: items30 };
      items29 = [tmp8.bottomStack, animatedStyle1];
      const View2 = _modDef1661.View;
      const obj24 = { scrimBase: gradientValue };
      items30 = [tmp84(tmp(13551).ChatInputScrimGradient, obj24), ];
      class ConjureProjectListTsx3 {
        constructor() {
          const obj = { paddingBottom: Math.max(_undefined.get(), c1 + c2) };
          return obj;
        }
      }
      tmp93[0] = tmp20.scrimSpacer;
      items30[1] = tmp84(sharedValue, tmp93);
      items22[2] = ref1(View2, obj23);
      let tmp84Result6 = null;
      if (result) {
        tmp84Result6 = null;
        if (tmp60) {
          const obj25 = { style: ref.absoluteFill, entering: tmp(1661).FadeIn, exiting: tmp(1661).FadeOut, children: tmp84(tmp(5811).Backdrop, obj26) };
          const View3 = _modDef1661.View;
          obj26 = { onDismiss: callback9 };
          tmp84Result6 = tmp84(View3, obj25);
        }
      }
      items22[3] = tmp84Result6;
      const obj27 = { style: items31, children: items33 };
      items31 = [tmp8.bottomStack, animatedStyle1];
      const obj28 = { onLayout: callback, children: tmp80Result };
      tmp80Result = null;
      const View4 = _modDef1661.View;
      if (result) {
        let tmp84Result7 = null;
        const tmp97 = first1;
        if (null != createError) {
          const obj29 = { variant: "body-sm/normal", color: "text-feedback-critical", style: tmp8.error, children: createError };
          tmp84Result7 = tmp84(tmp(5827).Text, obj29);
        }
        const obj30 = { children: items32 };
        items32 = [tmp84Result7, ];
        const obj31 = { projectId: tmp(19714).CONJURE_HOME_DRAFT_KEY, canSend: true, running: false, onSendFiles: handleSend, sending, ref: ref2, onFocusChange: tmp61, placeholder: intl7.string(_modDef4434.EuZPev), stackedAccessory: tmp84(sharedValue, obj32) };
        const tmp9Result3 = ConjureNativeComposerDefault;
        intl7 = tmp(1114).intl;
        obj32 = { style: tmp8.composerAccessory, children: tmp84(tmp9Result4, obj33) };
        obj33 = { IconComponent: tmp(17403).FiltersHorizontalIcon, onPress: callback12, disabled: sending, accessibilityLabel: intl8.string(_modDef4434["k2JN/p"]) };
        tmp9Result4 = ChatInputActionButtonDefault;
        intl8 = tmp(1114).intl;
        items32[1] = tmp84(tmp9Result3, obj31);
        tmp80Result = tmp80(tmp97, obj30);
      }
      items33 = [tmp84(sharedValue, obj28), ];
      let tmp84Result8 = null;
      if (result) {
        const obj34 = { variant: "footnote/normal", color: "text-muted", style: tmp20.disclaimer, onLayout: callback1, children: intl9.string(_modDef4434.hebdhA) };
        const Text5 = tmp(5827).Text;
        intl9 = tmp(1114).intl;
        tmp84Result8 = tmp84(Text5, obj34);
      }
      items33[1] = tmp84Result8;
      items22[4] = ref1(View4, obj27);
      return ref1(sharedValue, obj7);
    }
  }
  let tmp71 = tmp48;
  if (!tmp71) {
    let str = "success";
    tmp71 = "success" === fetchState;
  }
  tmp73Result2 = null;
  if (!tmp71) {
    const obj35 = { style: tmp8.listState, children: tmp73Result };
    const tmp74 = sharedValue;
    if ("error" === fetchState) {
      const obj36 = { children: items34 };
      const obj37 = { variant: "body-md/normal", color: "text-muted", children: intl.string(_modDef4434.DJAPMO) };
      const Text = tmp(5827).Text;
      intl = tmp(1114).intl;
      items34 = [closure_11(Text, obj37), ];
      const obj38 = {
        variant: "secondary",
        size: "sm",
        text: intl2.string(_modDef4434["WFJ/vb"]),
        onPress() {
              const obj = ConjureActionCreators;
              return obj.listGuildProjects(guildId);
            }
      };
      const Button = tmp(5841).Button;
      intl2 = tmp(1114).intl;
      items34[1] = closure_11(Button, obj38);
      tmp73Result = ref1(first1, obj36);
    } else {
      tmp73Result = tmp73(tmp(6769).ActivityIndicator, {});
    }
    tmp73Result2 = tmp73(tmp74, obj35);
  }
};
