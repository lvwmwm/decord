// Module ID: 12265
// Function ID: 12266
// Name: closeCustomKeyboard
// Dependencies: [5824, 2]
// Exports: default

// Module 12265 (closeCustomKeyboard)
import ChatInputUtils from "ChatInputUtils" /* 5824 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/closeCustomKeyboard.native.tsx");

export default function closeCustomKeyboard(id) {
  const obj = ChatInputUtils;
  const bestActiveInputForChannelId = obj.getBestActiveInputForChannelId(id);
  if (bestActiveInputForChannelId != null) {
    bestActiveInputForChannelId.closeCustomKeyboard();
  }
};
