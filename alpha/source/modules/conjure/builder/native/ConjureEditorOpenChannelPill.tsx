// Module ID: 19707
// Function ID: 19708
// Name: ConjureEditorOpenChannelPill
// Dependencies: [19, 17, 21, 5398, 575, 9280, 1114, 4499, 15318, 5926, 2]
// Exports: default

// Module 19707 (ConjureEditorOpenChannelPill)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl2 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import Text_Text from "Text/Text" /* 5926 */;
import ArrowAngleRightUpIcon from "ArrowAngleRightUpIcon" /* 9280 */;
import AnimatedPressableOpacityDefault from "AnimatedPressableOpacity" /* 15318 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
let obj2;
let obj3;
let obj4;
const View = react_native.View;
({ jsx: closure_4, jsxs: hasOwnProperty } = Fragment);
let createStyles = createStyles_mod;
let obj = { row: obj2, pill: obj3, pillInline: obj4 };
obj2 = { alignItems: "center", paddingHorizontal: nativeDefault.space.PX_16, paddingVertical: nativeDefault.space.PX_4 };
createStyles = createStyles.createStyles;
obj3 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_6, minHeight: nativeDefault.space.PX_32, paddingHorizontal: nativeDefault.space.PX_12, paddingVertical: nativeDefault.space.PX_4, borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_SUBTLE };
obj4 = { flexShrink: 0, minHeight: nativeDefault.space.PX_40 };
let closure_6 = createStyles(obj);
const result = size.fileFinishedImporting("modules/conjure/builder/native/ConjureEditorOpenChannelPill.tsx");

export default function ConjureEditorOpenChannelPill(inline) {
  let IconComponent;
  let items1;
  let label;
  let obj3;
  let flag = inline.inline;
  const onPress = inline.onPress;
  if (flag === undefined) {
    flag = false;
  }
  ({ label, IconComponent } = inline);
  if (IconComponent === undefined) {
    IconComponent = ArrowAngleRightUpIcon.ArrowAngleRightUpIcon;
  }
  const tmp3 = closure_6();
  if (label == null) {
    const intl = intl2.intl;
    label = intl.string(_modDef4499.BNaTA3);
  }
  const items = [tmp3.pill, ];
  let pillInline = flag;
  const tmp10 = AnimatedPressableOpacityDefault;
  const tmp7 = hasOwnProperty;
  if (flag) {
    pillInline = tmp3.pillInline;
  }
  const obj = { style: items, onPress, accessibilityRole: "button", accessibilityLabel: label, children: items1 };
  items[1] = pillInline;
  const obj2 = { importantForAccessibility: "no-hide-descendants", accessibilityElementsHidden: true, children: React3(IconComponent, obj3) };
  obj3 = { size: "xs", color: nativeDefault.colors.INTERACTIVE_ICON_DEFAULT };
  items1 = [React3(View, obj2), React3(Text_Text.Text, { variant: "body-sm/semibold", color: "text-default", lineClamp: 1, maxFontSizeMultiplier: 2, children: label })];
  const tmp7Result = tmp7(tmp10, obj);
  let tmp11Result = tmp7Result;
  const tmp11 = React3;
  const tmp12 = View;
  if (!flag) {
    const obj4 = { style: tmp3.row, children: tmp7Result };
    tmp11Result = tmp11(tmp12, obj4);
  }
  return tmp11Result;
};
