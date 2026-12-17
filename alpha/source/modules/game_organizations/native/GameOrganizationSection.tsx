// Module ID: 21006
// Function ID: 21007
// Name: GameOrganizationSection
// Dependencies: [19, 21, 5315, 5845, 575, 5846, 8186, 12081, 2]
// Exports: default

// Module 21006 (GameOrganizationSection)
import nativeDefault from "native" /* 575 */;
import Stack_Stack from "Stack/Stack" /* 5845 */;
import Text_Text from "Text/Text" /* 5846 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5315 */;
import size from "module_2" /* 2 */;

let c3;
let closure_4;
let tmp3;
let tmp5;
const IconButton2 = tmp3(8186);
const AssetRegistryDefault = tmp5(12081);
({ jsx: c3, jsxs: closure_4 } = Fragment);
let closure_5 = createStyles.createStyles({ headerText: { flex: 1 } });
const result = size.fileFinishedImporting("modules/game_organizations/native/GameOrganizationSection.tsx");

export default function GameOrganizationSection(arg0) {
  let children;
  let description;
  let items;
  let items1;
  let items2;
  let onPress;
  let title;
  ({ title, onPress } = arg0);
  ({ description, children } = arg0);
  const obj = { spacing: nativeDefault.space.PX_24, children: items2 };
  const tmp = closure_5();
  const Stack = Stack_Stack.Stack;
  const obj2 = { direction: "horizontal", align: "center", spacing: nativeDefault.space.PX_16, children: items1 };
  const Stack2 = Stack_Stack.Stack;
  const obj3 = { spacing: nativeDefault.space.PX_4, style: tmp.headerText, children: items };
  const Stack3 = Stack_Stack.Stack;
  items = [_false(Text_Text.Text, { variant: "body-md/semibold", color: "text-strong", accessibilityRole: "header", children: title }), _false(Text_Text.Text, { variant: "body-sm/normal", color: "text-subtle", children: description })];
  items1 = [React3(Stack3, obj3), ];
  let tmp6Result = null;
  const tmp6 = _false;
  if (null != onPress) {
    const obj4 = { icon: AssetRegistryDefault, accessibilityLabel: title, variant: "tertiary", size: "sm", onPress };
    const IconButton = IconButton2.IconButton;
    tmp6Result = tmp6(IconButton, obj4);
  }
  items1[1] = tmp6Result;
  items2 = [React3(Stack2, obj2), children];
  return React3(Stack, obj);
};
