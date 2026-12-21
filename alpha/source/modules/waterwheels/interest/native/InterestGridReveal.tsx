// Module ID: 15644
// Function ID: 15645
// Name: InterestGridReveal
// Dependencies: [32, 19, 17, 15622, 21, 5299, 1661, 5853, 6763, 1714, 1114, 15625, 15642, 15643, 2]
// Exports: default

// Module 15644 (InterestGridReveal)
import _mod1661 from "module_1661" /* 1661 */;
import InterestGamePickerConstants from "InterestGamePickerConstants" /* 15622 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5299 */;
import size_mod from "module_2" /* 2 */;

let set;

let c9;
let hasOwnProperty;
let metroImportAll;
let metroRequire;
function GridReveal(games) {
  let children;
  let closure_10;
  let gridStyle;
  let intl;
  let items10;
  let items7;
  let items8;
  let items9;
  let obj3;
  let obj6;
  let onRevealedChange;
  let sidePadding;
  let str;
  let str2;
  let str3;
  let tmp16;
  let tmp17;
  let tmp19;
  let tmp20;
  let tmp24;
  games = games.games;
  const columns = games.columns;
  const tileWidth = games.tileWidth;
  const columnGap = games.columnGap;
  const radius = games.radius;
  ({ gridStyle, onRevealedChange } = games);
  let ref;
  let sharedValue;
  ({ sidePadding, children } = games);
  let tmp = ref();
  const row = tmp;
  let obj = radius;
  let num = 0;
  let tmp2 = columnGap(radius.useState(0 === games.length), 2);
  const accessibilityElementsHidden = tmp2[0];
  let closure_8 = tmp2[1];
  let items = [onRevealedChange, accessibilityElementsHidden];
  const layoutEffect = radius.useLayoutEffect(() => {
    if (onRevealedChange != null) {
      tmp(first);
    }
  }, items);
  const tmp5 = columnGap(radius.useState(!accessibilityElementsHidden), 2);
  let first1 = tmp5[0];
  context = tmp5[1];
  const useRef = radius.useRef;
  let substr = games.slice(0, 9);
  set = new Set(substr.map((id) => id.id));
  ref = useRef(set);
  const ref2 = radius.useRef(null);
  const effect = radius.useEffect(() => {
    const abortController = new AbortController();
    ref2.current = abortController;
    return () => abortController.abort();
  }, []);
  let items1 = [accessibilityElementsHidden];
  const callback = radius.useCallback((arg0) => {
    const current = ref2.current;
    let aborted;
    if (current != null) {
      aborted = current.signal.aborted;
    }
    let deleteResult = true !== aborted;
    if (deleteResult) {
      const current2 = ref.current;
      deleteResult = current2.delete(arg0);
    }
    if (deleteResult) {
      deleteResult = 0 === ref.current.size;
    }
    if (deleteResult) {
      closure_8(true);
    }
  }, []);
  const effect1 = radius.useEffect(() => {
    let closure_0;
    if (!first) {
      const _setTimeout = setTimeout;
      const timeout = setTimeout(() => closure_1_8(true), 2400);
      return () => clearTimeout(closure_0);
    }
  }, items1);
  const tmp12 = tileWidth;
  const tmp13 = games(tileWidth[6]);
  const useSharedValue = tmp13.useSharedValue;
  if (accessibilityElementsHidden) {
    num = 1;
  }
  sharedValue = useSharedValue(num);
  const items2 = [sharedValue, accessibilityElementsHidden, first1];
  const effect2 = obj.useEffect(function() {
    let tmp12;
    let tmp13;
    let tmp14;
    let tmp = first;
    if (tmp) {
      const tmp2 = first1;
      if (tmp2) {
        const _AbortController = AbortController;
        const self = this;
        const self2 = this;
        const abortController = new AbortController();
        set = sharedValue.set;
        const withTiming = games(tileWidth[7]).withTiming;
        const tmp9 = games(tileWidth[7]);
        const timingFast = games(tileWidth[8]).timingFast;
        const items = [
          ref2,
          games(tileWidth[9]).scheduleOnRN,
          () => {
                if (!abortController.signal.aborted) {
                  closure_10(false);
                }
              }
        ];
        let c0;
        let c1;
        [tmp12, tmp13, tmp14] = items;
        class InterestGridRevealTsx1 {
          constructor(arg0) {
            const tmp = arg0;
            if (tmp) {
              _undefined(c1);
            }
          }
        }
        const items1 = [tmp13, tmp14];
        InterestGridRevealTsx1.__closure = items1;
        InterestGridRevealTsx1.__workletHash = 4095816174048;
        InterestGridRevealTsx1.__initData = tmp12;
        const result = set(withTiming(1, timingFast, "respect-motion-settings", InterestGridRevealTsx1));
        return () => {
          abortController.abort();
          const obj = _mod1661;
          obj.cancelAnimation(sharedValue);
        };
      }
    }
  }, items2);
  const items3 = [sharedValue, sharedValue];
  let c0;
  [tmp16, tmp17] = items3;
  const tmp11Result = games(tmp12[6]);
  class InterestGridRevealTsx2 {
    constructor() {
      const obj = { opacity: _undefined.get() };
      return obj;
    }
  }
  const items4 = [tmp17];
  InterestGridRevealTsx2.__closure = items4;
  InterestGridRevealTsx2.__workletHash = 15865553337744;
  InterestGridRevealTsx2.__initData = tmp16;
  const animatedStyle = tmp11Result.useAnimatedStyle(InterestGridRevealTsx2);
  const items5 = [closure_14, sharedValue];
  c0 = undefined;
  [tmp19, tmp20] = items5;
  const tmp11Result2 = games(tmp12[6]);
  class InterestGridRevealTsx3 {
    constructor() {
      const obj = { opacity: 1 - _undefined.get() };
      return obj;
    }
  }
  const items6 = [tmp20];
  InterestGridRevealTsx3.__closure = items6;
  InterestGridRevealTsx3.__workletHash = 10211137797453;
  InterestGridRevealTsx3.__initData = tmp19;
  let obj2 = { value: callback, children: first1(tmp24, obj3) };
  obj3 = { style: tmp.container, children: items8 };
  const animatedStyle1 = tmp11Result2.useAnimatedStyle(InterestGridRevealTsx3);
  const Provider = context.Provider;
  let obj4 = { style: items7, pointerEvents: str, accessibilityElementsHidden: !accessibilityElementsHidden, importantForAccessibility: str2, children };
  items7 = [gridStyle, animatedStyle];
  str = "none";
  const View = columns(tmp12[6]).View;
  tmp24 = row;
  if (accessibilityElementsHidden) {
    str = "auto";
  }
  str2 = "no-hide-descendants";
  if (accessibilityElementsHidden) {
    str2 = "auto";
  }
  items8 = [closure_8(View, obj4), ];
  if (first1) {
    const obj5 = { pointerEvents: "none", accessible: !accessibilityElementsHidden, accessibilityLabel: intl.string(games(tmp12[10]).t.ZTNur7), accessibilityState: obj6, accessibilityElementsHidden, importantForAccessibility: str3, style: items9, children: items10 };
    const View2 = tmp25(tmp12[6]).View;
    intl = tmp11(tmp12[10]).intl;
    str3 = "auto";
    obj6 = { busy: !accessibilityElementsHidden };
    if (accessibilityElementsHidden) {
      str3 = "no-hide-descendants";
    }
    items9 = [gridStyle, tmp.ghosts, animatedStyle1];
    const _Array = Array;
    const _Math = Math;
    const obj7 = { length: Math.ceil(games.length / columns) };
    items10 = [
      from(obj7, (arg0, arg1) => {
          let fill;
          let items;
          let substr;
          let width;
          let obj = {
            style: items,
            children: substr.map((id) => {
              let items;
              let items1;
              const obj = { style: size, children: items1 };
              size = { width, height: onRevealedChange.roundToNearestPixel(width / first) };
              const obj2 = { style: items };
              items = [fill.fill, ];
              const obj3 = { borderRadius: radius };
              items[1] = obj3;
              items1 = [closure_8(columns(tileWidth[11]), obj2), ];
              const obj4 = { radius };
              items1[1] = closure_8(columns(tileWidth[12]), obj4);
              return first1(row, obj, id.id);
            })
          };
          items = [row.row, ];
          let obj2 = { columnGap };
          items[1] = obj2;
          substr = games.slice(arg1 * columns, (arg1 + 1) * columns);
          return metroImportAll(metroRequire, obj, arg1);
        }),

    ];
    const obj8 = { count: games.length, columns, sidePadding, tileWidth, columnGap, radius };
    items10[1] = closure_8(columns(tmp12[13]), obj8);
    first1 = tmp23(View2, obj5);
  }
  items8[1] = first1;
  return closure_8(Provider, obj2);
}
({ PixelRatio: hasOwnProperty, View: metroRequire } = react_native);
const TILE_ASPECT_RATIO = InterestGamePickerConstants.TILE_ASPECT_RATIO;
({ jsx: metroImportAll, jsxs: c9 } = Fragment);
let context = react.createContext(() => {

});
let closure_11 = createStyles.createStyles({ container: { position: "relative" }, ghosts: { position: "absolute", top: 0, left: 0, right: 0 }, fill: { flex: 1 }, row: { flexDirection: "row" } });
let closure_12 = { code: "(function InterestGridRevealTsx1(finished){let[scheduleOnRN,removeGhosts]=this.__closure;if(finished){scheduleOnRN(removeGhosts);}})" };
let closure_13 = { code: "(function InterestGridRevealTsx2(){let[progress]=this.__closure;return{opacity:progress.get()};})" };
let closure_14 = { code: "(function InterestGridRevealTsx3(){let[progress]=this.__closure;return{opacity:1-progress.get()};})" };
let size = size_mod;
let result = size.fileFinishedImporting("modules/waterwheels/interest/native/InterestGridReveal.tsx");

export default function InterestGridReveal(games) {
  games = games.games;
  const substr = games.slice(0, 9);
  const obj = {};
  const json = stringify(substr.map((id) => id.id));
  const merged = Object.assign(games);
  return metroImportAll(GridReveal, obj, json);
};
export const InterestGridReadyContext = context;
