// Module ID: 19595
// Function ID: 19596
// Name: ConjureEditorIconButton
// Dependencies: [19, 21, 575, 7027, 2]
// Exports: default

// Module 19595 (ConjureEditorIconButton)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import BaseIconButton2 from "BaseIconButton" /* 7027 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const CONJURE_EDITOR_BUTTON_SIZES = { sm: { size: nativeDefault.space.PX_32, radius: nativeDefault.radii.sm }, md: { size: nativeDefault.space.PX_40 - nativeDefault.space.PX_4, radius: nativeDefault.radii.md }, lg: { size: nativeDefault.space.PX_48 - nativeDefault.space.PX_4, radius: nativeDefault.radii.lg } };
({ size: nativeDefault.space.PX_32, radius: nativeDefault.radii.sm });
({ size: nativeDefault.space.PX_40 - nativeDefault.space.PX_4, radius: nativeDefault.radii.md });
({ size: nativeDefault.space.PX_48 - nativeDefault.space.PX_4, radius: nativeDefault.radii.lg });
const result = size.fileFinishedImporting("modules/conjure/builder/native/ConjureEditorIconButton.tsx");

export default function ConjureEditorIconButton(size) {
  let IconComponent;
  let accessibilityHint;
  let accessibilityLabel;
  let obj;
  let onPress;
  let str = size.size;
  ({ IconComponent, onPress, accessibilityLabel, accessibilityHint } = size);
  if (str === undefined) {
    str = "md";
  }
  let flag = size.primary;
  if (flag === undefined) {
    flag = false;
  }
  let flag2 = size.loading;
  if (flag2 === undefined) {
    flag2 = false;
  }
  let flag3 = size.disabled;
  if (flag3 === undefined) {
    flag3 = false;
  }
  let flag4 = size.muted;
  if (flag4 === undefined) {
    flag4 = false;
  }
  let str2 = "secondary";
  const BaseIconButton = BaseIconButton2.BaseIconButton;
  if (flag) {
    str2 = "primary";
  }
  obj = { variant: str2, size: "sm", pillStyle: { width: obj[str].size, height: obj[str].size, borderRadius: obj[str].radius }, icon: null, onPress, loading: flag2, disabled: flag2, accessibilityLabel, accessibilityHint };
  const colors = nativeDefault.colors;
  if (flag) {
    let CONTROL_PRIMARY_TEXT_DEFAULT = colors.CONTROL_PRIMARY_TEXT_DEFAULT;
  } else {
    CONTROL_PRIMARY_TEXT_DEFAULT = flag4 ? colors.ICON_MUTED : colors.CONTROL_SECONDARY_TEXT_DEFAULT;
  }
  if (!flag2) {
    flag2 = flag3;
  }
  return <BaseIconButton variant={str2} size="sm" pillStyle={{ width: obj[str].size, height: obj[str].size, borderRadius: obj[str].radius }} icon={null} onPress={onPress} loading={flag2} disabled={flag2} accessibilityLabel={accessibilityLabel} accessibilityHint={accessibilityHint} />;
};
export { CONJURE_EDITOR_BUTTON_SIZES };
