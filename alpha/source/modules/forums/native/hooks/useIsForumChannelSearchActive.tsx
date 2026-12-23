// Module ID: 12248
// Function ID: 12249
// Name: useIsForumChannelSearchActive
// Dependencies: [8452, 12249, 504, 2]
// Exports: useIsForumChannelSearchActive

// Module 12248 (useIsForumChannelSearchActive)
import ForumSearchStore from "ForumSearchStore" /* 8452 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const result = size.fileFinishedImporting("modules/forums/native/hooks/useIsForumChannelSearchActive.tsx");

export function useIsForumChannelSearchActive(channelId) {
  _require = channelId;
  const obj = require("useCanSearchForumPostsByChannelId");
  let canSearchForumPostsByChannelId = obj.useCanSearchForumPostsByChannelId(channelId);
  require("get initialized");
  [][0] = channelId;
  if (canSearchForumPostsByChannelId) {
    canSearchForumPostsByChannelId = null != tmp3;
  }
  return canSearchForumPostsByChannelId;
}
