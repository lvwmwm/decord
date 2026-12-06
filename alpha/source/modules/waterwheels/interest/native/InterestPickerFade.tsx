// Module ID: 18450
// Function ID: 18451
// Name: InterestPickerFade
// Dependencies: [32, 19, 17, 21, 5186, 1499, 5698, 575, 8040, 2]
// Exports: default

// Module 18450 (InterestPickerFade)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import useWindowDimensionsDefault from "useWindowDimensions" /* 1499 */;
import useToken from "useToken" /* 5698 */;
import inlineStyles from "inlineStyles" /* 8040 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5186 */;
import size_mod from "module_2" /* 2 */;

const inlineStylesDefault = inlineStyles;
let importDefault;

let metroImportDefault;
let metroRequire;
const View = react_native.View;
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
let items = [[0, 1], [0.93, 1], [0.9475, 0.84375], [0.965, 0.5], [0.9825, 0.15625], [1, 0]];
let items1 = [[0, 0], [0.875, 0], [0.885, 0.012], [0.9, 0.065], [0.9125, 0.15], [0.92, 0.2], [0.935, 0.34], [0.95, 0.55], [0.965, 0.76], [0.98, 0.91], [0.99, 0.98], [1, 1]];
let items2 = [[0, 0], [0.2, 0.04], [0.4, 0.2], [0.6, 0.5], [0.8, 0.86], [1, 1]];
let closure_11 = createStyles.createStyles({ band: { position: "absolute", bottom: 0, left: 0, right: 0, height: 180 } });
let size = size_mod;
let result = size.fileFinishedImporting("modules/waterwheels/interest/native/InterestPickerFade.tsx");

export default function InterestPickerFade() {
  let LinearGradient;
  let items3;
  let obj5;
  let stopColor;
  let tmp14Result;
  let tmp = closure_11();
  let tmp2 = _slicedToArray(react.useState(null), 2);
  [size, require] = tmp2;
  const str = react.useId();
  const replaced = str.replace(/:/g, "");
  const combined = "" + replaced + "-vertical";
  const combined1 = "" + replaced + "-curve";
  const combined2 = "" + replaced + "-hand-falloff";
  const height = useWindowDimensionsDefault({ ignoreKeyboard: true }).height;
  let obj = useToken;
  importDefault = obj.useToken(nativeDefault.colors.BACKGROUND_BASE_LOWEST);
  let num;
  if (size != null) {
    num = size.width;
  }
  if (num == null) {
    num = 0;
  }
  const result = num / 2;
  let num2;
  if (size != null) {
    num2 = size.height;
  }
  if (num2 == null) {
    num2 = 0;
  }
  const result1 = 5.666666666666667 * num2;
  let num3;
  if (size != null) {
    num3 = size.width;
  }
  if (num3 == null) {
    num3 = 0;
  }
  let num4;
  const result2 = 1.5 * num3;
  if (size != null) {
    num4 = size.height;
  }
  if (num4 == null) {
    num4 = 0;
  }
  const result3 = 5.333333333333333 * num4;
  const size1 = { width: "100%", height: "100%", accessible: false, children: items };
  const obj2 = { style: { height: Math.max(180, 0.38 * height) }, children: items1 };
  ({ height: Math.max(180, 0.38 * height) });
  const obj4 = { children: closure_6(LinearGradient, obj5) };
  const tmp7Result = inlineStylesDefault;
  const Defs = tmp9(8040).Defs;
  obj5 = {
    id: combined2,
    x1: "0%",
    y1: "0%",
    x2: "0%",
    y2: "100%",
    children: items2.map((item) => {
      let tmp;
      let tmp2;
      [tmp, tmp2] = item;
      const obj = { offset: tmp, stopColor, stopOpacity: tmp2 };
      return metroRequire(inlineStyles.Stop, obj, tmp);
    })
  };
  LinearGradient = tmp9(8040).LinearGradient;
  items = [closure_6(Defs, obj4), ];
  const size2 = { width: "100%", height: "100%", fill: "url(#" + combined2 + ")" };
  const Rect = tmp9(8040).Rect;
  items[1] = closure_6(Rect, size2);
  items1 = [closure_7(tmp7Result, size1), ];
  const obj6 = {
    style: tmp.band,
    onLayout(nativeEvent) {
      let height;
      let width;
      ({ width, height } = nativeEvent.nativeEvent.layout);
      let tmp2 = null;
      const tmp = require;
      if (width > 0) {
        tmp2 = null;
        if (height > 0) {
          size = { width, height };
          tmp2 = size;
        }
      }
      tmp(tmp2);
    },
    children: tmp14Result
  };
  tmp14Result = null != size;
  if (tmp14Result) {
    const size3 = { width: "100%", height: "100%", accessible: false, children: items3 };
    const obj7 = { children: items2 };
    const tmp7Result2 = inlineStylesDefault;
    const Defs2 = tmp9(8040).Defs;
    const obj8 = {
      id: combined,
      x1: "0%",
      y1: "0%",
      x2: "0%",
      y2: "100%",
      children: items.map((item) => {
          let tmp;
          let tmp2;
          [tmp, tmp2] = item;
          const obj = { offset: tmp, stopColor, stopOpacity: 1 - tmp2 };
          return metroRequire(inlineStyles.Stop, obj, tmp);
        })
    };
    const LinearGradient2 = tmp9(8040).LinearGradient;
    items2 = [closure_6(LinearGradient2, obj8), ];
    const _HermesInternal = HermesInternal;
    const obj9 = {
      id: combined1,
      gradientUnits: "userSpaceOnUse",
      cx: result,
      cy: result1,
      r: result3,
      gradientTransform: "translate(" + result + " " + result1 + ") scale(" + result2 / result3 + " 1) translate(" + -result + " " + -result1 + ")",
      children: items1.map((item) => {
          let tmp;
          let tmp2;
          [tmp, tmp2] = item;
          const obj = { offset: tmp, stopColor, stopOpacity: 1 - tmp2 };
          return metroRequire(inlineStyles.Stop, obj, tmp);
        })
    };
    const RadialGradient = tmp9(8040).RadialGradient;
    items2[1] = closure_6(RadialGradient, obj9);
    items3 = [closure_7(Defs2, obj7), , ];
    const size4 = { width: "100%", height: "100%", fill: "url(#" + combined + ")" };
    const _HermesInternal2 = HermesInternal;
    const Rect2 = tmp9(8040).Rect;
    items3[1] = closure_6(Rect2, size4);
    const size5 = { width: "100%", height: "100%", fill: "url(#" + combined1 + ")" };
    const _HermesInternal3 = HermesInternal;
    const Rect3 = tmp9(8040).Rect;
    items3[2] = closure_6(Rect3, size5);
    tmp14Result = tmp14(tmp7Result2, size3);
  }
  items1[1] = closure_6(View, obj6);
  return closure_7(View, obj2);
};
