// Module ID: 19440
// Function ID: 19441
// Name: ConjurePrivateAppChannelCheckbox
// Dependencies: [19, 21, 5299, 575, 5333, 6933, 1114, 4434, 6943, 5827, 2]
// Exports: default

// Module 19440 (ConjurePrivateAppChannelCheckbox)
import nativeDefault from "native" /* 575 */;
import intl3 from "intl" /* 1114 */;
import _modDef4434 from "module_4434" /* 4434 */;
import react_native from "react-native" /* 5333 */;
import Text_Text from "Text/Text" /* 5827 */;
import Pressables from "Pressables" /* 6933 */;
import FormCheckbox from "FormCheckbox" /* 6943 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5299 */;
import size from "module_2" /* 2 */;

let c3;
let closure_4;
let obj2;
({ jsx: c3, jsxs: closure_4 } = Fragment);
let obj = { checkbox: obj2 };
obj2 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
let closure_5 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/conjure/publish/native/ConjurePrivateAppChannelCheckbox.tsx");

export default function ConjurePrivateAppChannelCheckbox(checked) {
  let accessibilityRole;
  let accessibilityState;
  let closure_129_1;
  let disabled;
  let intl;
  let intl2;
  let items;
  checked = checked.checked;
  ({ onToggle: closure_129_1, disabled } = checked);
  const channelLabel = checked.channelLabel;
  if (disabled === undefined) {
    disabled = false;
  }
  const tmp = closure_5();
  const obj = react_native;
  const checkboxA11yNative = obj.useCheckboxA11yNative({ checked, disabled });
  ({ accessibilityRole, accessibilityState } = checkboxA11yNative);
  const obj2 = {
    style: tmp.checkbox,
    accessibilityRole,
    accessibilityState,
    accessibilityLabel: intl.formatToPlainString(_modDef4434["/qaFpv"], { channel: channelLabel }),
    disabled,
    onPress() {
      return closure_1_1(!checked);
    },
    children: items
  };
  const PressableOpacity = Pressables.PressableOpacity;
  intl = intl3.intl;
  items = [_false(FormCheckbox.FormCheckbox, { checked }), ];
  const obj3 = { variant: "body-sm/medium", color: "text-muted", children: intl2.string(_modDef4434.RSyIc9) };
  const Text = Text_Text.Text;
  intl2 = intl3.intl;
  items[1] = _false(Text, obj3);
  return React3(PressableOpacity, obj2);
};
