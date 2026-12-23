// Module ID: 19200
// Function ID: 19201
// Name: NumericRatingSelector
// Dependencies: [19, 17, 21, 5396, 575, 5430, 5923, 5922, 2]
// Exports: default

// Module 19200 (NumericRatingSelector)
import nativeDefault from "native" /* 575 */;
import react_native from "react-native" /* 5430 */;
import Stack_Stack from "Stack/Stack" /* 5922 */;
import Text_Text from "Text/Text" /* 5923 */;
import react from "react" /* 19 */;
import react_native2 from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5396 */;
import size_mod from "module_2" /* 2 */;

let c3;
let closure_4;
let hasOwnProperty;
let metroRequire;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let size;
function Score(score) {
  let getScoreLabel;
  let value;
  score = score.score;
  const onChange = score.onChange;
  ({ value, getScoreLabel } = score);
  let closure_2 = closure_8();
  const tmp = value === score;
  let c3 = tmp;
  const obj2 = {
    accessibilityLabel: getScoreLabel(score),
    hitSlop: nativeDefault.space.PX_4,
    style(arg0) {
      let pressed;
      items = [score.score, ];
      const tmp3 = closure_3;
      if (tmp3) {
        pressed = tmp2.selected;
      } else if (tmp) {
        pressed = tmp2.pressed;
      }
      items[1] = pressed;
      return items;
    },
    onPress() {
      return onChange(score);
    },
    children: hasOwnProperty(Text_Text.Text, { variant: "body-md/semibold", color: "text-strong", lineClamp: 1, adjustsFontSizeToFit: true, children: score })
  };
  const obj = react_native;
  const merged = Object.assign(obj.useRadioA11yNative({ selected: tmp }));
  return hasOwnProperty(_false, obj2);
}
({ Pressable: c3, View: closure_4 } = react_native2);
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
const arr = Array.from({ length: 11 }, (arg0, arg1) => arg1);
let items = [arr.slice(0, 6), arr.slice(6)];
let createStyles = createStyles_mod;
let obj = { scale: obj2, scores: obj3, row: obj4, endpoints: obj5, endpoint: { flex: 1 }, endEndpoint: { flex: 1, textAlign: "right" }, score: size, selected: obj6, pressed: obj7 };
obj2 = { gap: nativeDefault.space.PX_8, direction: "ltr" };
createStyles = createStyles.createStyles;
obj3 = { alignSelf: "center", gap: nativeDefault.space.PX_8 };
obj4 = { flexDirection: "row", justifyContent: "center", gap: nativeDefault.space.PX_8 };
obj5 = { flexDirection: "row", gap: nativeDefault.space.PX_16, marginTop: nativeDefault.space.PX_4 };
size = { width: nativeDefault.space.PX_48, height: nativeDefault.space.PX_48, borderRadius: nativeDefault.radii.sm, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_STRONG, backgroundColor: nativeDefault.colors.INTERACTIVE_BACKGROUND_DEFAULT, alignItems: "center", justifyContent: "center" };
obj6 = { backgroundColor: nativeDefault.colors.TOGGLEBUTTON_BACKGROUND_SELECTED, borderColor: nativeDefault.colors.TOGGLEBUTTON_BORDER_SELECTED };
obj7 = { backgroundColor: nativeDefault.colors.INTERACTIVE_BACKGROUND_ACTIVE };
let closure_8 = createStyles(obj);
size = size_mod;
const result = size.fileFinishedImporting("modules/feedback/native/NumericRatingSelector.tsx");

export default function NumericRatingSelector(arg0) {
  let endpointLabels;
  let items1;
  let items2;
  let items3;
  let label;
  let scaleDescription;
  let scoreRows;
  ({ value: require, onChange: importDefault, label, scaleDescription, endpointLabels, getScoreLabel: dependencyMap, scoreRows } = arg0);
  if (scoreRows === undefined) {
    scoreRows = items;
  }
  const tmp = closure_8();
  const row = tmp;
  let obj = { spacing: nativeDefault.space.PX_16, children: items };
  const Stack = Stack_Stack.Stack;
  items = [closure_5(Text_Text.Text, { variant: "heading-lg/semibold", accessibilityRole: "header", children: label }), ];
  let tmp5Result = null;
  const obj2 = { style: tmp.scale, accessibilityRole: "radiogroup", accessibilityLabel: label, accessibilityHint: scaleDescription, children: items1 };
  if (null != scaleDescription) {
    const obj3 = { variant: "body-xs/normal", color: "text-subtle", importantForAccessibility: "no", accessibilityElementsHidden: true, children: scaleDescription };
    tmp5Result = tmp5(tmp3(5923).Text, obj3);
  }
  items1 = [tmp5Result, ];
  const obj4 = { style: tmp.scores, children: items2 };
  items2 = [
    scoreRows.map((arr, index) => {
      let getScoreLabel;
      let onChange;
      let value;
      let obj = {
        style: row.row,
        children: arr.map((score) => {
          const obj = { score, value, onChange, getScoreLabel };
          return closure_2_5(Score, obj, score);
        })
      };
      return hasOwnProperty(React3, obj, index);
    }),

  ];
  let tmp2Result = null;
  if (null != endpointLabels) {
    const obj5 = { style: tmp.endpoints, importantForAccessibility: "no-hide-descendants", accessibilityElementsHidden: true, children: items3 };
    const obj6 = { variant: "body-xs/normal", color: "text-subtle", style: tmp.endpoint, children: endpointLabels.low };
    items3 = [closure_5(Text_Text.Text, obj6), ];
    const obj7 = { variant: "body-xs/normal", color: "text-subtle", style: tmp.endEndpoint, children: endpointLabels.high };
    items3[1] = closure_5(Text_Text.Text, obj7);
    tmp2Result = tmp2(tmp6, obj5);
  }
  items2[1] = tmp2Result;
  items1[1] = closure_6(closure_4, obj4);
  items[1] = closure_6(closure_4, obj2);
  return closure_6(Stack, obj);
};
