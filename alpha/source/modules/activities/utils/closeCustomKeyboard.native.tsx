// Module ID: 12431
// Function ID: 12432
// Name: closeCustomKeyboard
// Dependencies: [5896, 2]
// Exports: default

// Module 12431 (closeCustomKeyboard)
import ChatInputUtils from "ChatInputUtils" /* 5896 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/closeCustomKeyboard.native.tsx");

export default function closeCustomKeyboard(id) {
  const obj = ChatInputUtils;
  const bestActiveInputForChannelId = obj.getBestActiveInputForChannelId(id);
  if (bestActiveInputForChannelId != null) {
    bestActiveInputForChannelId.closeCustomKeyboard();
  }
};
