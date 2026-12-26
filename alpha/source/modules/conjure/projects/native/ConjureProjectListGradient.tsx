// Module ID: 19870
// Function ID: 19871
// Name: ConjureProjectListGradient
// Dependencies: [19, 17, 21, 575, 5398, 5916, 5952, 8278, 2]

// Module 19870 (ConjureProjectListGradient)
import nativeDefault from "native" /* 575 */;
import useToken from "useToken" /* 5916 */;
import LinearGradientDefault from "LinearGradient" /* 5952 */;
import inlineStyles from "inlineStyles" /* 8278 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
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
const memoResult = react.memo(function ConjureProjectListGradient(variant) {
  let RadialGradient;
  let items1;
  let items2;
  let items3;
  let items4;
  let obj10;
  let str = variant.variant;
  if (str === undefined) {
    str = "default";
  }
  const tmp = closure_10();
  const obj = useToken;
  const token = obj.useToken(nativeDefault.colors.EXPRESSIVE_GRADIENT_BLUE_START);
  const obj2 = useToken;
  const token1 = obj2.useToken(nativeDefault.colors.EXPRESSIVE_GRADIENT_BLUE_END);
  const obj3 = useToken;
  const token2 = obj3.useToken(nativeDefault.colors.TOAST_CRITICAL_BACKGROUND);
  const obj4 = useToken;
  const token3 = obj4.useToken(nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_CRITICAL);
  const obj5 = useToken;
  const token4 = obj5.useToken(nativeDefault.colors.BACKGROUND_BASE_LOWEST);
  if ("work" === str) {
    const items = [token2, token3];
    items1 = items;
  } else {
    items1 = [token, token1];
  }
  const obj6 = { style: tmp.gradient, pointerEvents: "none", accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: items2 };
  items2 = [, ];
  const obj7 = { style: _false.absoluteFill, colors: items1, start, end };
  items2[0] = hasOwnProperty(LinearGradientDefault, obj7);
  const obj8 = { style: _false.absoluteFill, viewBox: "0 0 1 1", preserveAspectRatio: "none", children: items4 };
  const obj9 = { children: metroRequire(RadialGradient, obj10) };
  const tmp4Result = inlineStylesDefault;
  const Defs = tmp2(8278).Defs;
  obj10 = { id: conjureProjectListFalloff, gradientUnits: "userSpaceOnUse", cx: 0.5, cy: 1, r: 1, fx: 0.5, fy: 1, children: items3 };
  RadialGradient = tmp2(8278).RadialGradient;
  items3 = [hasOwnProperty(inlineStyles.Stop, { offset: 0.6, stopColor: token4, stopOpacity: 1 }), hasOwnProperty(inlineStyles.Stop, { offset: 1, stopColor: token4, stopOpacity: 0 })];
  items4 = [hasOwnProperty(Defs, obj9), ];
  size = { width: 1, height: 1, fill: "url(#" + conjureProjectListFalloff + ")" };
  const Rect = tmp2(8278).Rect;
  items4[1] = hasOwnProperty(Rect, size);
  items2[1] = metroRequire(tmp4Result, obj8);
  return metroRequire(React3, obj6);
});
let size = size_mod;
const result1 = size.fileFinishedImporting("modules/conjure/projects/native/ConjureProjectListGradient.tsx");

export default memoResult;
