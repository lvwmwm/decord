// Module ID: 10256
// Function ID: 10257
// Name: closeCustomKeyboard
// Dependencies: [5286, 2]
// Exports: default

// Module 10256 (closeCustomKeyboard)
import ChatInputUtils from "ChatInputUtils" /* 5286 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/closeCustomKeyboard.native.tsx");

export default function closeCustomKeyboard(id) {
  const obj = ChatInputUtils;
  const bestActiveInputForChannelId = obj.getBestActiveInputForChannelId(id);
  if (bestActiveInputForChannelId != null) {
    bestActiveInputForChannelId.closeCustomKeyboard();
  }
};
