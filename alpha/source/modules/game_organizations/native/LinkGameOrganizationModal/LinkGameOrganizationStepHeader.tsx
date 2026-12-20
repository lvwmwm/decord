// Module ID: 20990
// Function ID: 20991
// Name: LinkGameOrganizationStepHeader
// Dependencies: [19, 21, 5299, 5826, 575, 5827, 2]
// Exports: default

// Module 20990 (LinkGameOrganizationStepHeader)
import nativeDefault from "native" /* 575 */;
import Stack_Stack from "Stack/Stack" /* 5826 */;
import Text_Text from "Text/Text" /* 5827 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5299 */;
import size from "module_2" /* 2 */;

let c3;
let closure_4;
({ jsx: c3, jsxs: closure_4 } = Fragment);
let closure_5 = createStyles.createStyles({ text: { textAlign: "center" } });
const result = size.fileFinishedImporting("modules/game_organizations/native/LinkGameOrganizationModal/LinkGameOrganizationStepHeader.tsx");

export default function LinkGameOrganizationStepHeader(subtitle) {
  let items;
  subtitle = subtitle.subtitle;
  const title = subtitle.title;
  const tmp = closure_5();
  const obj = { spacing: nativeDefault.space.PX_8, align: "center", children: items };
  const Stack = Stack_Stack.Stack;
  items = [, ];
  const obj2 = { variant: "heading-xl/semibold", color: "text-strong", style: tmp.text, children: title };
  items[0] = _false(Text_Text.Heading, obj2);
  let tmp5Result = null != subtitle;
  const tmp2 = React3;
  const tmp5 = _false;
  if (tmp5Result) {
    const obj3 = { variant: "body-md/normal", color: "text-subtle", style: tmp.text, children: subtitle };
    tmp5Result = tmp5(Text_Text.Text, obj3);
  }
  items[1] = tmp5Result;
  return tmp2(Stack, obj);
};
