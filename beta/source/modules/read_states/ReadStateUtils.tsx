// Module ID: 8968
// Function ID: 8969
// Name: ReadStateUtils
// Dependencies: [5379, 6046, 6047, 504, 2]
// Exports: getHasImportantUnread, useHasImportantUnread

// Module 8968 (ReadStateUtils)
import ReadStateConstants from "ReadStateConstants" /* 6047 */;
import ReadStateStore from "ReadStateStore" /* 5379 */;
import UserGuildSettingsStore from "UserGuildSettingsStore" /* 6046 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const UnreadSetting = ReadStateConstants.UnreadSetting;
const result = size.fileFinishedImporting("modules/read_states/ReadStateUtils.tsx");

export function getHasImportantUnread(channel) {
  const hasUnreadResult = ReadStateStore.hasUnread(channel.id) && UserGuildSettingsStore.resolveUnreadSetting(channel) === UnreadSetting.ALL_MESSAGES;
  return hasUnreadResult;
}
export function useHasImportantUnread(arg0) {
  let id;
  _require = arg0;
  const items = [ReadStateStore, UserGuildSettingsStore];
  const obj = require("get initialized");
  return obj.useStateFromStores(items, () => {
    let hasUnreadResult = ReadStateStore.hasUnread(id.id);
    const tmp = id;
    if (hasUnreadResult) {
      hasUnreadResult = UserGuildSettingsStore.resolveUnreadSetting(tmp) === UnreadSetting.ALL_MESSAGES;
    }
    return hasUnreadResult;
  });
}
