// Module ID: 12382
// Function ID: 12383
// Name: GameOrganizationInvitePickerRow
// Dependencies: [19, 10899, 5967, 21, 12383, 5846, 575, 6952, 12384, 5854, 6909, 5855, 1114, 2704, 10901, 2]

// Module 12382 (GameOrganizationInvitePickerRow)
import useToken from "useToken" /* 5846 */;
import Constants from "Constants" /* 5967 */;
import InstantInviteSendStateStore from "InstantInviteSendStateStore" /* 10899 */;
import getGameOrganizationInviteSendStateKey from "getGameOrganizationInviteSendStateKey" /* 12383 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import size from "module_2" /* 2 */;

const getGameOrganizationInviteSendStateKeyDefault = getGameOrganizationInviteSendStateKey;

let metroImportDefault;
let metroRequire;
let tmp;
const nativeDefault = tmp(575);
const _modDef2704 = tmp(2704);
const InviteButtonDefault = tmp(10901);
const GameOrganizationIconDefault = tmp(12384);
let closure_4 = InstantInviteSendStateStore.useInstantInviteSendStates;
const InviteSendStates = Constants.InviteSendStates;
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
const memoResult = react.memo(function GameOrganizationInvitePickerRow(organization) {
  let closure_129_1;
  let intl;
  let items1;
  let maxMembers;
  let memberCount;
  let obj3;
  let obj7;
  let onInvite;
  let tmp10;
  organization = organization.organization;
  ({ userId: closure_129_1, onInvite } = organization);
  closure_4 = undefined;
  let tmp = importDefault;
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
  closure_4 = tmp6;
  const items = [tmp5 === InviteSendStates.SENDING || tmp5 === InviteSendStates.SENT, onInvite, organization];
  const callback = react.useCallback(() => {
    const tmp = closure_4;
    if (!tmp) {
      onInvite(organization);
    }
  }, items);
  ({ memberCount, maxMembers } = organization);
  const tmp4Result = useToken;
  const token = tmp4Result.useToken(nativeDefault.modules.mobile.TABLE_ROW_ICON_SIZE);
  const obj2 = { icon: metroRequire(GameOrganizationIconDefault, obj3), label: organization.name, subLabel: tmp10, trailing: metroRequire(InviteButtonDefault, { sendState: tmp5, onPressSend: callback }), onPress: callback, disabled: null, accessibilityState: { disabled: tmp5 === InviteSendStates.SENDING || tmp5 === InviteSendStates.SENT } };
  const TableRow = tmp4(6952).TableRow;
  tmp10 = undefined;
  obj3 = { iconUrl: organization.iconUrl, size: token, fallback: "guild" };
  if (null != memberCount) {
    if (null != maxMembers) {
      const obj4 = { direction: "horizontal", spacing: nativeDefault.space.PX_4, align: "center", children: items1 };
      const Stack = tmp4(5854).Stack;
      const obj5 = { size: "xs", color: nativeDefault.colors.ICON_MUTED };
      const GroupIcon = tmp4(6909).GroupIcon;
      items1 = [metroRequire(GroupIcon, obj5), ];
      const obj6 = { variant: "body-xs/medium", color: "text-muted", children: intl.formatToPlainString(_modDef2704.VuENGl, obj7) };
      const Text = tmp4(5855).Text;
      intl = tmp4(1114).intl;
      obj7 = { count: memberCount, max: maxMembers };
      items1[1] = metroRequire(Text, obj6);
      tmp10 = metroImportDefault(Stack, obj4);
    }
  }
  return metroRequire(TableRow, obj2);
});
const result = size.fileFinishedImporting("modules/game_organization_invites/native/GameOrganizationInvitePickerRow.tsx");

export default memoResult;
