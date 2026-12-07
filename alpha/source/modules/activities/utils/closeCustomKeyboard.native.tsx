// Module ID: 12177
// Function ID: 12178
// Name: closeCustomKeyboard
// Dependencies: [5773, 2]
// Exports: default

// Module 12177 (closeCustomKeyboard)
import ChatInputUtils from "ChatInputUtils" /* 5773 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/closeCustomKeyboard.native.tsx");

export default function closeCustomKeyboard(id) {
  const obj = ChatInputUtils;
  const bestActiveInputForChannelId = obj.getBestActiveInputForChannelId(id);
  if (bestActiveInputForChannelId != null) {
    bestActiveInputForChannelId.closeCustomKeyboard();
  }
};
