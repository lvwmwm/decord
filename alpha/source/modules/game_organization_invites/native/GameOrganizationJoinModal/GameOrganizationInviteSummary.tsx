// Module ID: 12329
// Function ID: 12330
// Name: GameOrganizationInviteSummary
// Dependencies: [19, 21, 5238, 12324, 5758, 575, 12177, 5759, 1113, 2683, 6808, 2]
// Exports: default

// Module 12329 (GameOrganizationInviteSummary)
import nativeDefault from "native" /* 575 */;
import intl4 from "intl" /* 1113 */;
import _modDef2683 from "module_2683" /* 2683 */;
import Stack_Stack from "Stack/Stack" /* 5758 */;
import Text_Text from "Text/Text" /* 5759 */;
import GameOrganizationIconDefault from "GameOrganizationIcon" /* 12177 */;
import useGameOrganizationApplicationConfigDefault from "useGameOrganizationApplicationConfig" /* 12324 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5238 */;
import size from "module_2" /* 2 */;

let c3;
let closure_4;
({ jsx: c3, jsxs: closure_4 } = Fragment);
let closure_5 = createStyles.createStyles({ text: { textAlign: "center" } });
const result = size.fileFinishedImporting("modules/game_organization_invites/native/GameOrganizationJoinModal/GameOrganizationInviteSummary.tsx");

export default function GameOrganizationInviteSummary(invite) {
  let intl;
  let intl2;
  let intl3;
  let items;
  let items1;
  let items2;
  let maxMembers;
  let memberCount;
  let obj10;
  let obj6;
  invite = invite.invite;
  const organization = invite.organization;
  const tmp = closure_5();
  const displayNoun = useGameOrganizationApplicationConfigDefault(invite.application.id).displayNoun;
  ({ memberCount, maxMembers } = organization);
  const application = invite.application;
  let obj = { spacing: nativeDefault.space.PX_16, align: "center", children: items };
  const Stack = Stack_Stack.Stack;
  items = [, ];
  const obj2 = { iconUrl: organization.iconUrl, size: 64, fallback: "guild" };
  items[0] = _false(GameOrganizationIconDefault, obj2);
  const obj3 = { spacing: nativeDefault.space.PX_8, align: "center", children: items1 };
  const Stack2 = Stack_Stack.Stack;
  const obj4 = { variant: "body-md/medium", color: "text-subtle", children: intl.formatToPlainString(_modDef2683["jKi+kc"], { displayNoun }) };
  const Text = Text_Text.Text;
  intl = intl4.intl;
  items1 = [_false(Text, obj4), , ];
  const obj5 = { variant: "heading-xl/semibold", color: "text-subtle", style: tmp.text, children: intl2.format(_modDef2683.gptW7Y, obj6) };
  const Heading = Text_Text.Heading;
  intl2 = intl4.intl;
  obj6 = {
    displayNoun,
    orgName: organization.name,
    gameName: application.name,
    orgNameHook(children, arg1) {
      const obj = { variant: "heading-xl/semibold", color: "text-strong", children };
      return closure_1_3(Text_Text.Text, obj, arg1);
    }
  };
  items1[1] = _false(Heading, obj5);
  let tmp4Result = null != memberCount && null != maxMembers;
  if (tmp4Result) {
    const obj7 = { spacing: nativeDefault.space.PX_4, direction: "horizontal", align: "center", justify: "center", children: items2 };
    const Stack3 = tmp5(5758).Stack;
    const obj8 = { size: "xs", color: nativeDefault.colors.ICON_MUTED };
    const GroupIcon = tmp5(6808).GroupIcon;
    items2 = [_false(GroupIcon, obj8), ];
    const obj9 = { variant: "heading-sm/medium", color: "text-subtle", children: intl3.formatToPlainString(_modDef2683.VuENGl, obj10) };
    const Text2 = tmp5(5759).Text;
    intl3 = tmp5(1113).intl;
    obj10 = { count: memberCount, max: maxMembers };
    items2[1] = _false(Text2, obj9);
    tmp4Result = tmp4(Stack3, obj7);
  }
  items1[2] = tmp4Result;
  items[1] = React3(Stack2, obj3);
  return React3(Stack, obj);
};
