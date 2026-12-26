// Module ID: 19689
// Function ID: 19690
// Name: ConjureProjectEventLine
// Dependencies: [19, 17, 8038, 8047, 21, 5398, 575, 19682, 19678, 5924, 5925, 19690, 19659, 504, 1114, 4499, 19692, 5939, 19694, 2]
// Exports: default

// Module 19689 (ConjureProjectEventLine)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl2 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import Stack_Stack from "Stack/Stack" /* 5924 */;
import Text_Text from "Text/Text" /* 5925 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 8038 */;
import ConjureMessageActionSheet from "ConjureMessageActionSheet" /* 19678 */;
import ConjureSelectedMentionDefault from "ConjureSelectedMention" /* 19682 */;
import react from "react" /* 19 */;
import ConjureManagedCopyStore from "ConjureManagedCopyStore" /* 8047 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let c9;
let metroImportAll;
let metroImportDefault;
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
  return closure_7(tmp, obj, arg2);
}
function BulletList(arg0) {
  let items;
  ({ items, styles: require } = arg0);
  let obj = {
    spacing: 4,
    children: items.map((children, index) => {
      let items;
      const obj = { style: require.bulletRow, children: items };
      items = [metroImportDefault(Text_Text.Text, { variant: "body-md/normal", color: "text-muted", children: "\u2022" }), ];
      const obj2 = { variant: "body-md/normal", color: "text-default", style: require.bulletText, children };
      items[1] = metroImportDefault(Text_Text.Text, obj2);
      return metroImportAll(View, obj, index);
    })
  };
  const Stack = Stack_Stack.Stack;
  return closure_7(Stack, obj);
}
const View = react_native.View;
const sendUserMessage = ConjureConnectionStore.sendUserMessage;
({ jsx: metroImportDefault, jsxs: metroImportAll, Fragment: c9 } = Fragment);
let obj = { bulletRow: obj2, bulletText: { flex: 1 }, actions: { alignItems: "flex-start" } };
obj2 = { flexDirection: "row", gap: nativeDefault.space.PX_8, paddingLeft: nativeDefault.space.PX_4 };
let closure_10 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/conjure/chat/native/ConjureProjectEventLine.tsx");

export default function ConjureProjectEventLine(projectId) {
  let Button;
  let canSend;
  let event;
  let intl;
  let items4;
  let obj6;
  projectId = projectId.projectId;
  const askId = projectId.askId;
  ({ event, canSend } = projectId);
  if (canSend === undefined) {
    canSend = false;
  }
  const onInputFocusChange = projectId.onInputFocusChange;
  const tmp = closure_10();
  const tmp4 = askId(19690)(projectId, event, renderMention);
  const tmp5 = askId(19659)(projectId, event, askId);
  let obj = projectId(504);
  const items = [ConjureManagedCopyStore];
  const items1 = [projectId];
  const items2 = [askId, projectId];
  const stateFromStores = obj.useStateFromStores(items, () => null != ConjureManagedCopyStore.getCopy(projectId), items1);
  if ("voice_channel_pin" === event.type) {
    const obj2 = { projectId };
    return closure_7(askId(19692), obj2);
  } else if ("upstream_update_notice" === event.type) {
    const Stack2 = tmp6(5924).Stack;
    const obj3 = { variant: "body-md/normal", color: "text-default", children: tmp4 };
    const items3 = [closure_7(projectId(5925).Text, obj3), , ];
    const obj4 = { items: event.summary, styles: tmp };
    items3[1] = closure_7(BulletList, obj4);
    let tmp20Result = null;
    const tmp19 = closure_8;
    if (true !== event.auto_applied) {
      const obj5 = { style: tmp.actions, children: closure_7(Button, obj6) };
      obj6 = { variant: "secondary", size: "sm", text: intl.string(askId(4499).jNjtpQ), disabled: !canSend, onPress: tmp8 };
      Button = tmp6(5939).Button;
      intl = tmp6(1114).intl;
      tmp20Result = tmp20(View, obj5);
    }
    const obj7 = { spacing: 8, children: items3 };
    items3[2] = tmp20Result;
    return tmp19(Stack2, obj7);
  } else {
    let remixedEventBullets;
    if ("remixed" === event.type) {
      let tmp10 = true === event.copy;
      const getRemixedEventBullets = projectId(19690).getRemixedEventBullets;
      projectId(19690);
      if (!tmp10) {
        tmp10 = stateFromStores;
      }
      remixedEventBullets = getRemixedEventBullets(tmp10, event.conversion);
    } else {
      remixedEventBullets = [];
    }
    if ("remixed" === event.type) {
      let tmp11Result;
      let tmp15;
      if (remixedEventBullets.length > 0) {
        const obj8 = { spacing: 8, children: items4 };
        const Stack = tmp6(5924).Stack;
        const obj9 = { variant: "body-md/normal", color: "text-default", children: tmp4 };
        items4 = [closure_7(projectId(5925).Text, obj9), ];
        const obj10 = { items: remixedEventBullets, styles: tmp };
        items4[1] = closure_7(BulletList, obj10);
        tmp11Result = tmp11(Stack, obj8);
        tmp15 = closure_7;
      }
      const items5 = [tmp11Result, ];
      let tmp15Result = null;
      if (null != tmp5) {
        const obj11 = { projectId, kind: "settings", request: tmp5.request, askId, onInputFocusChange };
        tmp15Result = tmp15(tmp2(19694), obj11);
      }
      const obj12 = { children: items5 };
      items5[1] = tmp15Result;
      return closure_8(tmp12, obj12);
    }
    const obj13 = { variant: "body-md/normal", color: "text-default", children: tmp4 };
    tmp11Result = closure_7(tmp6(5925).Text, obj13);
    tmp15 = closure_7;
  }
};
