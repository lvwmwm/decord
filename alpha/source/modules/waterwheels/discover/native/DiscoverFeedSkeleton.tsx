// Module ID: 18453
// Function ID: 18454
// Name: DiscoverFeedSkeleton
// Dependencies: [32, 19, 17, 5187, 21, 5186, 575, 5698, 504, 1658, 5733, 1113, 2682, 6867, 5734, 2]
// Exports: default

// Module 18453 (DiscoverFeedSkeleton)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import _mod1658 from "module_1658" /* 1658 */;
import timing_timing from "timing/timing" /* 5733 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5187 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5186 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, set;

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
let react = react_mod;
let View = react_native.View;
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
let createStyles = createStyles_mod;
let obj = { container: obj2, group: obj3, identity: obj4, labels: obj5, shape: obj6, icon: size, title: size1, subtitle: size2, art: obj7, masked: { flex: 1 }, fill: { flex: 1, overflow: "hidden" }, staticFill: obj8, band: { height: "100%" }, gradient: { flex: 1 } };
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
  let closure_4;
  let first;
  let intl;
  let items5;
  let items6;
  let obj12;
  let obj8;
  let obj9;
  let stateFromStores;
  let tmp15;
  let tmp16;
  let tmp17;
  let tmp19Result;
  let tmp4Result;
  let tmp8;
  let useReducedMotion;
  let tmp = closure_9();
  _require = tmp;
  let tmp2 = _require;
  let obj = require("useToken");
  const token = obj.useToken(require("native").colors.BACKGROUND_MOD_MUTED);
  let obj2 = require("useToken");
  const token1 = obj2.useToken(require("native").colors.BACKGROUND_MOD_SUBTLE);
  const tmp7 = first(react.useState(0), 2);
  [tmp8, importDefault] = tmp7;
  let obj3 = require("get initialized");
  let items = [AccessibilityStore];
  stateFromStores = obj3.useStateFromStores(items, () => useReducedMotion.useReducedMotion);
  const tmp10 = first(react.useState(false), 2);
  first = tmp10[0];
  react = tmp10[1];
  let obj4 = require("module_1658");
  const sharedValue = obj4.useSharedValue(0);
  const effect = react.useEffect(() => {
    const timeout = setTimeout(() => closure_1_4(true), 80);
    return () => clearTimeout(closure_0);
  }, []);
  let items1 = [sharedValue, stateFromStores, first];
  const effect1 = react.useEffect(() => {
    const tmp = stateFromStores;
    if (!tmp) {
      const tmp2 = first;
      if (tmp2) {
        const result = sharedValue.set(0);
        set = sharedValue.set;
        const withRepeat = _mod1658.withRepeat;
        _mod1658;
        const withSequence = _mod1658.withSequence;
        _mod1658;
        let obj = { duration: 1400, easing: _mod1658.Easing.linear };
        const withTiming = timing_timing.withTiming;
        timing_timing;
        const withTimingResult = withTiming(1, obj);
        const withDelay = _mod1658.withDelay;
        _mod1658;
        const obj2 = timing_timing;
        const result1 = set(withRepeat(withSequence(withTimingResult, withDelay(350, obj2.withTiming(0, { duration: 0 }))), -1, false));
        return () => {
          const obj = closure_0(stateFromStores[9]);
          return obj.cancelAnimation(sharedValue);
        };
      }
    }
  }, items1);
  let obj5 = require("module_1658");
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
  let obj6 = {
    children: Array.from({ length: 3 }, (arg0, arg1) => {
      let items;
      let items1;
      let items2;
      let items3;
      let items4;
      let items5;
      let items6;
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
      const obj7 = { style: items6 };
      items6 = [, ];
      ({ shape: arr7[0], art: arr7[1] } = closure_0);
      items5[1] = metroImportDefault(View, obj7);
      return metroImportAll(View, obj, arg1);
    })
  };
  const animatedStyle = obj5.useAnimatedStyle(DiscoverFeedSkeletonTsx1);
  let obj7 = {
    style: tmp.container,
    onLayout(nativeEvent) {
      return importDefault(nativeEvent.nativeEvent.layout.width);
    },
    accessible: true,
    accessibilityLabel: intl.string(require("module_2682")["71GnER"]),
    accessibilityState: { busy: true },
    accessibilityLiveRegion: "polite",
    children: closure_7(tmp4Result, obj8)
  };
  const tmp21 = closure_7(sharedValue, obj6);
  intl = tmp2(tmp3[11]).intl;
  let items4 = [tmp.fill, ];
  let staticFill = stateFromStores;
  obj8 = { style: tmp.masked, maskElement: tmp21, children: closure_7(sharedValue, obj9) };
  tmp4Result = require("module_6867");
  if (!stateFromStores) {
    staticFill = !first;
  }
  if (!staticFill) {
    staticFill = tmp8 <= 0;
  }
  if (staticFill) {
    staticFill = tmp.staticFill;
  }
  obj9 = { style: items4, children: tmp19Result };
  items4[1] = staticFill;
  tmp19Result = !stateFromStores && first && tmp8 > 0;
  if (tmp19Result) {
    const obj10 = { style: items5, children: closure_7(require("LinearGradient"), obj12) };
    items5 = [tmp.band, , ];
    const obj11 = { width: 3 * tmp8 };
    items5[1] = obj11;
    items5[2] = animatedStyle;
    View = tmp4(tmp3[9]).View;
    obj12 = { colors: items6, start: { x: 0, y: 0 }, end: { x: 1, y: 0 }, style: tmp.gradient };
    items6 = [token, token1, token];
    tmp19Result = tmp19(View, obj10);
  }
  return closure_7(sharedValue, obj7);
};
