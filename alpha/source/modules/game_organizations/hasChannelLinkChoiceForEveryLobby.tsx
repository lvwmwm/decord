// Module ID: 21002
// Function ID: 21003
// Name: hasChannelLinkChoiceForEveryLobby
// Dependencies: [20983, 2]
// Exports: default

// Module 21002 (hasChannelLinkChoiceForEveryLobby)
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 20983 */;
import size from "module_2" /* 2 */;

let closure_0 = GameOrganizationsConstants.GameOrganizationChannelLinkType;
const result = size.fileFinishedImporting("modules/game_organizations/hasChannelLinkChoiceForEveryLobby.tsx");

export default function hasChannelLinkChoiceForEveryLobby(arr, arg1) {
  const constants = arg1;
  return arr.every((item) => {
    let tmp2 = null != tmp;
    if (tmp2) {
      tmp2 = tmp.type === constants.EXISTING || "" !== tmp.new_channel_name;
      const tmp4 = tmp.type === constants.EXISTING || "" !== tmp.new_channel_name;
    }
    return tmp2;
  });
};
