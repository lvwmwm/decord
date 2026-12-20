// Module ID: 12659
// Function ID: 12660
// Name: GameOrganizationLinkGraphic
// Dependencies: [19, 17, 21, 5299, 575, 5826, 2]
// Exports: default

// Module 12659 (GameOrganizationLinkGraphic)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Stack_Stack from "Stack/Stack" /* 5826 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5299 */;
import size_mod from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
let obj2;
let size;
const View = react_native.View;
({ jsx: closure_4, jsxs: hasOwnProperty } = Fragment);
let createStyles = createStyles_mod;
let obj = { linkDots: obj2, linkDot: size };
obj2 = { flexDirection: "row", gap: nativeDefault.space.PX_8 };
createStyles = createStyles.createStyles;
size = { width: 7, height: 7, borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.ICON_MUTED };
let closure_6 = createStyles(obj);
size = size_mod;
const result = size.fileFinishedImporting("modules/game_organizations/native/GameOrganizationLinkGraphic.tsx");

export default function GameOrganizationLinkGraphic(arg0) {
  let Stack;
  let end;
  let items;
  let items1;
  let obj2;
  let start;
  ({ start, end } = arg0);
  const tmp = closure_6();
  const obj = { accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: hasOwnProperty(Stack, obj2) };
  obj2 = { direction: "horizontal", justify: "center", align: "center", spacing: nativeDefault.space.PX_10, children: items };
  Stack = Stack_Stack.Stack;
  items = [start, , ];
  const obj3 = { style: tmp.linkDots, children: items1 };
  items1 = [, , ];
  const obj4 = { style: tmp.linkDot };
  items1[0] = React3(View, obj4);
  const obj5 = { style: tmp.linkDot };
  items1[1] = React3(View, obj5);
  const obj6 = { style: tmp.linkDot };
  items1[2] = React3(View, obj6);
  items[1] = hasOwnProperty(View, obj3);
  items[2] = end;
  return React3(View, obj);
};
