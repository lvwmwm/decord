// Module ID: 6041
// Function ID: 6042
// Name: ButtonGroup
// Dependencies: [19, 21, 5189, 5710, 2]
// Exports: ButtonGroup

// Module 6041 (ButtonGroup)
import Fragment from "Fragment" /* 21 */;
import Stack_Stack from "Stack/Stack" /* 5710 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5189 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let closure_3 = createStyles.createStyles({ container: { paddingVertical: 16 } });
const result = size.fileFinishedImporting("design/components/ButtonGroup/native/ButtonGroup.native.tsx");

export function ButtonGroup(size) {
  let children;
  let style;
  let str = size.size;
  if (str === undefined) {
    str = "md";
  }
  ({ children, style } = size);
  const merged = Object.assign(size, Object.assign({ size: 0, children: 0, style: 0 }));
  let num = 8;
  const tmp2 = closure_3();
  if ("sm" === str) {
    num = 12;
  }
  const Stack = Stack_Stack.Stack;
  const merged1 = Object.assign(merged);
  const items = [tmp2.container, style];
  return <Stack spacing={num} style={items}>{children}</Stack>;
}
