// Module ID: 11232
// Function ID: 11233
// Name: closeCustomKeyboard
// Dependencies: [5989, 2]
// Exports: default

// Module 11232 (closeCustomKeyboard)
import ChatInputUtils from "ChatInputUtils" /* 5989 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/closeCustomKeyboard.native.tsx");

export default function closeCustomKeyboard(id) {
  const obj = ChatInputUtils;
  const bestActiveInputForChannelId = obj.getBestActiveInputForChannelId(id);
  if (bestActiveInputForChannelId != null) {
    bestActiveInputForChannelId.closeCustomKeyboard();
  }
};
