// Module ID: 16498
// Function ID: 16499
// Name: ProfileEditorSelectField
// Dependencies: [19, 17, 21, 5189, 575, 6917, 6936, 1113, 12852, 2]
// Exports: default

// Module 16498 (ProfileEditorSelectField)
import nativeDefault from "native" /* 575 */;
import Input2 from "Input" /* 6917 */;
import InputFieldContainer2 from "InputFieldContainer" /* 6936 */;
import ChevronSmallDownIcon from "ChevronSmallDownIcon" /* 12852 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5189 */;
import size from "module_2" /* 2 */;

let c2;
let c3;
let closure_4;
let hasOwnProperty;
let obj2;
let obj3;
({ Pressable: c2, View: c3 } = react_native);
({ jsx: closure_4, jsxs: hasOwnProperty } = Fragment);
let createStyles = createStyles_mod;
let obj = { field: obj2, fieldPressed: { opacity: 0.5 }, content: obj3 };
obj2 = { flex: 1, alignSelf: "stretch", flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_16 };
createStyles = createStyles.createStyles;
obj3 = { flex: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
let closure_6 = createStyles(obj);
const result = size.fileFinishedImporting("modules/user_settings/profiles/native/ProfileEditorSelectField.tsx");

export default function ProfileEditorSelectField(onPress) {
  let InputFieldContainer;
  let accessibilityValueText;
  let disabled;
  let items;
  let label;
  let obj2;
  let obj3;
  let stringResult;
  let tmp5;
  let tmp6;
  let tmp7;
  ({ label, accessibilityValueText, disabled } = onPress);
  onPress = onPress.onPress;
  if (disabled === undefined) {
    disabled = false;
  }
  const children = onPress.children;
  const tmp = closure_6();
  let closure_0 = tmp;
  const obj = { label, children: React3(InputFieldContainer, obj2) };
  const Input = Input2.Input;
  obj2 = { size: "lg", disabled, children: tmp5(tmp6, obj3) };
  obj3 = {
    style(pressed) {
      let fieldPressed = pressed.pressed;
      const items = [closure_0.field, ];
      if (fieldPressed) {
        fieldPressed = closure_0.fieldPressed;
      }
      items[1] = fieldPressed;
      return items;
    },
    onPress,
    disabled,
    accessibilityRole: "button",
    accessibilityLabel: label,
    accessibilityValue: tmp7,
    accessibilityHint: stringResult,
    accessibilityState: { disabled },
    children: items
  };
  tmp7 = undefined;
  InputFieldContainer = InputFieldContainer2.InputFieldContainer;
  tmp5 = hasOwnProperty;
  tmp6 = React2;
  if (null != accessibilityValueText) {
    tmp7 = { text: accessibilityValueText };
    const obj4 = { text: accessibilityValueText };
  }
  stringResult = undefined;
  if (!disabled) {
    const intl = tmp3(1113).intl;
    stringResult = intl.string(tmp3(1113).t["4lAcxv"]);
  }
  items = [, ];
  const obj5 = { style: tmp.content, children };
  items[0] = React3(_false, obj5);
  items[1] = React3(ChevronSmallDownIcon.ChevronSmallDownIcon, { size: "sm" });
  return React3(Input, obj);
};
