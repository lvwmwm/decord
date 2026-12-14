// Module ID: 19460
// Function ID: 19461
// Name: ConjureLinkedAppDataPicker
// Dependencies: [19, 21, 5761, 575, 19461, 5762, 2]
// Exports: default

// Module 19460 (ConjureLinkedAppDataPicker)
import nativeDefault from "native" /* 575 */;
import Stack_Stack from "Stack/Stack" /* 5761 */;
import ConjureLinkedAppHeaderDefault from "ConjureLinkedAppHeader" /* 19461 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import size from "module_2" /* 2 */;

let c3;
let closure_4;
let tmp2;
const Text_Text = tmp2(5762);
({ jsx: c3, jsxs: closure_4 } = Fragment);
const result = size.fileFinishedImporting("modules/conjure/linked_apps/native/ConjureLinkedAppDataPicker.tsx");

export default function ConjureLinkedAppDataPicker(link) {
  let items;
  link = link.link;
  const obj = { spacing: nativeDefault.space.PX_4, children: items };
  const Stack = Stack_Stack.Stack;
  items = [, ];
  const obj2 = { caller: link.sides.caller, target: link.sides.target, callerProject: link.callerProject, targetProject: link.targetProject, flow: link.flow };
  items[0] = _false(ConjureLinkedAppHeaderDefault, obj2);
  let tmp4Result = null;
  const tmp = React3;
  const tmp4 = _false;
  if (null != link.purpose) {
    const obj3 = { variant: "body-sm/normal", color: "text-default", lineClamp: 1, children: link.purpose };
    tmp4Result = tmp4(Text_Text.Text, obj3);
  }
  items[1] = tmp4Result;
  return tmp(Stack, obj);
};
