// Module ID: 12282
// Function ID: 12283
// Name: closeCustomKeyboard
// Dependencies: [5827, 2]
// Exports: default

// Module 12282 (closeCustomKeyboard)
import ChatInputUtils from "ChatInputUtils" /* 5827 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/closeCustomKeyboard.native.tsx");

export default function closeCustomKeyboard(id) {
  const obj = ChatInputUtils;
  const bestActiveInputForChannelId = obj.getBestActiveInputForChannelId(id);
  if (bestActiveInputForChannelId != null) {
    bestActiveInputForChannelId.closeCustomKeyboard();
  }
};
