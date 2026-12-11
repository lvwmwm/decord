// Module ID: 12346
// Function ID: 12347
// Name: GameOrganizationInviteSummary
// Dependencies: [19, 21, 5242, 12341, 12190, 5761, 575, 12194, 5762, 1113, 2685, 12191, 6813, 2]
// Exports: default

// Module 12346 (GameOrganizationInviteSummary)
import nativeDefault from "native" /* 575 */;
import intl4 from "intl" /* 1113 */;
import _modDef2685 from "module_2685" /* 2685 */;
import Stack_Stack from "Stack/Stack" /* 5761 */;
import Text_Text from "Text/Text" /* 5762 */;
import useGameOrganizationGameDefault from "useGameOrganizationGame" /* 12190 */;
import getGameOrganizationGameDisplay from "getGameOrganizationGameDisplay" /* 12191 */;
import GameOrganizationIconDefault from "GameOrganizationIcon" /* 12194 */;
import useGameOrganizationApplicationConfigDefault from "useGameOrganizationApplicationConfig" /* 12341 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

let c3;
let closure_4;
({ jsx: c3, jsxs: closure_4 } = Fragment);
let closure_5 = createStyles.createStyles({ text: { textAlign: "center" } });
const result = size.fileFinishedImporting("modules/game_organization_invites/native/GameOrganizationJoinModal/GameOrganizationInviteSummary.tsx");

export default function GameOrganizationInviteSummary(invite) {
  let format;
  let gptW7Y;
  let intl;
  let intl3;
  let items;
  let items1;
  let items2;
  let maxMembers;
  let memberCount;
  let obj11;
  let obj6;
  let obj7;
  invite = invite.invite;
  const organization = invite.organization;
  const tmp = closure_5();
  const displayNoun = useGameOrganizationApplicationConfigDefault(invite.application.id).displayNoun;
  ({ memberCount, maxMembers } = organization);
  useGameOrganizationApplicationConfigDefault(invite.application.id);
  const application = invite.application;
  let obj = { spacing: nativeDefault.space.PX_16, align: "center", children: items };
  const tmp5 = useGameOrganizationGameDefault(invite.application.id);
  const Stack = Stack_Stack.Stack;
  items = [, ];
  const obj2 = { iconUrl: organization.iconUrl, size: 64, fallback: "guild" };
  items[0] = _false(GameOrganizationIconDefault, obj2);
  const obj3 = { spacing: nativeDefault.space.PX_8, align: "center", children: items1 };
  const Stack2 = Stack_Stack.Stack;
  const obj4 = { variant: "body-md/medium", color: "text-subtle", children: intl.formatToPlainString(_modDef2685["jKi+kc"], { displayNoun }) };
  const Text = Text_Text.Text;
  intl = intl4.intl;
  items1 = [_false(Text, obj4), , ];
  const obj5 = { variant: "heading-xl/semibold", color: "text-subtle", style: tmp.text, children: format(gptW7Y, obj6) };
  const Heading = Text_Text.Heading;
  const intl2 = intl4.intl;
  format = intl2.format;
  obj6 = {
    displayNoun,
    orgName: organization.name,
    gameName: obj7.getGameOrganizationGameName(application, tmp5),
    orgNameHook(children, arg1) {
      const obj = { variant: "heading-xl/semibold", color: "text-strong", children };
      return closure_1_3(Text_Text.Text, obj, arg1);
    }
  };
  gptW7Y = _modDef2685.gptW7Y;
  obj7 = getGameOrganizationGameDisplay;
  items1[1] = _false(Heading, obj5);
  let tmp6Result = null != memberCount && null != maxMembers;
  if (tmp6Result) {
    const obj8 = { spacing: nativeDefault.space.PX_4, direction: "horizontal", align: "center", justify: "center", children: items2 };
    const Stack3 = tmp7(5761).Stack;
    const obj9 = { size: "xs", color: nativeDefault.colors.ICON_MUTED };
    const GroupIcon = tmp7(6813).GroupIcon;
    items2 = [_false(GroupIcon, obj9), ];
    const obj10 = { variant: "heading-sm/medium", color: "text-subtle", children: intl3.formatToPlainString(_modDef2685.VuENGl, obj11) };
    const Text2 = tmp7(5762).Text;
    intl3 = tmp7(1113).intl;
    obj11 = { count: memberCount, max: maxMembers };
    items2[1] = _false(Text2, obj10);
    tmp6Result = tmp6(Stack3, obj8);
  }
  items1[2] = tmp6Result;
  items[1] = React3(Stack2, obj3);
  return React3(Stack, obj);
};
