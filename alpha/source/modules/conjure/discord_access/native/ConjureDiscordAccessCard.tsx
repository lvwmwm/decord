// Module ID: 19414
// Function ID: 19415
// Name: ConjureDiscordAccessCard
// Dependencies: [19, 21, 19415, 1113, 4381, 19090, 5761, 5762, 5776, 2]
// Exports: default

// Module 19414 (ConjureDiscordAccessCard)
import intl9 from "intl" /* 1113 */;
import _modDef4381 from "module_4381" /* 4381 */;
import Stack_Stack from "Stack/Stack" /* 5761 */;
import Text_Text from "Text/Text" /* 5762 */;
import ConjureNativeCardSurfaceDefault from "ConjureNativeCardSurface" /* 19090 */;
import useConjureDiscordAccessCardDefault from "useConjureDiscordAccessCard" /* 19415 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import size from "module_2" /* 2 */;

let c3;
let closure_4;
({ jsx: c3, jsxs: closure_4 } = Fragment);
const result = size.fileFinishedImporting("modules/conjure/discord_access/native/ConjureDiscordAccessCard.tsx");

export default function ConjureDiscordAccessCard(arg0) {
  let actions;
  let answer;
  let current;
  let error;
  let intl4;
  let intl5;
  let intl6;
  let intl7;
  let intl8;
  let items1;
  let onReply;
  let projectId;
  let request;
  let stringResult;
  ({ projectId, request } = arg0);
  ({ current, onReply } = arg0);
  ({ answer, actions, error } = useConjureDiscordAccessCardDefault(projectId, request, current, onReply));
  useConjureDiscordAccessCardDefault(projectId, request, current, onReply);
  if ("allowed" === answer) {
    const intl3 = intl9.intl;
    stringResult = intl3.string(tmp(4381)["3uwqln"]);
  } else if ("declined" === answer) {
    const intl2 = intl9.intl;
    stringResult = intl2.string(tmp(4381)["7xEld5"]);
  } else {
    stringResult = null;
    if (tmp4) {
      const intl = intl9.intl;
      stringResult = intl.string(tmp(4381).h9mXYY);
    }
  }
  const tmpResult = ConjureNativeCardSurfaceDefault;
  const Stack = Stack_Stack.Stack;
  const obj = { variant: "body-sm/semibold", color: "text-muted", children: intl4.string(_modDef4381["6dsBR+"]) };
  const Text = Text_Text.Text;
  intl4 = intl9.intl;
  const items = [_false(Text, obj), , , , , , ];
  let tmp9Result = null;
  if (null != request.note) {
    tmp9Result = null;
    if ("" !== request.note) {
      const obj2 = { variant: "body-md/medium", color: "text-default", children: request.note };
      tmp9Result = tmp9(tmp12(5762).Text, obj2);
    }
  }
  items[1] = tmp9Result;
  const obj3 = { variant: "body-sm/normal", color: "text-default", children: intl5.string(_modDef4381.VKVKOD) };
  const Text2 = tmp12(5762).Text;
  intl5 = tmp12(1113).intl;
  items[2] = _false(Text2, obj3);
  const obj4 = { variant: "body-sm/normal", color: "text-muted", children: intl6.string(_modDef4381["/dd3Tc"]) };
  const Text3 = tmp12(5762).Text;
  intl6 = tmp12(1113).intl;
  items[3] = _false(Text3, obj4);
  let tmp11Result = null;
  if (null != actions) {
    const obj5 = { direction: "vertical", spacing: 8, children: items1 };
    const Stack2 = tmp12(5761).Stack;
    const obj8 = { text: intl7.string(_modDef4381.O3neW5), variant: "primary", loading: null, disabled: null, onPress: null };
    const Button = tmp12(5776).Button;
    intl7 = tmp12(1113).intl;
    ({ pending: obj6.loading, pending: obj6.disabled, allow: obj6.onPress } = actions);
    items1 = [_false(Button, obj8), ];
    const obj9 = { text: intl8.string(_modDef4381["2z/MBc"]), variant: "secondary", disabled: null, onPress: null };
    const Button2 = tmp12(5776).Button;
    intl8 = tmp12(1113).intl;
    ({ pending: obj7.disabled, decline: obj7.onPress } = actions);
    items1[1] = _false(Button2, obj9);
    tmp11Result = tmp11(Stack2, obj5);
  }
  items[4] = tmp11Result;
  let tmp9Result3 = null;
  if (null != error) {
    const obj10 = { variant: "body-sm/normal", color: "text-feedback-critical", children: error };
    tmp9Result3 = tmp9(tmp12(5762).Text, obj10);
  }
  items[5] = tmp9Result3;
  let tmp9Result4 = null;
  if (null != stringResult) {
    const obj19 = { variant: "body-sm/normal", color: "text-muted", children: stringResult };
    tmp9Result4 = tmp9(tmp12(5762).Text, obj19);
  }
  items[6] = tmp9Result4;
  const obj20 = { children: React3(Stack, { direction: "vertical", spacing: 8, children: items }) };
  return _false(tmpResult, obj20);
};
