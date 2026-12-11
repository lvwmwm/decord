// Module ID: 13377
// Function ID: 13378
// Name: TimestampSearchHeader
// Dependencies: [19, 17, 21, 5800, 5242, 575, 5980, 5762, 1113, 8247, 2]
// Exports: useTimestampSearchHeaderHeight

// Module 13377 (TimestampSearchHeader)
import nativeDefault from "native" /* 575 */;
import Text_Text from "Text/Text" /* 5762 */;
import useScaledTextLineHeight from "useScaledTextLineHeight" /* 5800 */;
import ClockIcon from "ClockIcon" /* 5980 */;
import _mod8247 from "module_8247" /* 8247 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

let c2;
let c3;
let closure_4;
let hasOwnProperty;
let obj2;
let obj3;
({ StyleSheet: c2, View: c3 } = react_native);
({ jsx: closure_4, jsxs: hasOwnProperty } = Fragment);
let c6 = "body-sm/semibold";
let c7 = "body-sm/medium";
let createStyles = createStyles_mod;
let obj = { container: obj2, headerRow: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingVertical: 12 }, icon: { marginRight: 12 }, description: { paddingHorizontal: 16, paddingBottom: 12 }, divider: obj3 };
obj2 = { backgroundColor: nativeDefault.colors.MOBILE_FLOATING_ACCESSORY_BACKGROUND };
createStyles = createStyles.createStyles;
obj3 = { marginLeft: 0, backgroundColor: nativeDefault.colors.MOBILE_COMMAND_BAR_DIVIDER };
let closure_8 = createStyles(obj);
const memoResult = react.memo(function TimestampSearchHeader(error) {
  let items;
  let items2;
  let str;
  let string;
  let t;
  error = error.error;
  const tmp = closure_8();
  const obj2 = { style: tmp.headerRow, children: items };
  items = [, ];
  const obj = { style: tmp.container, children: items2 };
  const obj3 = { size: "sm", style: tmp.icon };
  items[0] = React3(ClockIcon.ClockIcon, obj3);
  const obj4 = { variant, color: "mobile-text-heading-primary", children: "@time" };
  items[1] = React3(Text_Text.Text, obj4);
  const items1 = [hasOwnProperty(_false, obj2), ];
  const obj5 = { style: tmp.description, variant: variant2, color: str, children: string(error ? t.qNorwt : t.V6L3TV) };
  str = "text-muted";
  const Text = Text_Text.Text;
  if (error) {
    str = "text-feedback-critical";
  }
  const intl = tmp5(1113).intl;
  string = intl.string;
  t = tmp5(1113).t;
  const obj6 = { accessible: true, accessibilityRole: "header", children: items1 };
  items1[1] = React3(Text, obj5);
  items2 = [hasOwnProperty(_false, obj6), ];
  const obj7 = { style: tmp.divider };
  items2[1] = React3(_mod8247.FormDivider, obj7);
  return hasOwnProperty(_false, obj);
});
const result = size.fileFinishedImporting("modules/timestamp_autocomplete/native/TimestampSearchHeader.tsx");

export default memoResult;
export function useTimestampSearchHeaderHeight() {
  const obj = useScaledTextLineHeight;
  const sum = 24 + obj.useScaledTextLineHeight(c6);
  const obj2 = useScaledTextLineHeight;
  return sum + obj2.useScaledTextLineHeight(c7) + 12 + hairlineWidth.hairlineWidth;
}
