// Module ID: 11237
// Function ID: 11238
// Name: closeCustomKeyboard
// Dependencies: [5991, 2]
// Exports: default

// Module 11237 (closeCustomKeyboard)
import ChatInputUtils from "ChatInputUtils" /* 5991 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/closeCustomKeyboard.native.tsx");

export default function closeCustomKeyboard(id) {
  const obj = ChatInputUtils;
  const bestActiveInputForChannelId = obj.getBestActiveInputForChannelId(id);
  if (bestActiveInputForChannelId != null) {
    bestActiveInputForChannelId.closeCustomKeyboard();
  }
};
