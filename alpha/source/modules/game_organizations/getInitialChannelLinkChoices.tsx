// Module ID: 20990
// Function ID: 20991
// Name: getInitialChannelLinkChoices
// Dependencies: [20983, 2]
// Exports: default

// Module 20990 (getInitialChannelLinkChoices)
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 20983 */;
import size from "module_2" /* 2 */;

let linkedLobby;

let closure_0 = GameOrganizationsConstants.GameOrganizationChannelLinkType;
const result = size.fileFinishedImporting("modules/game_organizations/getInitialChannelLinkChoices.tsx");

export default function getInitialChannelLinkChoices(arg0, arg1) {
  closure_0 = arg1;
  let obj = {};
  function _loop(iter) {
    closure_0 = iter;
    const found = closure_0.find((linkedLobby) => {
      linkedLobby = linkedLobby.linkedLobby;
      let lobby_id;
      if (linkedLobby != null) {
        lobby_id = linkedLobby.lobby_id;
      }
      return lobby_id === lobbyId.lobbyId;
    });
    if (null != found) {
      obj = { type: closure_0.EXISTING, existing_channel_id: found.id };
      obj[iter.lobbyId] = obj;
    }
  }
  const iter = arg0[Symbol.iterator]();
  while (iter !== undefined) {
    let _loopResult = _loop(iter.next());
    continue;
  }
  return obj;
};
