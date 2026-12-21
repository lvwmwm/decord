// Module ID: 21008
// Function ID: 21009
// Name: getSelectableChannelsForLobby
// Dependencies: [32, 20991, 2]
// Exports: default

// Module 21008 (getSelectableChannelsForLobby)
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 20991 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import size from "module_2" /* 2 */;

let set;

const constants = GameOrganizationsConstants.GameOrganizationChannelLinkType;
const result = size.fileFinishedImporting("modules/game_organizations/getSelectableChannelsForLobby.tsx");

export default function getSelectableChannelsForLobby(arg0, arr, arg2) {
  let closure_0 = arg0;
  set = new Set();
  const entries = Object.entries(arg2);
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
      tmp7 = type === constants.EXISTING;
    }
    if (tmp7) {
      let addResult = set.add(tmp6.existing_channel_id);
    }
    continue;
  }
  return arr.filter((linkedLobby) => {
    const tmp = (null == linkedLobby.linkedLobby || linkedLobby.linkedLobby.lobby_id === closure_0) && !set.has(linkedLobby.id);
    return tmp;
  });
};
