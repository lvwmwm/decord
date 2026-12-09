// Module ID: 10824
// Function ID: 10825
// Name: ConjureBotPermissionList
// Dependencies: [19, 17, 21, 5204, 575, 5724, 10825, 5725, 2]
// Exports: default

// Module 10824 (ConjureBotPermissionList)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Stack_Stack from "Stack/Stack" /* 5724 */;
import Text_Text from "Text/Text" /* 5725 */;
import ShieldIcon from "ShieldIcon" /* 10825 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5204 */;
import size from "module_2" /* 2 */;

let c3;
let closure_4;
let obj2;
const View = react_native.View;
({ jsx: c3, jsxs: closure_4 } = Fragment);
let obj = { list: obj2 };
obj2 = { padding: nativeDefault.space.PX_12, borderRadius: nativeDefault.radii.sm, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
let closure_5 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/conjure/publish/native/ConjureBotPermissionList.tsx");

export default function ConjureBotPermissionList(permissions) {
  let Stack;
  let obj2;
  permissions = permissions.permissions;
  let obj = { style: closure_5().list, children: _false(Stack, obj2) };
  obj2 = {
    spacing: 8,
    children: permissions.map((children) => {
      let items;
      const obj = { direction: "horizontal", spacing: 8, align: "center", children: items };
      const Stack = Stack_Stack.Stack;
      items = [closure_1_3(ShieldIcon.ShieldIcon, { size: "xs", color: "text-subtle" }), ];
      const obj2 = { variant: "body-sm/medium", color: "text-strong", children };
      items[1] = closure_1_3(Text_Text.Text, obj2);
      return closure_1_4(Stack, obj, children);
    })
  };
  Stack = Stack_Stack.Stack;
  return _false(View, obj);
};
