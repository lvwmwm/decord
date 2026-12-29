// Module ID: 19647
// Function ID: 19648
// Name: ConjureEditorTabs
// Dependencies: [32, 19, 17, 21, 575, 5398, 19557, 7190, 1715, 1383, 1114, 4499, 19648, 15222, 5926, 7091, 5953, 2]
// Exports: default

// Module 19647 (ConjureEditorTabs)
import nativeDefault from "native" /* 575 */;
import _modDef4499 from "module_4499" /* 4499 */;
import _modDef7091 from "module_7091" /* 7091 */;
import LegacyBaseButton from "LegacyBaseButton" /* 7190 */;
import AnimatedPressableOpacityDefault from "AnimatedPressableOpacity" /* 15222 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let colors, colors2, importDefault, num2, tmp2;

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
let tmp;
const _mod1715 = tmp(1715);
({ ScrollView: hasOwnProperty, View: metroRequire } = react_native);
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
let start = { x: 0, y: 0.5 };
let closure_10 = { x: 1, y: 0.5 };
const BLACK = nativeDefault.unsafe_rawColors.BLACK;
let items = ["transparent", BLACK];
let items1 = [BLACK, "transparent"];
let createStyles = createStyles_mod;
let obj = { scroll: { flexGrow: 0 }, scrollInline: { flex: 1, minWidth: 0 }, maskRow: { flex: 1, flexDirection: "row" }, maskSolid: obj2, maskEdge: { width: 28 }, strip: obj3, stripInline: obj4, track: obj5, tab: obj6, tabActive: obj7 };
obj2 = { flex: 1, backgroundColor: nativeDefault.unsafe_rawColors.BLACK };
createStyles = createStyles.createStyles;
obj3 = { flexGrow: 1, justifyContent: "center", paddingHorizontal: nativeDefault.space.PX_16, paddingVertical: nativeDefault.space.PX_4 };
obj4 = { flexGrow: 0, justifyContent: "flex-start", paddingHorizontal: nativeDefault.space.PX_0, paddingVertical: nativeDefault.space.PX_0 };
obj5 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4, padding: nativeDefault.space.PX_4, borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
obj6 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_6, minHeight: nativeDefault.space.PX_32, paddingHorizontal: nativeDefault.space.PX_12, paddingVertical: nativeDefault.space.PX_4, borderRadius: nativeDefault.radii.round };
obj7 = { backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_SUBTLE };
let closure_13 = createStyles(obj);
let closure_14 = { code: "(function ConjureEditorTabsTsx1(event){let[onSwipe,SWIPE_MIN_TRANSLATION_X,SWIPE_MIN_VELOCITY_X,scheduleOnRN]=this.__closure;if(onSwipe==null)return;if(event.translationX<-SWIPE_MIN_TRANSLATION_X||event.velocityX<-SWIPE_MIN_VELOCITY_X){scheduleOnRN(onSwipe,1);}else if(event.translationX>SWIPE_MIN_TRANSLATION_X||event.velocityX>SWIPE_MIN_VELOCITY_X){scheduleOnRN(onSwipe,-1);}})" };
const result = size.fileFinishedImporting("modules/conjure/builder/native/ConjureEditorTabs.tsx");

export default function ConjureEditorTabs(targets) {
  let _undefined;
  let activeTarget;
  let c12;
  let closure_11;
  let closure_9;
  let items2;
  let num;
  let obj6;
  let onSwipe;
  let tmp11;
  let tmp27;
  targets = targets.targets;
  ({ activeTarget, projectName: importDefault, onSelect: dependencyMap, onSwipe } = targets);
  let flag = targets.inline;
  if (flag === undefined) {
    flag = false;
  }
  let c6;
  let first;
  start = undefined;
  let first1;
  colors = undefined;
  colors2 = undefined;
  let ref;
  closure_14 = undefined;
  let tmp = ref();
  let closure_5 = tmp;
  let previewTargetKeyResult = null;
  if (null != activeTarget) {
    const tmp3 = targets;
    let tmp4 = dependencyMap;
    let obj = targets(19557);
    previewTargetKeyResult = obj.previewTargetKey(activeTarget);
  }
  c6 = previewTargetKeyResult;
  flag.useRef(null);
  let tmp6 = onSwipe(flag.useState(0), 2);
  first = tmp6[0];
  start = tmp6[1];
  let tmp8 = onSwipe(flag.useState(0), 2);
  first1 = tmp8[0];
  colors = tmp8[1];
  const tmp10 = onSwipe(flag.useState(0), 2);
  [tmp11, c12] = tmp10;
  ref = flag.useRef({});
  const tmp12 = first1 > first + 2;
  closure_14 = tmp12;
  const callback = flag.useCallback((nativeEvent) => {
    closure_9(nativeEvent.nativeEvent.layout.width);
  }, []);
  const callback1 = flag.useCallback((arg0) => {
    closure_11(arg0);
  }, []);
  let items = [previewTargetKeyResult, tmp12, first1, first];
  const callback2 = flag.useCallback((nativeEvent) => {
    _undefined(nativeEvent.nativeEvent.contentOffset.x);
  }, []);
  const effect = flag.useEffect(() => {
    if (null != c6) {
      const tmp8 = closure_14;
      if (tmp8) {
        if (first > 0) {
          if (null != ref.current[tmp]) {
            const _Math = Math;
            const _Math2 = Math;
            const current = ref.current;
            if (current != null) {
              const obj = { x: tmp5, animated: true };
              current.scrollTo(obj);
            }
          }
        }
      }
    }
  }, items);
  let items1 = [tmp12, onSwipe, targets.length];
  let obj2 = { ref, horizontal: true, scrollEnabled: tmp12, showsHorizontalScrollIndicator: false, alwaysBounceHorizontal: false, fadingEdgeLength: num, onScroll: callback2, scrollEventThrottle: 16, style: null, contentContainerStyle: null, onLayout: null, onContentSizeChange: null, accessibilityRole: "tablist", accessibilityLabel: null, children: null };
  const memo = flag.useMemo(() => {
    let tmp10;
    let tmp11;
    let tmp12;
    let tmp13;
    let tmp9;
    const Gesture = LegacyBaseButton.Gesture;
    let tmp5 = null != onSwipe;
    const enabled = Gesture.Pan().enabled;
    const tmp4 = onSwipe;
    Gesture.Pan();
    if (tmp5) {
      tmp5 = targets.length > 1;
    }
    if (tmp5) {
      tmp5 = !closure_14;
    }
    const enabledResult = enabled(tmp5);
    const activeOffsetXResult = enabledResult.activeOffsetX([-20, 20]);
    const items = [closure_14, tmp4, 32, 280, ];
    const onEnd = activeOffsetXResult.failOffsetY([-16, 16]).onEnd;
    activeOffsetXResult.failOffsetY([-16, 16]);
    items[4] = _mod1715.scheduleOnRN;
    let c0;
    let c1;
    let c2;
    let c3;
    [tmp9, tmp10, tmp11, tmp12, tmp13] = items;
    class ConjureEditorTabsTsx1 {
      constructor(arg0) {
        tmp = closure_0;
        if (null != closure_0) {
          tmp2 = arg0;
          if (arg0.translationX >= -closure_1) {
            if (arg0.velocityX >= -closure_2) {
              tmp5 = arg0.translationX > tmp3 || arg0.velocityX > tmp4;
              if (tmp5) {
                tmp6 = closure_3;
                num = -1;
                tmp7 = closure_3(tmp, -1);
              }
            }
          }
          tmp8 = closure_3;
          num2 = 1;
          tmp9 = closure_3(tmp, 1);
        }
        return;
      }
    }
    const items1 = [tmp10, tmp11, tmp12, tmp13];
    ConjureEditorTabsTsx1.__closure = items1;
    ConjureEditorTabsTsx1.__workletHash = 4051985202196;
    ConjureEditorTabsTsx1.__initData = tmp9;
    return onEnd(ConjureEditorTabsTsx1);
  }, items1);
  let obj3 = targets(1383);
  num = 28;
  const tmp19 = closure_5;
  if (flag) {
    let scroll;
    const tmp20Result = targets(1383);
    if (!tmp20Result.isIOS()) {
      scroll = tmp.scrollInline;
    }
    obj2.style = scroll;
    obj2.contentContainerStyle = flag ? tmp.stripInline : tmp.strip;
    obj2.onLayout = callback;
    obj2.onContentSizeChange = callback1;
    const intl = tmp20(1114).intl;
    obj2.accessibilityLabel = intl.string(_modDef4499.I2ucou);
    let obj4 = {
      style: tmp.track,
      children: targets.map((item) => {
          let items1;
          let obj5;
          let str2;
          let tmpResult;
          let closure_0 = item;
          let tmp = targets;
          const obj = targets(dependencyMap[6]);
          const previewTargetKeyResult = obj.previewTargetKey(item);
          importDefault = previewTargetKeyResult;
          const items = [closure_5.tab, ];
          let tabActive = tmp4;
          const obj2 = targets(dependencyMap[12]);
          const previewTabIconResult = obj2.previewTabIcon(item);
          const tmp6 = first;
          const tmp7 = importDefault;
          const tmp8 = AnimatedPressableOpacityDefault;
          if (previewTargetKeyResult === c6) {
            tabActive = closure_5.tabActive;
          }
          const obj3 = {
            style: items,
            onLayout(nativeEvent) {
              let width;
              let x;
              let num = 0;
              ({ x, width } = nativeEvent.nativeEvent.layout);
              const current = ref.current;
              const tmp = closure_1;
              if (!flag) {
                num = nativeDefault.space.PX_16;
              }
              current[tmp] = { x: x + num, width };
            },
            accessibilityRole: "tab",
            accessibilityState: { selected: previewTargetKeyResult === c6 },
            onPress() {
              return dependencyMap(item);
            },
            children: items1
          };
          items[1] = tabActive;
          colors = tmp7(tmp2[4]).colors;
          const obj4 = { importantForAccessibility: "no-hide-descendants", accessibilityElementsHidden: true, children: ref(previewTabIconResult, obj5) };
          obj5 = { size: "xs", color: previewTargetKeyResult === c6 ? colors.INTERACTIVE_ICON_ACTIVE : colors.TEXT_MUTED };
          items1 = [ref(c6, obj4), ];
          let str = "body-sm/medium";
          const Text = tmp(tmp2[14]).Text;
          if (previewTargetKeyResult === c6) {
            str = "body-sm/semibold";
          }
          const obj6 = { variant: str, color: str2, lineClamp: 1, children: tmpResult.getPreviewTabLabel(item, importDefault) };
          str2 = "text-muted";
          if (previewTargetKeyResult === c6) {
            str2 = "text-strong";
          }
          tmpResult = tmp(dependencyMap[6]);
          items1[1] = ref(Text, obj6);
          return tmp6(tmp8, obj3, previewTargetKeyResult);
        })
    };
    obj2.children = ref(c6, obj4);
    const tmp18Result = ref(tmp19, obj2);
    let tmp18Result6 = tmp18Result;
    const tmp20Result2 = targets(1383);
    if (tmp20Result2.isIOS()) {
      let obj5 = { style: flag ? tmp.scrollInline : tmp.scroll, maskElement: tmp27(c6, obj6), children: tmp18Result };
      obj6 = { style: tmp.maskRow, children: items2 };
      let tmp18Result4 = null;
      const tmp22Result = _modDef7091;
      tmp27 = first;
      if (tmp12) {
        tmp18Result4 = null;
        if (tmp11 > 4) {
          const obj7 = { colors, start, end: first1, style: tmp.maskEdge };
          tmp18Result4 = tmp18(tmp22(5953), obj7);
        }
      }
      items2 = [tmp18Result4, , ];
      const obj8 = { style: tmp.maskSolid };
      items2[1] = ref(c6, obj8);
      let tmp18Result5 = null;
      if (tmp12) {
        tmp18Result5 = null;
        if (tmp11 < first1 - first - 4) {
          const obj9 = { colors: colors2, start, end: first1, style: tmp.maskEdge };
          tmp18Result5 = tmp18(tmp22(5953), obj9);
        }
      }
      items2[2] = tmp18Result5;
      tmp18Result6 = tmp18(tmp22Result, obj5);
    }
    const obj10 = { gesture: memo, children: tmp18Result6 };
    return ref(targets(7190).GestureDetector, obj10);
  }
  scroll = tmp.scroll;
};
