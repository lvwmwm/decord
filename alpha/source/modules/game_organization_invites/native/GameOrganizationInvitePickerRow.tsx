// Module ID: 11998
// Function ID: 11999
// Name: GameOrganizationInvitePickerRow
// Dependencies: [19, 10629, 5847, 21, 11999, 5727, 575, 6826, 12000, 5735, 6783, 5736, 1113, 2708, 10631, 2]

// Module 11998 (GameOrganizationInvitePickerRow)
import nativeDefault from "native" /* 575 */;
import useToken from "useToken" /* 5727 */;
import Constants from "Constants" /* 5847 */;
import TableRow2 from "TableRow" /* 6826 */;
import InstantInviteSendStateStore from "InstantInviteSendStateStore" /* 10629 */;
import getGameOrganizationInviteSendStateKey from "getGameOrganizationInviteSendStateKey" /* 11999 */;
import GameOrganizationIconDefault from "GameOrganizationIcon" /* 12000 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import size from "module_2" /* 2 */;

const getGameOrganizationInviteSendStateKeyDefault = getGameOrganizationInviteSendStateKey;

let metroImportDefault;
let metroRequire;
let tmp;
const _modDef2708 = tmp(2708);
const InviteButtonDefault = tmp(10631);
let closure_4 = InstantInviteSendStateStore.useInstantInviteSendStates;
const InviteSendStates = Constants.InviteSendStates;
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
const memoResult = react.memo(function GameOrganizationInvitePickerRow(organization) {
  let closure_129_1;
  let intl;
  let items1;
  let maxMembers;
  let memberCount;
  let obj4;
  let obj8;
  let onInvite;
  let tmp10;
  let tmp9;
  organization = organization.organization;
  ({ userId: closure_129_1, onInvite } = organization);
  const tmp = importDefault;
  let tmp2 = dependencyMap;
  const tmp3 = getGameOrganizationInviteSendStateKeyDefault;
  const obj = getGameOrganizationInviteSendStateKey;
  let closure_3 = tmp3(obj.toLinkedGameOrganization(organization));
  const tmp5 = closure_4((arg0) => {
    let tmp2;
    if (arg0[closure_3] != null) {
      tmp2 = tmp[closure_1_1];
    }
    if (tmp2 == null) {
      tmp2 = null;
    }
    return tmp2;
  });
  const items = [onInvite, organization];
  const callback = react.useCallback(() => onInvite(organization), items);
  ({ memberCount, maxMembers } = organization);
  const obj2 = useToken;
  const token = obj2.useToken(nativeDefault.modules.mobile.TABLE_ROW_ICON_SIZE);
  const obj3 = { icon: metroRequire(tmp9, obj4), label: organization.name, subLabel: tmp10, trailing: metroRequire(InviteButtonDefault, { sendState: tmp5, onPressSend: callback }), onPress: callback, disabled: tmp5 === InviteSendStates.SENDING || tmp5 === InviteSendStates.SENT };
  const TableRow = TableRow2.TableRow;
  obj4 = { iconUrl: organization.iconUrl, size: token, borderRadius: nativeDefault.radii.md, fallback: "guild" };
  tmp10 = undefined;
  tmp9 = GameOrganizationIconDefault;
  if (null != memberCount) {
    if (null != maxMembers) {
      const obj5 = { direction: "horizontal", spacing: nativeDefault.space.PX_4, align: "center", children: items1 };
      const Stack = tmp4(5735).Stack;
      const obj6 = { size: "xs", color: nativeDefault.colors.ICON_MUTED };
      const GroupIcon = tmp4(6783).GroupIcon;
      items1 = [metroRequire(GroupIcon, obj6), ];
      const obj7 = { variant: "body-xs/medium", color: "text-muted", children: intl.formatToPlainString(_modDef2708.VuENGl, obj8) };
      const Text = tmp4(5736).Text;
      intl = tmp4(1113).intl;
      obj8 = { count: memberCount, max: maxMembers };
      items1[1] = metroRequire(Text, obj7);
      tmp10 = metroImportDefault(Stack, obj5);
    }
  }
  return metroRequire(TableRow, obj3);
});
const result = size.fileFinishedImporting("modules/game_organization_invites/native/GameOrganizationInvitePickerRow.tsx");

export default memoResult;
