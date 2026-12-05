// Module ID: 15588
// Function ID: 15589
// Name: GuildInviteRow
// Dependencies: [19, 17, 15584, 5818, 21, 15583, 10681, 6650, 5707, 1113, 6799, 2]

// Module 15588 (GuildInviteRow)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import Constants from "Constants" /* 5818 */;
import GuildInviteUtils from "GuildInviteUtils" /* 15583 */;
import GuildInviteSendStateStore from "GuildInviteSendStateStore" /* 15584 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

const View = react_native.View;
const useGuildInviteSendStates = GuildInviteSendStateStore.useGuildInviteSendStates;
const InviteSendStates = Constants.InviteSendStates;
const jsx = Fragment.jsx;
const memoResult = react.memo(function GuildInviteRow(arg0) {
  let end;
  let row;
  let start;
  ({ row, recipientId: require, source: importDefault } = arg0);
  function handlePress() {
    const obj = GuildInviteUtils;
    obj.sendGuildInvite(require, guild.id, importDefault);
  }
  const guild = row.guild;
  ({ start, end } = arg0);
  const tmp = useGuildInviteSendStates((arg0) => {
    let tmp2;
    if (arg0[require] != null) {
      tmp2 = tmp[guild.id];
    }
    return tmp2;
  });
  let tmp2 = jsx;
  ({ guild, size: require("GuildIcon").GuildIconSizes.SMALL });
  const tmp4 = jsx(require("InviteButton"), { sendState: tmp, onPressSend: handlePress });
  require("GuildIcon");
  const tmp7 = <View importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>{null}</View>;
  const Text = require("Text/Text").Text;
  const intl = require("intl").intl;
  let tmp9 = tmp === InviteSendStates.SENDING;
  const obj4 = { count: row.memberCount };
  const tmp3 = guild;
  const tmp6 = require;
  const tmp8 = <Text variant="body-xs/medium" color="text-default">{intl.format(require("intl").t.zRl6XR, obj4)}</Text>;
  if (!tmp9) {
    tmp9 = tmp === InviteSendStates.SENT;
  }
  const obj5 = { icon: tmp7, label: guild.name, trailing: tmp4, subLabel: tmp8, onPress: handlePress, disabled: tmp9, accessibilityState: { disabled: tmp9 }, start, end };
  return tmp2(tmp6(tmp3[10]).TableRow, obj5);
});
const result = size.fileFinishedImporting("modules/instant_invite/native/action_sheet/invite_to_guilds/GuildInviteRow.tsx");

export default memoResult;
