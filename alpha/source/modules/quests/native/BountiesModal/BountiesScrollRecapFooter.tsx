// Module ID: 16871
// Function ID: 16872
// Name: BountiesScrollRecapFooter
// Dependencies: [19, 17, 21, 5218, 575, 1381, 1113, 5736, 8720, 2]
// Exports: BountiesScrollRecapFooter

// Module 16871 (BountiesScrollRecapFooter)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl2 from "intl" /* 1113 */;
import PlatformUtils from "PlatformUtils" /* 1381 */;
import Text_Text from "Text/Text" /* 5736 */;
import OrbsIcon from "OrbsIcon" /* 8720 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5218 */;
import size from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
const View = react_native.View;
({ jsx: closure_4, jsxs: hasOwnProperty } = Fragment);
let closure_6 = createStyles.createStyles(() => {
  let num;
  const obj = { container: { flex: 1, alignItems: "center", justifyContent: "center", gap: nativeDefault.space.PX_4 }, orbRow: { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 }, orbAmount: { marginTop: num } };
  ({ flex: 1, alignItems: "center", justifyContent: "center", gap: nativeDefault.space.PX_4 });
  ({ flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 });
  num = 0;
  const obj4 = PlatformUtils;
  if (obj4.isIOS()) {
    num = 6;
  }
  return obj;
});
const result = size.fileFinishedImporting("modules/quests/native/BountiesModal/BountiesScrollRecapFooter.tsx");

export function BountiesScrollRecapFooter(orbAmount) {
  let items;
  let items1;
  orbAmount = orbAmount.orbAmount;
  const tmp = closure_6();
  const intl = intl2.intl;
  const stringResult = intl.string(intl2.t.CzRXoC);
  const obj = { style: tmp.container, pointerEvents: "none", accessible: true, accessibilityRole: "text", accessibilityLabel: "" + stringResult + ", +" + orbAmount, children: items };
  items = [React3(Text_Text.Text, { variant: "body-sm/medium", color: "text-brand", accessible: false, children: stringResult }), ];
  const obj2 = { style: tmp.orbRow, accessible: false, importantForAccessibility: "no-hide-descendants", children: items1 };
  items1 = [React3(OrbsIcon.OrbsIcon, { size: "sm", color: "icon-strong", accessible: false }), ];
  const obj3 = { variant: "display-sm", color: "text-strong", accessible: false, style: tmp.orbAmount, children: "+" + orbAmount };
  const Text = Text_Text.Text;
  items1[1] = React3(Text, obj3);
  items[1] = hasOwnProperty(View, obj2);
  return hasOwnProperty(View, obj);
}
