// Module ID: 20927
// Function ID: 20928
// Name: ShareUnavailableScreen
// Dependencies: [19, 17, 21, 5188, 575, 5709, 5710, 1113, 5724, 2]
// Exports: default

// Module 20927 (ShareUnavailableScreen)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl4 from "intl" /* 1113 */;
import Stack_Stack from "Stack/Stack" /* 5709 */;
import Text_Text from "Text/Text" /* 5710 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5188 */;
import size from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
let obj2;
const View = react_native.View;
({ jsx: closure_4, jsxs: hasOwnProperty } = Fragment);
let obj = { container: obj2 };
obj2 = { flex: 1, justifyContent: "center", padding: nativeDefault.space.PX_24, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW };
let closure_6 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/share/native/ShareUnavailableScreen.tsx");

export default function ShareUnavailableScreen(arg0) {
  let IXl42j;
  let Stack;
  let intl;
  let intl3;
  let items;
  let obj2;
  let onClose;
  let reason;
  let tmp3;
  ({ reason, onClose } = arg0);
  const obj = { style: closure_6().container, children: tmp3(Stack, obj2) };
  obj2 = { spacing: nativeDefault.space.PX_16, children: items };
  Stack = Stack_Stack.Stack;
  const obj3 = { variant: "heading-lg/semibold", color: "mobile-text-heading-primary", children: intl.string(intl4.t.jb6ad9) };
  const Heading = Text_Text.Heading;
  intl = intl4.intl;
  items = [React3(Heading, obj3), , ];
  const Text = Text_Text.Text;
  const intl2 = intl4.intl;
  const string = intl2.string;
  const tmp2 = View;
  tmp3 = hasOwnProperty;
  if ("signed-out" === reason) {
    IXl42j = tmp4(1113).t.kweNBL;
  } else {
    IXl42j = tmp4(1113).t.IXl42j;
  }
  const obj4 = { variant: "body-md/normal", color: "text-default", children: string(IXl42j) };
  items[1] = React3(Text, obj4);
  const obj5 = { variant: "primary", size: "md", text: intl3.string(intl4.t.cpT0Cq), onPress: onClose };
  const Button = tmp4(5724).Button;
  intl3 = tmp4(1113).intl;
  items[2] = React3(Button, obj5);
  return React3(tmp2, obj);
};
