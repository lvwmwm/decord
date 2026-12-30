// Module ID: 19690
// Function ID: 19691
// Name: ConjureEditorIconButton
// Dependencies: [19, 21, 575, 5398, 7028, 2]
// Exports: default

// Module 19690 (ConjureEditorIconButton)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import BaseIconButton2 from "BaseIconButton" /* 7028 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

let size;
const jsx = Fragment.jsx;
const obj = { lg: nativeDefault.space.PX_48 - nativeDefault.space.PX_4 };
const obj2 = { pill: size };
size = { borderRadius: nativeDefault.radii.round, width: obj.lg, height: obj.lg };
let closure_4 = createStyles.createStyles(obj2);
size = size_mod;
const result = size.fileFinishedImporting("modules/conjure/builder/native/ConjureEditorIconButton.tsx");

export default function ConjureEditorIconButton(arg0) {
  let IconComponent;
  let accessibilityLabel;
  let active;
  let disabled;
  let onPress;
  ({ active, disabled } = arg0);
  ({ IconComponent, onPress, accessibilityLabel } = arg0);
  if (disabled === undefined) {
    disabled = false;
  }
  let str = "secondary";
  const tmp = closure_4();
  const BaseIconButton = BaseIconButton2.BaseIconButton;
  if (true === active) {
    str = "primary";
  }
  const colors = nativeDefault.colors;
  let tmp5;
  if (null != active) {
    tmp5 = { selected: true === active, disabled };
    const obj3 = { selected: true === active, disabled };
  }
  return <BaseIconButton variant={str} size="sm" pillStyle={tmp.pill} icon={null} onPress={onPress} disabled={disabled} accessibilityLabel={accessibilityLabel} accessibilityState={tmp5} />;
};
export const CONJURE_EDITOR_BUTTON_SIZES = obj;
