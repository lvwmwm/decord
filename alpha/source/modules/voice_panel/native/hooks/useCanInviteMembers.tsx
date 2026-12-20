// Module ID: 19087
// Function ID: 19088
// Name: useCanInviteMembers
// Dependencies: [5151, 5231, 1082, 563, 2]
// Exports: useCanInviteMembers

// Module 19087 (useCanInviteMembers)
import Constants from "Constants" /* 1082 */;
import ChannelStore from "ChannelStore" /* 5151 */;
import PermissionStore from "PermissionStore" /* 5231 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const Permissions = Constants.Permissions;
const result = size.fileFinishedImporting("modules/voice_panel/native/hooks/useCanInviteMembers.tsx");

export function useCanInviteMembers(id) {
  _require = id;
  const items = [ChannelStore, PermissionStore];
  const items1 = [id];
  const obj = require("useStateFromStores");
  return obj.useStateFromStores(items, () => {
    const channel = ChannelStore.getChannel(id);
    const canResult = null != channel && PermissionStore.can(Permissions.CONNECT, channel) && PermissionStore.can(Permissions.CREATE_INSTANT_INVITE, channel);
    return canResult;
  }, items1);
}
