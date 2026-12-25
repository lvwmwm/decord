// Module ID: 15901
// Function ID: 15902
// Name: GameOrganizationInviteRow
// Dependencies: [19, 6037, 21, 7022, 1189, 9496, 5598, 10992, 2]

// Module 15901 (GameOrganizationInviteRow)
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 1189 */;
import UserUtilsDefault from "UserUtils" /* 5598 */;
import Constants from "Constants" /* 6037 */;
import TableRow2 from "TableRow" /* 7022 */;
import DiscordTagDefault from "DiscordTag" /* 9496 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const InviteSendStates = Constants.InviteSendStates;
const jsx = Fragment.jsx;
const memoResult = react.memo(function GameOrganizationInviteRow(user) {
  let end;
  let obj4;
  let onInvite;
  let sendState;
  let start;
  user = user.user;
  ({ sendState, onInvite } = user);
  let closure_2;
  let tmp = sendState === InviteSendStates.SENDING;
  ({ start, end } = user);
  if (!tmp) {
    tmp = sendState === InviteSendStates.SENT;
  }
  closure_2 = tmp;
  const items = [tmp, onInvite, user];
  const callback = react.useCallback(() => {
    const tmp = closure_2;
    if (!tmp) {
      onInvite(user);
    }
  }, items);
  const TableRow = TableRow2.TableRow;
  ({ source: user.getAvatarSource(undefined), size: native.AvatarSizes.REFRESH_MEDIUM_32 });
  const Avatar = native.Avatar;
  ({ nick: obj4.getGlobalName(user), user });
  DiscordTagDefault;
  obj4 = UserUtilsDefault;
  return <TableRow start={start} end={end} icon={null} label={null} trailing={null} onPress={callback} disabled={null} accessibilityState={{ disabled: tmp }} />;
});
const result = size.fileFinishedImporting("modules/game_organization_invites/native/GameOrganizationInviteRow.tsx");

export default memoResult;
