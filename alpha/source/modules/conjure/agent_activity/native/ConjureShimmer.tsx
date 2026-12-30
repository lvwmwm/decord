// Module ID: 19693
// Function ID: 19694
// Name: ConjureShimmer
// Dependencies: [32, 19, 17, 5399, 2127, 21, 5398, 504, 1662, 5952, 671, 7091, 5953, 2]
// Exports: default

// Module 19693 (ConjureShimmer)
import _modDef671 from "module_671" /* 671 */;
import _mod1662 from "module_1662" /* 1662 */;
import timing_timing from "timing/timing" /* 5952 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import AccessibilityStore from "AccessibilityStore" /* 5399 */;
import AppStateStore from "AppStateStore" /* 2127 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let importDefault, set;

let c10;
let c9;
let hasOwnProperty;
let metroRequire;
({ StyleSheet: hasOwnProperty, View: metroRequire } = react_native);
({ jsx: c9, jsxs: c10 } = Fragment);
const locations = [0, 0.4, 0.5, 0.6, 1];
const start = { x: 0, y: 0.5 };
const end = { x: 1, y: 0.5 };
let closure_14 = createStyles.createStyles({ root: { position: "relative" }, band: { position: "absolute", top: 0, bottom: 0 }, fill: { flex: 1 } });
let closure_15 = { code: "(function ConjureShimmerTsx1(){let[bandWidth,progress,width]=this.__closure;return{transform:[{translateX:-bandWidth+progress.get()*(bandWidth+width)}]};})" };
let result = size.fileFinishedImporting("modules/conjure/agent_activity/native/ConjureShimmer.tsx");

export default function ConjureShimmer(epoch) {
  let View;
  let _undefined;
  let c1;
  let items6;
  let items7;
  let live;
  let obj11;
  let obj7;
  let obj8;
  let obj9;
  let renderFace;
  let state;
  let tint;
  let tmp12;
  let tmp13;
  let tmp14;
  let tmp15;
  let tmp23;
  let tmp7;
  let useReducedMotion;
  ({ renderFace, live, tint } = epoch);
  let num = epoch.epoch;
  if (num === undefined) {
    num = 0;
  }
  importDefault = undefined;
  let sharedValue;
  live = undefined;
  let tmp = closure_14();
  let obj = tint(sharedValue[7]);
  let items = [AccessibilityStore];
  const stateFromStores = obj.useStateFromStores(items, () => useReducedMotion.useReducedMotion);
  let obj2 = tint(sharedValue[7]);
  const items1 = [AppStateStore];
  const stateFromStores1 = obj2.useStateFromStores(items1, () => "active" === state.getState(), []);
  [tmp7, c1] = live(react.useState(0), 2);
  live(react.useState(0), 2);
  const obj4 = tint(sharedValue[8]);
  sharedValue = obj4.useSharedValue(0);
  const tmp2 = tint;
  if (live) {
    live = stateFromStores1;
  }
  if (live) {
    live = !stateFromStores;
  }
  if (live) {
    live = tmp7 > 0;
  }
  const items2 = [live, num, sharedValue];
  const effect = obj3.useEffect(() => {
    let fn;
    const tmp = live;
    if (tmp) {
      const result = sharedValue.set(0);
      set = sharedValue.set;
      const withRepeat = _mod1662.withRepeat;
      _mod1662;
      const obj2 = { duration: 2000, easing: _mod1662.Easing.linear };
      const withTiming = timing_timing.withTiming;
      timing_timing;
      const result1 = set(withRepeat(withTiming(1, obj2), -1, false));
      fn = () => {
        const obj = tint(sharedValue[8]);
        return obj.cancelAnimation(closure_1_2);
      };
    } else {
      let obj = _mod1662;
      obj.cancelAnimation(sharedValue);
      const result2 = sharedValue.set(0);
    }
    return fn;
  }, items2);
  const items3 = [tint];
  let result = 4 * tmp7;
  const memo = obj3.useMemo(() => {
    const obj = _modDef671(tint);
    const alphaResult = obj.alpha(0);
    const cssResult = alphaResult.css();
    const items = [cssResult, cssResult, , , ];
    const alphaResult1 = obj.alpha(1);
    items[2] = alphaResult1.css();
    items[3] = cssResult;
    items[4] = cssResult;
    return items;
  }, items3);
  const items4 = [closure_15, result, sharedValue, tmp7];
  let c0;
  importDefault = undefined;
  let c2;
  [tmp12, tmp13, tmp14, tmp15] = items4;
  const tmp2Result = tmp2(sharedValue[8]);
  class ConjureShimmerTsx1 {
    constructor() {
      let items;
      const obj = { transform: items };
      const obj2 = { translateX: tmp + _undefined.get() * (c0 + c2) };
      items = [obj2];
      return obj;
    }
  }
  const items5 = [tmp13, tmp14, tmp15];
  ConjureShimmerTsx1.__closure = items5;
  ConjureShimmerTsx1.__workletHash = 6512928925171;
  ConjureShimmerTsx1.__initData = tmp12;
  const animatedStyle = tmp2Result.useAnimatedStyle(ConjureShimmerTsx1);
  const obj5 = {
    style: tmp.root,
    onLayout: react.useCallback((nativeEvent) => {
      let closure_0 = Math.round(nativeEvent.nativeEvent.layout.width);
      let tmp = _undefined((arg0) => {
        let tmp = closure_0;
        if (arg0 === closure_0) {
          tmp = arg0;
        }
        return tmp;
      });
    }, []),
    children: items6
  };
  items6 = [renderFace(), ];
  let tmp19 = null;
  const tmp17 = closure_10;
  if (live) {
    const obj6 = { style: closure_5.absoluteFill, pointerEvents: "none", accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: closure_9(tmp23, obj7) };
    obj7 = { style: closure_5.absoluteFill, androidRenderingMode: "software", maskElement: closure_9(closure_6, obj8), children: closure_9(View, obj9) };
    obj8 = { children: renderFace() };
    tmp23 = require("module_7091");
    obj9 = { style: items7, children: closure_9(require("LinearGradient"), obj11) };
    items7 = [tmp.band, , ];
    const obj10 = { width: result };
    items7[1] = obj10;
    items7[2] = animatedStyle;
    View = require("module_1662").View;
    obj11 = { style: tmp.fill, start, end, colors: memo, locations };
    tmp19 = closure_9(tmp18, obj6);
  }
  items6[1] = tmp19;
  return tmp17(closure_6, obj5);
};
