// Module ID: 9028
// Function ID: 9029
// Name: ReadStateUtils
// Dependencies: [5430, 6097, 6098, 504, 2]
// Exports: getHasImportantUnread, useHasImportantUnread

// Module 9028 (ReadStateUtils)
import ReadStateConstants from "ReadStateConstants" /* 6098 */;
import ReadStateStore from "ReadStateStore" /* 5430 */;
import UserGuildSettingsStore from "UserGuildSettingsStore" /* 6097 */;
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
