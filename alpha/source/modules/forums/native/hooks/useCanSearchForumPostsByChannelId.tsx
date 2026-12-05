// Module ID: 11682
// Function ID: 11683
// Name: useCanSearchForumPostsByChannelId
// Dependencies: [5035, 5118, 1071, 504, 2]
// Exports: useCanSearchForumPostsByChannelId

// Module 11682 (useCanSearchForumPostsByChannelId)
import Constants from "Constants" /* 1071 */;
import ChannelStore from "ChannelStore" /* 5035 */;
import PermissionStore from "PermissionStore" /* 5118 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const Permissions = Constants.Permissions;
const result = size.fileFinishedImporting("modules/forums/native/hooks/useCanSearchForumPostsByChannelId.tsx");

export function useCanSearchForumPostsByChannelId(channelId) {
  _require = channelId;
  const items = [ChannelStore, PermissionStore];
  const obj = require("get initialized");
  return obj.useStateFromStores(items, () => {
    const channel = ChannelStore.getChannel(channelId);
    const canResult = null != channel && PermissionStore.can(Permissions.READ_MESSAGE_HISTORY, channel);
    return canResult;
  });
}
