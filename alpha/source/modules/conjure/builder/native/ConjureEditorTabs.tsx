// Module ID: 19666
// Function ID: 19667
// Name: ConjureEditorTabs
// Dependencies: [32, 19, 17, 21, 575, 5398, 8012, 7190, 1715, 1383, 1114, 4499, 19667, 15332, 5926, 7091, 5953, 2]
// Exports: default

// Module 19666 (ConjureEditorTabs)
import nativeDefault from "native" /* 575 */;
import _modDef4499 from "module_4499" /* 4499 */;
import _modDef7091 from "module_7091" /* 7091 */;
import LegacyBaseButton from "LegacyBaseButton" /* 7190 */;
import AnimatedPressableOpacityDefault from "AnimatedPressableOpacity" /* 15332 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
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
let tmp;
const _mod1715 = tmp(1715);
let react = react_mod;
({ ScrollView: hasOwnProperty, View: metroRequire } = react_native);
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
let closure_9 = { x: 0, y: 0.5 };
let end = { x: 1, y: 0.5 };
const BLACK = nativeDefault.unsafe_rawColors.BLACK;
let items = ["transparent", BLACK];
let items1 = [BLACK, "transparent"];
let createStyles = createStyles_mod;
let obj = { trackContainer: obj2, scroll: { flexGrow: 0 }, maskRow: { flex: 1, flexDirection: "row" }, maskSolid: obj3, maskEdge: { width: 40 }, track: obj4, tab: obj5, tabActive: obj6 };
obj2 = { maxWidth: "100%", flexShrink: 1, minHeight: nativeDefault.space.PX_40, borderRadius: nativeDefault.radii.round, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_MUTED, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER, overflow: "hidden" };
createStyles = createStyles.createStyles;
obj3 = { flex: 1, backgroundColor: nativeDefault.unsafe_rawColors.BLACK };
obj4 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, padding: nativeDefault.space.PX_4 - 1 };
obj5 = { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: nativeDefault.space.PX_4, minHeight: nativeDefault.space.PX_32, paddingHorizontal: nativeDefault.space.PX_12, paddingVertical: nativeDefault.space.PX_4, borderRadius: nativeDefault.radii.lg };
obj6 = { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
let closure_13 = createStyles(obj);
let closure_14 = { code: "(function ConjureEditorTabsTsx1(event){let[onSwipe,SWIPE_MIN_TRANSLATION_X,SWIPE_MIN_VELOCITY_X,scheduleOnRN]=this.__closure;if(onSwipe==null)return;if(event.translationX<-SWIPE_MIN_TRANSLATION_X||event.velocityX<-SWIPE_MIN_VELOCITY_X){scheduleOnRN(onSwipe,1);}else if(event.translationX>SWIPE_MIN_TRANSLATION_X||event.velocityX>SWIPE_MIN_VELOCITY_X){scheduleOnRN(onSwipe,-1);}})" };
const result = size.fileFinishedImporting("modules/conjure/builder/native/ConjureEditorTabs.tsx");

export default function ConjureEditorTabs(targets) {
  let _undefined;
  let activeTarget;
  let c11;
  let closure_10;
  let closure_4;
  let intl;
  let items2;
  let num;
  let obj11;
  let obj6;
  let onSwipe;
  let tmp11;
  let tmp26;
  targets = targets.targets;
  ({ activeTarget, projectName: importDefault, onSelect: dependencyMap, onSwipe } = targets);
  let c5;
  let ref;
  let first;
  let closure_8;
  let first1;
  end = undefined;
  colors = undefined;
  colors2 = undefined;
  closure_13 = undefined;
  let tmp = closure_13();
  react = tmp;
  let previewTargetKeyResult = null;
  if (null != activeTarget) {
    const tmp3 = targets;
    let tmp4 = dependencyMap;
    let obj = targets(8012);
    previewTargetKeyResult = obj.previewTargetKey(activeTarget);
  }
  c5 = previewTargetKeyResult;
  ref = react.useRef(null);
  let tmp6 = onSwipe(react.useState(0), 2);
  first = tmp6[0];
  closure_8 = tmp6[1];
  let tmp8 = onSwipe(react.useState(0), 2);
  first1 = tmp8[0];
  end = tmp8[1];
  const tmp10 = onSwipe(react.useState(0), 2);
  [tmp11, c11] = tmp10;
  colors2 = react.useRef({});
  const tmp12 = first1 > first + 2;
  closure_13 = tmp12;
  const callback = react.useCallback((nativeEvent) => {
    closure_8(nativeEvent.nativeEvent.layout.width);
  }, []);
  const callback1 = react.useCallback((arg0) => {
    closure_10(arg0);
  }, []);
  let items = [previewTargetKeyResult, tmp12, first1, first];
  const callback2 = react.useCallback((nativeEvent) => {
    _undefined(nativeEvent.nativeEvent.contentOffset.x);
  }, []);
  const effect = react.useEffect(() => {
    if (null != c5) {
      const tmp8 = closure_13;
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
  let obj4 = {
    ref,
    horizontal: true,
    scrollEnabled: tmp12,
    showsHorizontalScrollIndicator: false,
    alwaysBounceHorizontal: false,
    fadingEdgeLength: num,
    onScroll: callback2,
    scrollEventThrottle: 16,
    style: null,
    contentContainerStyle: null,
    onLayout: callback,
    onContentSizeChange: callback1,
    accessibilityRole: "tablist",
    accessibilityLabel: intl.string(_modDef4499.I2ucou),
    children: targets.map((item) => {
      let items1;
      let obj5;
      let tmpResult;
      let closure_0 = item;
      const obj = targets(dependencyMap[6]);
      const previewTargetKeyResult = obj.previewTargetKey(item);
      importDefault = previewTargetKeyResult;
      const items = [closure_4.tab, ];
      let tabActive = tmp4;
      const obj2 = targets(dependencyMap[12]);
      const previewTabIconResult = obj2.previewTabIcon(item);
      const tmp6 = closure_8;
      const tmp7 = importDefault;
      const tmp8 = AnimatedPressableOpacityDefault;
      if (previewTargetKeyResult === c5) {
        tabActive = closure_4.tabActive;
      }
      const obj3 = {
        style: items,
        onLayout(nativeEvent) {
          const layout = nativeEvent.nativeEvent.layout;
          ref.current[closure_1] = { x: layout.x, width: layout.width };
        },
        accessibilityRole: "tab",
        accessibilityState: { selected: previewTargetKeyResult === c5 },
        onPress() {
          return dependencyMap(item);
        },
        children: items1
      };
      items[1] = tabActive;
      colors = tmp7(tmp2[4]).colors;
      const obj4 = { importantForAccessibility: "no-hide-descendants", accessibilityElementsHidden: true, children: first(previewTabIconResult, obj5) };
      obj5 = { size: "xs", color: previewTargetKeyResult === c5 ? colors.ICON_DEFAULT : colors.TEXT_MUTED };
      items1 = [first(ref, obj4), ];
      let str = "text-muted";
      const Text = tmp(tmp2[14]).Text;
      if (previewTargetKeyResult === c5) {
        str = "text-default";
      }
      const obj6 = { variant: "body-sm/medium", color: str, lineClamp: 1, children: tmpResult.getPreviewTabLabel(item, importDefault) };
      tmpResult = targets(dependencyMap[6]);
      items1[1] = first(Text, obj6);
      return tmp6(tmp8, obj3, previewTargetKeyResult);
    })
  };
  const memo = react.useMemo(() => {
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
      tmp5 = !closure_13;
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
  num = 40;
  ({ scroll: obj2.style, track: obj2.contentContainerStyle } = tmp);
  intl = tmp20(1114).intl;
  const tmp18Result = first(c5, obj4);
  let tmp18Result6 = tmp18Result;
  const tmp20Result = targets(1383);
  if (tmp20Result.isIOS()) {
    let obj5 = { style: tmp.scroll, maskElement: tmp26(ref, obj6), children: tmp18Result };
    obj6 = { style: tmp.maskRow, children: items2 };
    let tmp18Result4 = null;
    const tmp22Result = _modDef7091;
    tmp26 = closure_8;
    if (tmp12) {
      tmp18Result4 = null;
      if (tmp11 > 4) {
        const obj7 = { colors, start: first1, end, style: tmp.maskEdge };
        tmp18Result4 = tmp18(tmp22(5953), obj7);
      }
    }
    items2 = [tmp18Result4, , ];
    const obj8 = { style: tmp.maskSolid };
    items2[1] = first(ref, obj8);
    let tmp18Result5 = null;
    if (tmp12) {
      tmp18Result5 = null;
      if (tmp11 < first1 - first - 4) {
        const obj9 = { colors: colors2, start: first1, end, style: tmp.maskEdge };
        tmp18Result5 = tmp18(tmp22(5953), obj9);
      }
    }
    items2[2] = tmp18Result5;
    tmp18Result6 = tmp18(tmp22Result, obj5);
  }
  const obj10 = { gesture: memo, children: first(ref, obj11) };
  obj11 = { style: tmp.trackContainer, children: tmp18Result6 };
  const GestureDetector = tmp20(7190).GestureDetector;
  return first(GestureDetector, obj10);
};
