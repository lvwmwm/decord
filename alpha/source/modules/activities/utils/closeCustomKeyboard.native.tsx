// Module ID: 12472
// Function ID: 12473
// Name: closeCustomKeyboard
// Dependencies: [5921, 2]
// Exports: default

// Module 12472 (closeCustomKeyboard)
import ChatInputUtils from "ChatInputUtils" /* 5921 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/closeCustomKeyboard.native.tsx");

export default function closeCustomKeyboard(id) {
  const obj = ChatInputUtils;
  const bestActiveInputForChannelId = obj.getBestActiveInputForChannelId(id);
  if (bestActiveInputForChannelId != null) {
    bestActiveInputForChannelId.closeCustomKeyboard();
  }
};
