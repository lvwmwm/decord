// Module ID: 18638
// Function ID: 18639
// Name: NumericRatingSelector
// Dependencies: [19, 17, 21, 5188, 575, 5250, 5710, 5709, 2]
// Exports: default

// Module 18638 (NumericRatingSelector)
import nativeDefault from "native" /* 575 */;
import react_native from "react-native" /* 5250 */;
import Stack_Stack from "Stack/Stack" /* 5709 */;
import Text_Text from "Text/Text" /* 5710 */;
import react from "react" /* 19 */;
import react_native2 from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5188 */;
import size_mod from "module_2" /* 2 */;

let c3;
let closure_4;
let hasOwnProperty;
let metroRequire;
let obj2;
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
let obj = { scale: obj2, row: { flexDirection: "row", justifyContent: "center", gap: nativeDefault.space.PX_8 }, score: size, selected: { backgroundColor: nativeDefault.colors.TOGGLEBUTTON_BACKGROUND_SELECTED, borderColor: nativeDefault.colors.TOGGLEBUTTON_BORDER_SELECTED }, pressed: { backgroundColor: nativeDefault.colors.INTERACTIVE_BACKGROUND_ACTIVE } };
obj2 = { gap: nativeDefault.space.PX_8, direction: "ltr" };
createStyles = createStyles.createStyles;
({ flexDirection: "row", justifyContent: "center", gap: nativeDefault.space.PX_8 });
size = { width: nativeDefault.space.PX_48, height: nativeDefault.space.PX_48, borderRadius: nativeDefault.radii.sm, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_STRONG, backgroundColor: nativeDefault.colors.INTERACTIVE_BACKGROUND_DEFAULT, alignItems: "center", justifyContent: "center" };
({ backgroundColor: nativeDefault.colors.TOGGLEBUTTON_BACKGROUND_SELECTED, borderColor: nativeDefault.colors.TOGGLEBUTTON_BORDER_SELECTED });
({ backgroundColor: nativeDefault.colors.INTERACTIVE_BACKGROUND_ACTIVE });
let closure_8 = createStyles(obj);
size = size_mod;
const result = size.fileFinishedImporting("modules/feedback/native/NumericRatingSelector.tsx");

export default function NumericRatingSelector(arg0) {
  let items1;
  let label;
  let scaleDescription;
  ({ value: require, onChange: importDefault, label, scaleDescription, getScoreLabel: dependencyMap } = arg0);
  const tmp = closure_8();
  const row = tmp;
  let obj = { spacing: nativeDefault.space.PX_16, children: items };
  const Stack = Stack_Stack.Stack;
  items = [closure_5(Text_Text.Text, { variant: "heading-lg/semibold", accessibilityRole: "header", children: label }), ];
  const obj2 = { style: tmp.scale, accessibilityRole: "radiogroup", accessibilityLabel: label, accessibilityHint: scaleDescription, children: items1 };
  items1 = [
    closure_5(Text_Text.Text, { variant: "body-xs/normal", color: "text-subtle", importantForAccessibility: "no", accessibilityElementsHidden: true, children: scaleDescription }),
    items.map((arr, index) => {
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
    })
  ];
  items[1] = closure_6(closure_4, obj2);
  return closure_6(Stack, obj);
};
