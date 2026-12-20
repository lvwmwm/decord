// Module ID: 21006
// Function ID: 21007
// Name: useChannelLinkChoiceLinks
// Dependencies: [5151, 5241, 1391, 20985, 504, 5924, 2]
// Exports: default

// Module 21006 (useChannelLinkChoiceLinks)
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 20985 */;
import ChannelStore from "ChannelStore" /* 5151 */;
import RelationshipStore from "RelationshipStore" /* 5241 */;
import UserStore from "UserStore" /* 1391 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, channel, closure_2, dependencyMap;

let closure_5 = GameOrganizationsConstants.GameOrganizationChannelLinkType;
const result = size.fileFinishedImporting("modules/game_organizations/useChannelLinkChoiceLinks.tsx");

export default function useChannelLinkChoiceLinks(arr, arg1) {
  let closure_1;
  let constants;
  let items2;
  _require = arr;
  dependencyMap = arg1;
  let obj = require("get initialized");
  const items = [closure_2, UserStore, items2];
  const items1 = [arr, arg1];
  closure_2 = obj.useStateFromStoresArray(items, () => arr.map((item) => {
    if (null == closure_1_1[item.lobbyId]) {
      return null;
    } else if (closure_1_1[item.lobbyId].type === constants.NEW) {
      return closure_1_1[item.lobbyId].new_channel_name;
    } else {
      channel = channel.getChannel(tmp.existing_channel_id);
      let str = "";
      if (null != channel) {
        const obj = arr(closure_1[5]);
        str = obj.computeChannelName(channel, UserStore, items2);
      }
      return str;
    }
  }), items1);
  items2 = [];
  const item = arr.forEach((lobbyId, index) => {
    if (null != closure_2[index]) {
      const obj = { id: lobbyId.lobbyId, channelName: closure_2[index], chatName: lobbyId.name };
      items2.push(obj);
    }
  });
  return items2;
};
