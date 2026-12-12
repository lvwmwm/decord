// Module ID: 19510
// Function ID: 19511
// Name: ConjureProjectListGradient
// Dependencies: [19, 17, 21, 575, 5244, 5753, 5789, 8108, 2]

// Module 19510 (ConjureProjectListGradient)
import nativeDefault from "native" /* 575 */;
import useToken from "useToken" /* 5753 */;
import LinearGradientDefault from "LinearGradient" /* 5789 */;
import inlineStyles from "inlineStyles" /* 8108 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5244 */;
import size_mod from "module_2" /* 2 */;

const inlineStylesDefault = inlineStyles;

let c3;
let closure_4;
let hasOwnProperty;
let metroRequire;
({ StyleSheet: c3, View: closure_4 } = react_native);
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
const start = { x: 0, y: 0.5 };
const end = { x: 1, y: 0.5 };
const conjureProjectListFalloff = "conjureProjectListFalloff";
const result = 2 * nativeDefault.space.PX_192;
let obj = { gradient: { position: "absolute", top: 0, left: 0, right: 0, height: result } };
let closure_10 = createStyles.createStyles(obj);
const memoResult = react.memo(function ConjureProjectListGradient() {
  let RadialGradient;
  let items;
  let items1;
  let items2;
  let items3;
  let obj8;
  const tmp = closure_10();
  const obj = useToken;
  const token = obj.useToken(nativeDefault.colors.EXPRESSIVE_GRADIENT_BLUE_START);
  const obj2 = useToken;
  const token1 = obj2.useToken(nativeDefault.colors.EXPRESSIVE_GRADIENT_BLUE_END);
  const obj3 = useToken;
  const token2 = obj3.useToken(nativeDefault.colors.BACKGROUND_BASE_LOWEST);
  const obj5 = { style: _false.absoluteFill, colors: items, start, end };
  items = [token, token1];
  const obj4 = { style: tmp.gradient, pointerEvents: "none", accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: items1 };
  items1 = [hasOwnProperty(LinearGradientDefault, obj5), ];
  const obj6 = { style: _false.absoluteFill, viewBox: "0 0 1 1", preserveAspectRatio: "none", children: items3 };
  const obj7 = { children: metroRequire(RadialGradient, obj8) };
  const tmp5 = inlineStylesDefault;
  const Defs = inlineStyles.Defs;
  obj8 = { id: conjureProjectListFalloff, gradientUnits: "userSpaceOnUse", cx: 0.5, cy: 1, r: 1, fx: 0.5, fy: 1, children: items2 };
  RadialGradient = inlineStyles.RadialGradient;
  items2 = [hasOwnProperty(inlineStyles.Stop, { offset: 0.6, stopColor: token2, stopOpacity: 1 }), hasOwnProperty(inlineStyles.Stop, { offset: 1, stopColor: token2, stopOpacity: 0 })];
  items3 = [hasOwnProperty(Defs, obj7), ];
  size = { width: 1, height: 1, fill: "url(#" + conjureProjectListFalloff + ")" };
  const Rect = inlineStyles.Rect;
  items3[1] = hasOwnProperty(Rect, size);
  items1[1] = metroRequire(tmp5, obj6);
  return metroRequire(React3, obj4);
});
let size = size_mod;
const result1 = size.fileFinishedImporting("modules/conjure/projects/native/ConjureProjectListGradient.tsx");

export default memoResult;
