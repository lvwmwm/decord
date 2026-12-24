// Module ID: 21130
// Function ID: 21131
// Name: canCreateNewChannelForLobby
// Dependencies: [32, 21112, 5254, 2]
// Exports: default

// Module 21130 (canCreateNewChannelForLobby)
import ChannelConstants from "ChannelConstants" /* 5254 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 21112 */;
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
