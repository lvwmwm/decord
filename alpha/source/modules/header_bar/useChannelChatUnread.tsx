// Module ID: 9307
// Function ID: 9308
// Name: useChannelChatUnread
// Dependencies: [5577, 504, 2]
// Exports: useChannelChatUnread

// Module 9307 (useChannelChatUnread)
import ReadStateStore from "ReadStateStore" /* 5577 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const result = size.fileFinishedImporting("modules/header_bar/useChannelChatUnread.tsx");

export function useChannelChatUnread(id) {
  _require = id;
  let obj = require("get initialized");
  const items = [ReadStateStore];
  const items1 = [id];
  return obj.useStateFromStoresObject(items, () => {
    let num;
    const obj = { hasUnread: null != id && ReadStateStore.hasUnread(tmp), mentionCount: num };
    num = 0;
    if (null != id) {
      num = ReadStateStore.getMentionCount(tmp);
    }
    return obj;
  }, items1);
}
