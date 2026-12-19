// Module ID: 21001
// Function ID: 21002
// Name: canCreateNewChannelForLobby
// Dependencies: [32, 20983, 5157, 2]
// Exports: default

// Module 21001 (canCreateNewChannelForLobby)
import ChannelConstants from "ChannelConstants" /* 5157 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 20983 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import size from "module_2" /* 2 */;

const constants = GameOrganizationsConstants.GameOrganizationChannelLinkType;
const MAX_GUILD_CHANNELS = ChannelConstants.MAX_GUILD_CHANNELS;
const result = size.fileFinishedImporting("modules/game_organizations/canCreateNewChannelForLobby.tsx");

export default function canCreateNewChannelForLobby(arg0, arg1, arg2) {
  let num = 0;
  const entries = Object.entries(arg1);
  const tmp2 = entries[Symbol.iterator]();
  while (tmp2 !== undefined) {
    let tmp5 = _slicedToArray(tmp3, 2);
    let tmp6 = tmp5[1];
    let tmp7 = tmp5[0] !== arg0;
    if (tmp7) {
      let type;
      if (tmp6 != null) {
        type = tmp6.type;
      }
      tmp7 = type === constants.NEW;
    }
    if (tmp7) {
      num = num + 1;
    }
    continue;
  }
  return arg2 + num < MAX_GUILD_CHANNELS;
};
