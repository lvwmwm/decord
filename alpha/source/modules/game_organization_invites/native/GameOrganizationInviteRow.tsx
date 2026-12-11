// Module ID: 15428
// Function ID: 15429
// Name: GameOrganizationInviteRow
// Dependencies: [19, 5873, 21, 6856, 1188, 9295, 5297, 10785, 2]

// Module 15428 (GameOrganizationInviteRow)
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 1188 */;
import UserUtilsDefault from "UserUtils" /* 5297 */;
import Constants from "Constants" /* 5873 */;
import TableRow2 from "TableRow" /* 6856 */;
import DiscordTagDefault from "DiscordTag" /* 9295 */;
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
