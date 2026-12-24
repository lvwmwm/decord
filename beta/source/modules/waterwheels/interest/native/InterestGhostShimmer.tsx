// Module ID: 15760
// Function ID: 15761
// Name: InterestGhostShimmer
// Dependencies: [32, 19, 17, 5397, 15739, 21, 5396, 575, 504, 5914, 1662, 5949, 7088, 15742, 5950, 2]
// Exports: default

// Module 15760 (InterestGhostShimmer)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import _mod1662 from "module_1662" /* 1662 */;
import timing_timing from "timing/timing" /* 5949 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import AccessibilityStore from "AccessibilityStore" /* 5397 */;
import InterestGamePickerConstants from "InterestGamePickerConstants" /* 15739 */;
import createStyles_mod from "createStyles" /* 5396 */;
import size_mod from "module_2" /* 2 */;

let set;

let hasOwnProperty;
let metroRequire;
let obj2;
let obj3;
({ PixelRatio: hasOwnProperty, View: metroRequire } = react_native);
const GRID_COVER_HAIRLINE_WIDTH = InterestGamePickerConstants.GRID_COVER_HAIRLINE_WIDTH;
const GRID_GAP = InterestGamePickerConstants.GRID_GAP;
const TILE_ASPECT_RATIO = InterestGamePickerConstants.TILE_ASPECT_RATIO;
const jsx = Fragment.jsx;
let createStyles = createStyles_mod;
let obj = { overlay: { position: "absolute", top: 0 }, maskGrid: { gap: GRID_GAP }, row: { flexDirection: "row" }, maskTile: obj2, base: obj3, band: { height: "100%" }, gradient: { flex: 1 } };
obj2 = { flex: 1, margin: GRID_COVER_HAIRLINE_WIDTH, backgroundColor: nativeDefault.colors.TEXT_STRONG };
createStyles = createStyles.createStyles;
obj3 = { flex: 1, overflow: "hidden", backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
let closure_12 = createStyles(obj);
let closure_13 = { code: "(function InterestGhostShimmerTsx1(){let[width,progress]=this.__closure;return{transform:[{translateX:-2*width*(1-progress.get())}]};})" };
let size = size_mod;
let result = size.fileFinishedImporting("modules/waterwheels/interest/native/InterestGhostShimmer.tsx");

export default function InterestGhostShimmer(count) {
  let obj7;
  let tmp18;
  let tmp19;
  let tmp20;
  count = count.count;
  const columns = count.columns;
  const tileWidth = count.tileWidth;
  const columnGap = count.columnGap;
  const radius = count.radius;
  let sharedValue;
  let c10;
  const sidePadding = count.sidePadding;
  let tmp = closure_12();
  const row = tmp;
  let tmp2 = tileWidth;
  let obj = count(tileWidth[8]);
  let items = [sharedValue];
  const stateFromStores = obj.useStateFromStores(items, () => sharedValue.useReducedMotion);
  let obj2 = count(tileWidth[9]);
  const token = obj2.useToken(columns(tileWidth[7]).colors.BACKGROUND_MOD_MUTED);
  let obj3 = count(tileWidth[9]);
  const token1 = obj3.useToken(columns(tileWidth[7]).colors.BACKGROUND_MOD_SUBTLE);
  const obj4 = count(tileWidth[10]);
  sharedValue = obj4.useSharedValue(0);
  const tmp8 = columnGap(radius.useState(false), 2);
  const first = tmp8[0];
  let closure_9 = tmp8[1];
  const sum = tileWidth * columns + columnGap * (columns - 1);
  const roundToNearestPixelResult = row.roundToNearestPixel(tileWidth / c10);
  c10 = roundToNearestPixelResult;
  const bound = Math.min(4, Math.ceil(count / columns));
  let result = bound * roundToNearestPixelResult;
  const sum1 = result + Math.max(0, bound - 1) * closure_9;
  const effect = radius.useEffect(() => {
    let closure_0;
    const timeout = setTimeout(() => closure_1_9(true), 80);
    return () => clearTimeout(closure_0);
  }, []);
  const items1 = [sharedValue, stateFromStores, first];
  const effect1 = radius.useEffect(() => {
    const tmp = first;
    if (tmp) {
      const tmp2 = stateFromStores;
      if (!tmp2) {
        const result = sharedValue.set(0);
        set = sharedValue.set;
        const withRepeat = _mod1662.withRepeat;
        _mod1662;
        const withSequence = _mod1662.withSequence;
        _mod1662;
        let obj = { duration: 1400, easing: _mod1662.Easing.linear };
        const withTiming = timing_timing.withTiming;
        timing_timing;
        const withTimingResult = withTiming(1, obj);
        const withDelay = _mod1662.withDelay;
        _mod1662;
        const obj2 = timing_timing;
        const result1 = set(withRepeat(withSequence(withTimingResult, withDelay(350, obj2.withTiming(0, { duration: 0 }))), -1, false));
        return () => {
          const obj = count(tileWidth[10]);
          return obj.cancelAnimation(sharedValue);
        };
      }
    }
  }, items1);
  count(tileWidth[10]);
  const items2 = [closure_13, sum, sharedValue];
  let c0;
  let c1;
  [tmp18, tmp19, tmp20] = items2;
  class InterestGhostShimmerTsx1 {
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
  const items3 = [tmp19, tmp20];
  InterestGhostShimmerTsx1.__closure = items3;
  InterestGhostShimmerTsx1.__workletHash = 3309217839551;
  InterestGhostShimmerTsx1.__initData = tmp18;
  let tmp22 = null;
  if (!stateFromStores) {
    tmp22 = null;
    if (first) {
      tmp22 = null;
      if (tileWidth > 0) {
        const items4 = [tmp.overlay, ];
        size = { left: sidePadding, width: sum, height: sum1 };
        items4[1] = size;
        ({
          style: tmp.maskGrid,
          children: Array.from(obj7, (arg0, arg1) => {
                  let height;
                  let maskTile;
                  let width;
                  let items = [row.row, ];
                  const obj2 = { columnGap };
                  items[1] = obj2;
                  let obj3 = { length: Math.min(columns, count - arg1 * columns) };
                  return <metroRequire key={arg1} style={items}>{Array.from(obj3, (arg0, arg1) => {
                    size = { width, height };
                    const items = [maskTile.maskTile, ];
                    const obj3 = { borderRadius: Math.max(0, radius - first) };
                    columns(tileWidth[13]);
                    items[1] = obj3;
                    return <stateFromStores key={arg1} style={size}>{null}</stateFromStores>;
                  })}</metroRequire>;
                })
        });
        const _Array = Array;
        obj7 = { length: bound };
        columns(tmp2[12]);
        const items5 = [tmp.band, , ];
        const obj10 = { width: 3 * sum };
        items5[1] = obj10;
        items5[2] = tmp21;
        const View = tmp4(tmp2[10]).View;
        const items6 = [token, token1, token];
        tmp22 = <tmp4Result pointerEvents="none" accessible={false} accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={items4} maskElement={null}>{null}</tmp4Result>;
      }
    }
  }
  return tmp22;
};
