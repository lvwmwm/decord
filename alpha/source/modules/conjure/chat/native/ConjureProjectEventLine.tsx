// Module ID: 19477
// Function ID: 19478
// Name: ConjureProjectEventLine
// Dependencies: [19, 17, 7943, 21, 5310, 575, 19470, 19466, 19478, 19447, 504, 19480, 5830, 5831, 19482, 2]
// Exports: default

// Module 19477 (ConjureProjectEventLine)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Text_Text from "Text/Text" /* 5831 */;
import useConjureRemixSettingsRequestDefault from "useConjureRemixSettingsRequest" /* 19447 */;
import ConjureMessageActionSheet from "ConjureMessageActionSheet" /* 19466 */;
import ConjureSelectedMentionDefault from "ConjureSelectedMention" /* 19470 */;
import useConjureProjectEventLineDefault from "useConjureProjectEventLine" /* 19478 */;
import react from "react" /* 19 */;
import ConjureManagedCopyStore from "ConjureManagedCopyStore" /* 7943 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5310 */;
import size from "module_2" /* 2 */;

let importDefault;

let hasOwnProperty;
let metroImportDefault;
let metroRequire;
let obj2;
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
  return closure_5(tmp, obj, arg2);
}
const View = react_native.View;
({ jsx: hasOwnProperty, jsxs: metroRequire, Fragment: metroImportDefault } = Fragment);
let obj = { bulletRow: obj2, bulletText: { flex: 1 } };
obj2 = { flexDirection: "row", gap: nativeDefault.space.PX_8, paddingLeft: nativeDefault.space.PX_4 };
let closure_8 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/conjure/chat/native/ConjureProjectEventLine.tsx");

export default function ConjureProjectEventLine(projectId) {
  let askId;
  let closure_1;
  let event;
  let remixedEventBullets;
  let tmp17Result2;
  projectId = projectId.projectId;
  ({ askId, event } = projectId);
  const onInputFocusChange = projectId.onInputFocusChange;
  importDefault = closure_8();
  const tmp3 = useConjureProjectEventLineDefault(projectId, event, renderMention);
  const tmp4 = useConjureRemixSettingsRequestDefault(projectId, event, askId);
  projectId(504);
  [][0] = projectId;
  if ("voice_channel_pin" === event.type) {
    let obj2 = { projectId };
    tmp17Result2 = closure_5(tmp(19480), obj2);
  } else {
    let tmp17Result;
    let tmp10;
    const tmp18 = closure_7;
    if ("remixed" === event.type) {
      const Stack = tmp5(5830).Stack;
      const obj3 = { variant: "body-md/normal", color: "text-default", children: tmp3 };
      let items = [closure_5(projectId(5831).Text, obj3), ];
      const Stack2 = tmp5(5830).Stack;
      let tmp13 = true === event.copy;
      const getRemixedEventBullets = projectId(19478).getRemixedEventBullets;
      projectId(19478);
      if (!tmp13) {
        tmp13 = tmp7;
      }
      const obj4 = { spacing: 8, children: items };
      const obj5 = {
        spacing: 4,
        children: remixedEventBullets.map((children, index) => {
              let items;
              const obj = { style: closure_1.bulletRow, children: items };
              items = [hasOwnProperty(Text_Text.Text, { variant: "body-md/normal", color: "text-muted", children: "\u2022" }), ];
              const obj2 = { variant: "body-md/normal", color: "text-default", style: closure_1.bulletText, children };
              items[1] = hasOwnProperty(Text_Text.Text, obj2);
              return metroRequire(View, obj, index);
            })
      };
      remixedEventBullets = getRemixedEventBullets(tmp13);
      items[1] = closure_5(Stack2, obj5);
      tmp17Result = tmp17(Stack, obj4);
      tmp10 = tmp11;
    } else {
      let obj = { variant: "body-md/normal", color: "text-default", children: tmp3 };
      tmp17Result = closure_5(tmp5(5831).Text, obj);
      tmp10 = closure_5;
    }
    const items1 = [tmp17Result, ];
    let tmp10Result = null;
    if (null != tmp4) {
      const obj6 = { projectId, kind: "settings", request: tmp4.request, askId, onInputFocusChange };
      tmp10Result = tmp10(tmp(19482), obj6);
    }
    const obj7 = { children: items1 };
    items1[1] = tmp10Result;
    tmp17Result2 = tmp17(tmp18, obj7);
  }
  return tmp17Result2;
};
