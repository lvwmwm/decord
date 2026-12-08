// Module ID: 12187
// Function ID: 12188
// Name: closeCustomKeyboard
// Dependencies: [5776, 2]
// Exports: default

// Module 12187 (closeCustomKeyboard)
import ChatInputUtils from "ChatInputUtils" /* 5776 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/closeCustomKeyboard.native.tsx");

export default function closeCustomKeyboard(id) {
  const obj = ChatInputUtils;
  const bestActiveInputForChannelId = obj.getBestActiveInputForChannelId(id);
  if (bestActiveInputForChannelId != null) {
    bestActiveInputForChannelId.closeCustomKeyboard();
  }
};
