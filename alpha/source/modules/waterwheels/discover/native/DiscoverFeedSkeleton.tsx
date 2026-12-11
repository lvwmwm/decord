// Module ID: 18601
// Function ID: 18602
// Name: DiscoverFeedSkeleton
// Dependencies: [32, 19, 17, 5243, 21, 575, 18563, 5242, 5753, 504, 1659, 5788, 1113, 2689, 6924, 5789, 2]
// Exports: default

// Module 18601 (DiscoverFeedSkeleton)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import _mod1659 from "module_1659" /* 1659 */;
import _modDef2689 from "module_2689" /* 2689 */;
import timing_timing from "timing/timing" /* 5788 */;
import LinearGradientDefault from "LinearGradient" /* 5789 */;
import _modDef6924 from "module_6924" /* 6924 */;
import DiscoverShortWindowLayout from "DiscoverShortWindowLayout" /* 18563 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5243 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5242 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, importDefault, set;

let metroImportAll;
let metroImportDefault;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let obj8;
let size;
let size1;
let size2;
let View = react_native.View;
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
const diff = nativeDefault.space.PX_192 - DiscoverShortWindowLayout.DISCOVER_SHORT_WINDOW_ART_DELTA;
let createStyles = createStyles_mod;
let obj = { container: obj2, group: obj3, identity: obj4, labels: obj5, shape: obj6, icon: size, title: size1, subtitle: size2, art: obj7, shortArt: { height: diff }, masked: { flex: 1 }, fill: { flex: 1, overflow: "hidden" }, staticFill: obj8, band: { height: "100%" }, gradient: { flex: 1 } };
obj2 = { flex: 1, paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_12, overflow: "hidden" };
createStyles = createStyles.createStyles;
obj3 = { gap: nativeDefault.space.PX_8, marginBottom: nativeDefault.space.PX_24 };
obj4 = { height: nativeDefault.space.PX_40, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
obj5 = { flex: 1, gap: nativeDefault.space.PX_8 };
obj6 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST, borderRadius: nativeDefault.radii.xs };
size = { width: nativeDefault.space.PX_40, height: nativeDefault.space.PX_40, borderRadius: nativeDefault.radii.md };
size1 = { width: "64%", height: nativeDefault.space.PX_16 };
size2 = { width: "48%", height: nativeDefault.space.PX_12 };
obj7 = { height: nativeDefault.space.PX_192, borderRadius: nativeDefault.radii.lg };
obj8 = { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_MUTED };
let closure_9 = createStyles(obj);
let closure_10 = { code: "(function DiscoverFeedSkeletonTsx1(){let[width,progress]=this.__closure;return{transform:[{translateX:-2*width*(1-progress.get())}]};})" };
size = size_mod;
let result = size.fileFinishedImporting("modules/waterwheels/discover/native/DiscoverFeedSkeleton.tsx");

export default function DiscoverFeedSkeleton() {
  let closure_0;
  let closure_1;
  let first;
  let intl;
  let items5;
  let items6;
  let obj10;
  let obj13;
  let obj9;
  let sharedValue;
  let stateFromStores;
  let tmp15;
  let tmp16;
  let tmp17;
  let tmp19Result;
  let tmp4Result;
  let tmp8;
  let tmp = closure_9();
  _require = tmp;
  let tmp2 = _require;
  let obj = require("DiscoverShortWindowLayout");
  importDefault = obj.useDiscoverShortWindow();
  let obj2 = require("useToken");
  const token = obj2.useToken(nativeDefault.colors.BACKGROUND_MOD_MUTED);
  let obj3 = require("useToken");
  const token1 = obj3.useToken(nativeDefault.colors.BACKGROUND_MOD_SUBTLE);
  const tmp7 = stateFromStores(first.useState(0), 2);
  [tmp8, dependencyMap] = tmp7;
  let obj4 = require("get initialized");
  let items = [sharedValue];
  stateFromStores = obj4.useStateFromStores(items, () => sharedValue.useReducedMotion);
  const tmp10 = stateFromStores(first.useState(false), 2);
  first = tmp10[0];
  let closure_5 = tmp10[1];
  let obj5 = require("module_1659");
  sharedValue = obj5.useSharedValue(0);
  const effect = first.useEffect(() => {
    const timeout = setTimeout(() => closure_1_5(true), 80);
    return () => clearTimeout(closure_0);
  }, []);
  let items1 = [sharedValue, stateFromStores, first];
  const effect1 = first.useEffect(() => {
    const tmp = stateFromStores;
    if (!tmp) {
      const tmp2 = first;
      if (tmp2) {
        const result = sharedValue.set(0);
        set = sharedValue.set;
        const withRepeat = _mod1659.withRepeat;
        _mod1659;
        const withSequence = _mod1659.withSequence;
        _mod1659;
        let obj = { duration: 1400, easing: _mod1659.Easing.linear };
        const withTiming = timing_timing.withTiming;
        timing_timing;
        const withTimingResult = withTiming(1, obj);
        const withDelay = _mod1659.withDelay;
        _mod1659;
        const obj2 = timing_timing;
        const result1 = set(withRepeat(withSequence(withTimingResult, withDelay(350, obj2.withTiming(0, { duration: 0 }))), -1, false));
        return () => {
          const obj = closure_0(dependencyMap[10]);
          return obj.cancelAnimation(sharedValue);
        };
      }
    }
  }, items1);
  let obj6 = require("module_1659");
  let items2 = [closure_10, tmp8, sharedValue];
  let c0;
  let c1;
  [tmp15, tmp16, tmp17] = items2;
  class DiscoverFeedSkeletonTsx1 {
    constructor() {
      let items;
      let result;
      const obj = { transform: items };
      const obj2 = { translateX: result * (1 - _undefined.get()) };
      result = -2 * c0;
      items = [obj2];
      return obj;
    }
  }
  let items3 = [tmp16, tmp17];
  DiscoverFeedSkeletonTsx1.__closure = items3;
  DiscoverFeedSkeletonTsx1.__workletHash = 13926202515563;
  DiscoverFeedSkeletonTsx1.__initData = tmp15;
  const obj7 = {
    children: Array.from({ length: 3 }, (arg0, arg1) => {
      let items;
      let items1;
      let items2;
      let items3;
      let items4;
      let items5;
      const obj3 = { style: items };
      items = [, ];
      const obj = { style: closure_0.group, children: items5 };
      const obj2 = { style: closure_0.identity, children: items1 };
      ({ shape: arr[0], icon: arr[1] } = closure_0);
      items1 = [metroImportDefault(View, obj3), ];
      const obj5 = { style: items2 };
      items2 = [, ];
      const obj4 = { style: closure_0.labels, children: items3 };
      ({ shape: arr3[0], title: arr3[1] } = closure_0);
      items3 = [metroImportDefault(View, obj5), ];
      const obj6 = { style: items4 };
      items4 = [, ];
      ({ shape: arr5[0], subtitle: arr5[1] } = closure_0);
      items3[1] = metroImportDefault(View, obj6);
      items1[1] = metroImportAll(View, obj4);
      items5 = [metroImportAll(View, obj2), ];
      const items6 = [, , ];
      ({ shape: arr7[0], art: arr7[1] } = closure_0);
      const tmp5 = closure_1 && closure_0.shortArt;
      items6[2] = tmp5;
      items5[1] = metroImportDefault(View, { style: items6 });
      return metroImportAll(View, obj, arg1);
    })
  };
  const animatedStyle = obj6.useAnimatedStyle(DiscoverFeedSkeletonTsx1);
  const obj8 = {
    style: tmp.container,
    onLayout(nativeEvent) {
      return dependencyMap(nativeEvent.nativeEvent.layout.width);
    },
    accessible: true,
    accessibilityLabel: intl.string(_modDef2689["71GnER"]),
    accessibilityState: { busy: true },
    accessibilityLiveRegion: "polite",
    children: closure_7(tmp4Result, obj9)
  };
  const tmp21 = closure_7(closure_5, obj7);
  intl = tmp2(1113).intl;
  let items4 = [tmp.fill, ];
  let staticFill = stateFromStores;
  obj9 = { style: tmp.masked, maskElement: tmp21, children: closure_7(closure_5, obj10) };
  tmp4Result = _modDef6924;
  if (!stateFromStores) {
    staticFill = !first;
  }
  if (!staticFill) {
    staticFill = tmp8 <= 0;
  }
  if (staticFill) {
    staticFill = tmp.staticFill;
  }
  obj10 = { style: items4, children: tmp19Result };
  items4[1] = staticFill;
  tmp19Result = !stateFromStores && first && tmp8 > 0;
  if (tmp19Result) {
    const obj11 = { style: items5, children: closure_7(LinearGradientDefault, obj13) };
    items5 = [tmp.band, , ];
    const obj12 = { width: 3 * tmp8 };
    items5[1] = obj12;
    items5[2] = animatedStyle;
    View = tmp4(1659).View;
    obj13 = { colors: items6, start: { x: 0, y: 0 }, end: { x: 1, y: 0 }, style: tmp.gradient };
    items6 = [token, token1, token];
    tmp19Result = tmp19(View, obj11);
  }
  return closure_7(closure_5, obj8);
};
