// Module ID: 21157
// Function ID: 21158
// Name: GameOrganizationSection
// Dependencies: [19, 17, 21, 5398, 575, 5924, 5925, 12430, 7031, 2]
// Exports: default

// Module 21157 (GameOrganizationSection)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Stack_Stack from "Stack/Stack" /* 5924 */;
import Text_Text from "Text/Text" /* 5925 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
let size;
const View = react_native.View;
({ jsx: closure_4, jsxs: hasOwnProperty } = Fragment);
let obj = { headerText: { flex: 1 }, chevron: size };
size = { width: nativeDefault.space.PX_32, height: nativeDefault.space.PX_32, alignItems: "center", justifyContent: "center", flexShrink: 0 };
let closure_6 = createStyles.createStyles(obj);
size = size_mod;
const result = size.fileFinishedImporting("modules/game_organizations/native/GameOrganizationSection.tsx");

export default function GameOrganizationSection(children) {
  let ChevronLargeRightIcon;
  let description;
  let items;
  let items1;
  let items2;
  let obj4;
  let onPress;
  let title;
  ({ title, description, onPress } = children);
  children = children.children;
  const tmp = closure_6();
  const obj = { direction: "horizontal", align: "center", spacing: nativeDefault.space.PX_16, children: items1 };
  const Stack = Stack_Stack.Stack;
  const obj2 = { spacing: nativeDefault.space.PX_4, style: tmp.headerText, children: items };
  const Stack2 = Stack_Stack.Stack;
  let str;
  const Text = Text_Text.Text;
  if (null == onPress) {
    str = "header";
  }
  items = [React3(Text, { variant: "body-md/semibold", color: "text-strong", accessibilityRole: str, children: title }), React3(Text_Text.Text, { variant: "body-sm/normal", color: "text-subtle", children: description })];
  items1 = [hasOwnProperty(Stack2, obj2), ];
  let tmp6Result = null;
  if (null != onPress) {
    const obj3 = { style: tmp.chevron, accessible: false, importantForAccessibility: "no-hide-descendants", children: React3(ChevronLargeRightIcon, obj4) };
    obj4 = { size: "sm", color: nativeDefault.colors.ICON_DEFAULT, accessible: false };
    ChevronLargeRightIcon = tmp3(12430).ChevronLargeRightIcon;
    tmp6Result = tmp6(View, obj3);
  }
  items1[1] = tmp6Result;
  const tmp2Result = hasOwnProperty(Stack, obj);
  const obj5 = { spacing: nativeDefault.space.PX_24, children: items2 };
  const Stack3 = tmp3(5924).Stack;
  let tmp6Result2 = tmp2Result;
  if (null != onPress) {
    const _HermesInternal = HermesInternal;
    const obj6 = { onPress, accessibilityRole: "button", accessibilityLabel: "" + title + ", " + description, children: tmp2Result };
    const PressableOpacity = tmp3(7031).PressableOpacity;
    tmp6Result2 = tmp6(PressableOpacity, obj6);
  }
  items2 = [tmp6Result2, children];
  return hasOwnProperty(Stack3, obj5);
};
