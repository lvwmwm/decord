// Module ID: 19285
// Function ID: 19286
// Name: ConjureProjectEventLine
// Dependencies: [19, 21, 19278, 19274, 19286, 19254, 19288, 5762, 19290, 2]
// Exports: default

// Module 19285 (ConjureProjectEventLine)
import Text_Text from "Text/Text" /* 5762 */;
import useConjureRemixSettingsRequestDefault from "useConjureRemixSettingsRequest" /* 19254 */;
import ConjureMessageActionSheet from "ConjureMessageActionSheet" /* 19274 */;
import ConjureSelectedMentionDefault from "ConjureSelectedMention" /* 19278 */;
import useConjureProjectEventLineDefault from "useConjureProjectEventLine" /* 19286 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import size from "module_2" /* 2 */;

let c3;
let closure_4;
let hasOwnProperty;
function renderMention(arg0, arg1, arg2) {
  let closure_0 = arg0;
  let obj = {
    label: "@" + arg1,
    variant: "body-md/medium",
    onPress() {
      const obj = ConjureMessageActionSheet;
      return obj.openMessageAuthorProfile(closure_0);
    }
  };
  const tmp = ConjureSelectedMentionDefault;
  return closure_3(tmp, obj, arg2);
}
({ jsx: c3, Fragment: closure_4, jsxs: hasOwnProperty } = Fragment);
const result = size.fileFinishedImporting("modules/conjure/chat/native/ConjureProjectEventLine.tsx");

export default function ConjureProjectEventLine(onInputFocusChange) {
  let askId;
  let event;
  let projectId;
  let tmp8Result;
  ({ projectId, askId, event } = onInputFocusChange);
  onInputFocusChange = onInputFocusChange.onInputFocusChange;
  const tmp3 = useConjureProjectEventLineDefault(projectId, event, renderMention);
  const tmp4 = useConjureRemixSettingsRequestDefault(projectId, event, askId);
  if ("voice_channel_pin" === event.type) {
    const obj2 = { projectId };
    tmp8Result = _false(tmp(19288), obj2);
  } else {
    const obj3 = { variant: "body-md/normal", color: "text-default", children: tmp3 };
    const items = [_false(Text_Text.Text, obj3), ];
    let tmp10Result = null;
    const tmp10 = _false;
    const tmp8 = hasOwnProperty;
    const tmp9 = React3;
    if (null != tmp4) {
      const obj = { projectId, kind: "settings", request: tmp4.request, askId, onInputFocusChange };
      tmp10Result = tmp10(tmp(19290), obj);
    }
    const obj4 = { children: items };
    items[1] = tmp10Result;
    tmp8Result = tmp8(tmp9, obj4);
  }
  return tmp8Result;
};
