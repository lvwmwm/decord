// Module ID: 18275
// Function ID: 18276
// Name: DiscoverFeedSkeleton
// Dependencies: [32, 19, 17, 5155, 21, 5154, 575, 504, 5663, 1657, 5698, 1112, 2711, 6827, 5699, 2]
// Exports: default

// Module 18275 (DiscoverFeedSkeleton)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import _mod1657 from "module_1657" /* 1657 */;
import timing_timing from "timing/timing" /* 5698 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5155 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5154 */;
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
let size3;
let View = react_native.View;
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
let createStyles = createStyles_mod;
let obj = { container: obj2, group: obj3, identity: obj4, labels: obj5, shape: obj6, icon: size, title: size1, subtitle: size2, action: size3, art: obj7, masked: { flex: 1 }, fill: obj8, band: { height: "100%" }, gradient: { flex: 1 } };
obj2 = { flex: 1, paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_16, overflow: "hidden" };
createStyles = createStyles.createStyles;
obj3 = { gap: nativeDefault.space.PX_8, marginBottom: nativeDefault.space.PX_16 };
obj4 = { height: nativeDefault.space.PX_40, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
obj5 = { flex: 1, gap: nativeDefault.space.PX_8 };
obj6 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST, borderRadius: nativeDefault.radii.xs };
size = { width: nativeDefault.space.PX_40, height: nativeDefault.space.PX_40 };
size1 = { width: "64%", height: nativeDefault.space.PX_16 };
size2 = { width: "48%", height: nativeDefault.space.PX_12 };
size3 = { width: nativeDefault.space.PX_48, height: nativeDefault.space.PX_32 };
obj7 = { height: nativeDefault.space.PX_192 - nativeDefault.space.PX_4, borderRadius: nativeDefault.radii.md };
obj8 = { flex: 1, overflow: "hidden", backgroundColor: nativeDefault.colors.BACKGROUND_MOD_MUTED };
let closure_9 = createStyles(obj);
let closure_10 = { code: "(function DiscoverFeedSkeletonTsx1(){let[width,progress]=this.__closure;return{transform:[{translateX:-2*width*(1-progress.get())}]};})" };
size = size_mod;
let result = size.fileFinishedImporting("modules/waterwheels/discover/native/DiscoverFeedSkeleton.tsx");

export default function DiscoverFeedSkeleton() {
  let closure_0;
  let intl;
  let items4;
  let items5;
  let obj12;
  let obj8;
  let obj9;
  let sharedValue;
  let stateFromStores;
  let tmp12;
  let tmp13;
  let tmp14;
  let tmp16Result;
  let tmp3;
  let tmp7Result;
  let useReducedMotion;
  let tmp = closure_9();
  _require = tmp;
  [tmp3, importDefault] = sharedValue(react.useState(0), 2);
  const tmp2 = sharedValue(react.useState(0), 2);
  let obj = require("get initialized");
  let items = [AccessibilityStore];
  stateFromStores = obj.useStateFromStores(items, () => useReducedMotion.useReducedMotion);
  let obj2 = require("useToken");
  const tmp7 = importDefault;
  const token = obj2.useToken(require("native").colors.BACKGROUND_MOD_MUTED);
  let obj3 = require("useToken");
  const token1 = obj3.useToken(require("native").colors.BACKGROUND_MOD_SUBTLE);
  let obj4 = require("module_1657");
  sharedValue = obj4.useSharedValue(0);
  let items1 = [sharedValue, stateFromStores];
  const effect = react.useEffect(() => {
    const tmp = stateFromStores;
    if (!tmp) {
      const result = sharedValue.set(0);
      set = sharedValue.set;
      const withRepeat = _mod1657.withRepeat;
      _mod1657;
      const withSequence = _mod1657.withSequence;
      _mod1657;
      let obj = { duration: 1400, easing: _mod1657.Easing.linear };
      const withTiming = timing_timing.withTiming;
      timing_timing;
      const withTimingResult = withTiming(1, obj);
      const withDelay = _mod1657.withDelay;
      _mod1657;
      const obj2 = timing_timing;
      const result1 = set(withRepeat(withSequence(withTimingResult, withDelay(350, obj2.withTiming(0, { duration: 0 }))), -1, false));
      return () => {
        const obj = closure_0(stateFromStores[9]);
        return obj.cancelAnimation(sharedValue);
      };
    }
  }, items1);
  let obj5 = require("module_1657");
  let items2 = [closure_10, tmp3, sharedValue];
  let c0;
  let c1;
  [tmp12, tmp13, tmp14] = items2;
  const tmp4 = _require;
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
  let items3 = [tmp13, tmp14];
  DiscoverFeedSkeletonTsx1.__closure = items3;
  DiscoverFeedSkeletonTsx1.__workletHash = 13926202515563;
  DiscoverFeedSkeletonTsx1.__initData = tmp12;
  let obj6 = {
    children: Array.from({ length: 3 }, (arg0, arg1) => {
      let items;
      let items1;
      let items2;
      let items3;
      let items4;
      let items5;
      let items6;
      let items7;
      const obj3 = { style: items };
      items = [, ];
      const obj = { style: closure_0.group, children: items6 };
      const obj2 = { style: closure_0.identity, children: items1 };
      ({ shape: arr[0], icon: arr[1] } = closure_0);
      items1 = [metroImportDefault(View, obj3), , ];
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
      const obj7 = { style: items5 };
      items5 = [, ];
      ({ shape: arr6[0], action: arr6[1] } = closure_0);
      items1[2] = metroImportDefault(View, obj7);
      items6 = [metroImportAll(View, obj2), ];
      const obj8 = { style: items7 };
      items7 = [, ];
      ({ shape: arr8[0], art: arr8[1] } = closure_0);
      items6[1] = metroImportDefault(View, obj8);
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
    accessibilityLabel: intl.string(tmp7(tmp5[12])["71GnER"]),
    accessibilityState: { busy: true },
    accessibilityLiveRegion: "polite",
    children: closure_7(tmp7Result, obj8)
  };
  const tmp18 = closure_7(View, obj6);
  intl = tmp4(tmp5[11]).intl;
  obj8 = { style: tmp.masked, maskElement: tmp18, children: closure_7(View, obj9) };
  obj9 = { style: tmp.fill, children: tmp16Result };
  tmp16Result = !stateFromStores;
  tmp7Result = tmp7(stateFromStores[13]);
  if (!stateFromStores) {
    tmp16Result = tmp3 > 0;
  }
  if (tmp16Result) {
    const obj10 = { style: items4, children: closure_7(tmp7(stateFromStores[14]), obj12) };
    items4 = [tmp.band, , ];
    const obj11 = { width: 3 * tmp3 };
    items4[1] = obj11;
    items4[2] = animatedStyle;
    View = tmp7(tmp5[9]).View;
    obj12 = { colors: items5, start: { x: 0, y: 0 }, end: { x: 1, y: 0 }, style: tmp.gradient };
    items5 = [token, token1, token];
    tmp16Result = tmp16(View, obj10);
  }
  return closure_7(View, obj7);
};
