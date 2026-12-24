// Module ID: 15898
// Function ID: 15899
// Name: GameOrganizationInviteNoFriends
// Dependencies: [19, 21, 5398, 575, 5834, 5544, 5924, 5925, 1114, 2769, 5939, 2]
// Exports: default

// Module 15898 (GameOrganizationInviteNoFriends)
import nativeDefault from "native" /* 575 */;
import intl4 from "intl" /* 1114 */;
import _modDef2769 from "module_2769" /* 2769 */;
import RootNavigationRef from "RootNavigationRef" /* 5544 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import Stack_Stack from "Stack/Stack" /* 5924 */;
import Text_Text from "Text/Text" /* 5925 */;
import components_Button_Button from "components/Button/Button" /* 5939 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let c3;
let closure_4;
let obj2;
function handleAddFriends() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = RootNavigationRef;
  const rootNavigationRef = obj2.getRootNavigationRef();
  if (rootNavigationRef != null) {
    const obj3 = { screen: "add-friends", params: { sourcePage: "Game Organization Invite Empty State" } };
    rootNavigationRef.navigate("friends", obj3);
  }
}
({ jsx: c3, jsxs: closure_4 } = Fragment);
let obj = { container: obj2, centeredText: { textAlign: "center" } };
obj2 = { alignItems: "center", padding: nativeDefault.space.PX_48 };
let closure_5 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/game_organization_invites/native/GameOrganizationInviteNoFriends.tsx");

export default function GameOrganizationInviteNoFriends(displayNoun) {
  let intl;
  let intl2;
  let intl3;
  let items;
  let items1;
  displayNoun = displayNoun.displayNoun;
  const tmp = closure_5();
  const obj = { spacing: nativeDefault.space.PX_16, style: tmp.container, children: items1 };
  const Stack = Stack_Stack.Stack;
  const obj2 = { spacing: nativeDefault.space.PX_8, children: items };
  const Stack2 = Stack_Stack.Stack;
  const obj3 = { variant: "heading-lg/semibold", color: "mobile-text-heading-primary", style: tmp.centeredText, children: intl.string(_modDef2769["3qrm/9"]) };
  const Heading = Text_Text.Heading;
  intl = intl4.intl;
  items = [_false(Heading, obj3), ];
  const obj4 = { variant: "body-md/medium", color: "text-muted", style: tmp.centeredText, children: intl2.formatToPlainString(_modDef2769["NyR+6P"], { displayNoun }) };
  const Text = Text_Text.Text;
  intl2 = intl4.intl;
  items[1] = _false(Text, obj4);
  items1 = [React3(Stack2, obj2), ];
  const obj5 = { text: intl3.string(_modDef2769.kdLF2T), onPress: handleAddFriends };
  const Button = components_Button_Button.Button;
  intl3 = intl4.intl;
  items1[1] = _false(Button, obj5);
  return React3(Stack, obj);
};
