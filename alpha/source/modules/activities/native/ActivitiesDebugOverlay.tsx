// Module ID: 20117
// Function ID: 20118
// Name: ActivitiesDebugOverlay
// Dependencies: [19, 17, 21, 5242, 5239, 575, 16376, 16377, 1113, 1634, 5762, 2]
// Exports: default

// Module 20117 (ActivitiesDebugOverlay)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl6 from "intl" /* 1113 */;
import Text_Text from "Text/Text" /* 5762 */;
import useThermalStateDefault from "useThermalState" /* 16376 */;
import ThermalStates from "ThermalStates" /* 16377 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5242 */;
import ColorUtils_mod from "ColorUtils" /* 5239 */;
import size from "module_2" /* 2 */;

let ColorUtils;
let closure_4;
let hasOwnProperty;
let rect;
let tmp2;
const useSafeAreaInsetsDefault = tmp2(1634);
const View = react_native.View;
({ jsxs: closure_4, jsx: hasOwnProperty } = Fragment);
let createStyles = createStyles_mod;
let obj = { container: rect, row: { flexDirection: "row" } };
rect = { position: "absolute", top: 0, left: 0, backgroundColor: ColorUtils.hexWithOpacity(nativeDefault.unsafe_rawColors.BLACK, 0.7), paddingRight: 16, paddingBottom: 16 };
createStyles = createStyles.createStyles;
ColorUtils = ColorUtils_mod;
let closure_6 = createStyles(obj);
const result = size.fileFinishedImporting("modules/activities/native/ActivitiesDebugOverlay.tsx");

export default function ActivitiesDebugOverlay() {
  let items;
  let items1;
  let items2;
  let obj3;
  const tmp = closure_6();
  const tmp4 = useThermalStateDefault();
  let str = "text-overlay-light";
  let str2 = "";
  if (ThermalStates.ThermalStates.UNHANDLED !== tmp4) {
    if (ThermalStates.ThermalStates.NOMINAL === tmp4) {
      const intl3 = tmp5(1113).intl;
      str2 = intl3.string(tmp5(1113).t.w403Q0);
      str = "text-feedback-positive";
    } else if (ThermalStates.ThermalStates.FAIR === tmp4) {
      const intl2 = tmp5(1113).intl;
      str2 = intl2.string(tmp5(1113).t.ZNZpLQ);
      str = "text-feedback-warning";
    } else if (ThermalStates.ThermalStates.SERIOUS === tmp4) {
      const intl = tmp5(1113).intl;
      str2 = intl.string(tmp5(1113).t.q6JNEL);
      str = "text-feedback-critical";
    } else if (ThermalStates.ThermalStates.CRITICAL === tmp4) {
      const intl5 = tmp5(1113).intl;
      str2 = intl5.string(tmp5(1113).t.uoznz8);
      str = "text-feedback-critical";
    }
  }
  const rect = useSafeAreaInsetsDefault();
  const obj = { style: items, pointerEvents: "none", children: React3(View, obj3) };
  items = [tmp.container, ];
  const obj2 = { paddingTop: rect.top + 16, paddingLeft: rect.left + 16 };
  items[1] = obj2;
  obj3 = { style: tmp.row, children: items2 };
  const obj4 = { variant: "body-md/normal", color: "text-overlay-light", children: items1 };
  const Text = tmp5(5762).Text;
  const intl4 = tmp5(1113).intl;
  items1 = [intl4.string(intl6.t.bguoEH), " "];
  items2 = [React3(Text, obj4), hasOwnProperty(Text_Text.Text, { variant: "body-md/normal", color: str, children: str2 })];
  return hasOwnProperty(View, obj);
};
