// Module ID: 11075
// Function ID: 11076
// Name: closeCustomKeyboard
// Dependencies: [5893, 2]
// Exports: default

// Module 11075 (closeCustomKeyboard)
import ChatInputUtils from "ChatInputUtils" /* 5893 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/closeCustomKeyboard.native.tsx");

export default function closeCustomKeyboard(id) {
  const obj = ChatInputUtils;
  const bestActiveInputForChannelId = obj.getBestActiveInputForChannelId(id);
  if (bestActiveInputForChannelId != null) {
    bestActiveInputForChannelId.closeCustomKeyboard();
  }
};
