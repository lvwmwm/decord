// Module ID: 21135
// Function ID: 21136
// Name: useLinkableChannels
// Dependencies: [5329, 5330, 1071, 504, 2]
// Exports: default

// Module 21135 (useLinkableChannels)
import GuildChannelStore from "GuildChannelStore" /* 5329 */;
import PermissionStore from "PermissionStore" /* 5330 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let closure_4;
let hasOwnProperty;
({ ChannelTypes: closure_4, Permissions: hasOwnProperty } = Constants);
const result = size.fileFinishedImporting("modules/game_organizations/useLinkableChannels.tsx");

export default function useLinkableChannels(arg0) {
  let closure_0;
  _require = arg0;
  const obj = require("get initialized");
  const items = [GuildChannelStore, PermissionStore];
  return obj.useStateFromStoresArray(items, () => {
    let constants;
    let constants2;
    const selectableChannels = GuildChannelStore.getSelectableChannels(closure_0);
    const mapped = selectableChannels.map((channel) => channel.channel);
    return mapped.filter((type) => {
      const canResult = type.type === constants.GUILD_TEXT && !type.nsfw && obj.can(constants2.MANAGE_CHANNELS, type) && obj.can(constants2.VIEW_CHANNEL, type) && obj.can(constants2.SEND_MESSAGES, type);
      return canResult;
    });
  });
};
