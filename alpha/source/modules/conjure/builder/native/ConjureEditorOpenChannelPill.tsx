// Module ID: 19649
// Function ID: 19650
// Name: ConjureEditorOpenChannelPill
// Dependencies: [19, 17, 21, 5398, 575, 1114, 4499, 15222, 9283, 5926, 2]
// Exports: default

// Module 19649 (ConjureEditorOpenChannelPill)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl2 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import Text_Text from "Text/Text" /* 5926 */;
import AnimatedPressableOpacityDefault from "AnimatedPressableOpacity" /* 15222 */;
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
  let ArrowAngleRightUpIcon;
  let items1;
  let obj3;
  let flag = inline.inline;
  const onPress = inline.onPress;
  if (flag === undefined) {
    flag = false;
  }
  const tmp = closure_6();
  const intl = intl2.intl;
  const stringResult = intl.string(_modDef4499.BNaTA3);
  const items = [tmp.pill, ];
  let pillInline = flag;
  const tmp6 = hasOwnProperty;
  const tmp7 = AnimatedPressableOpacityDefault;
  if (flag) {
    pillInline = tmp.pillInline;
  }
  const obj = { style: items, onPress, accessibilityRole: "button", accessibilityLabel: stringResult, children: items1 };
  items[1] = pillInline;
  const obj2 = { importantForAccessibility: "no-hide-descendants", accessibilityElementsHidden: true, children: React3(ArrowAngleRightUpIcon, obj3) };
  obj3 = { size: "xs", color: nativeDefault.colors.INTERACTIVE_ICON_DEFAULT };
  ArrowAngleRightUpIcon = tmp2(9283).ArrowAngleRightUpIcon;
  items1 = [React3(View, obj2), React3(Text_Text.Text, { variant: "body-sm/semibold", color: "text-default", lineClamp: 1, maxFontSizeMultiplier: 2, children: stringResult })];
  const tmp6Result = tmp6(tmp7, obj);
  let tmp8Result = tmp6Result;
  const tmp8 = React3;
  const tmp9 = View;
  if (!flag) {
    const obj4 = { style: tmp.row, children: tmp6Result };
    tmp8Result = tmp8(tmp9, obj4);
  }
  return tmp8Result;
};
