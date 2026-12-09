// Module ID: 12222
// Function ID: 12223
// Name: closeCustomKeyboard
// Dependencies: [5790, 2]
// Exports: default

// Module 12222 (closeCustomKeyboard)
import ChatInputUtils from "ChatInputUtils" /* 5790 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/closeCustomKeyboard.native.tsx");

export default function closeCustomKeyboard(id) {
  const obj = ChatInputUtils;
  const bestActiveInputForChannelId = obj.getBestActiveInputForChannelId(id);
  if (bestActiveInputForChannelId != null) {
    bestActiveInputForChannelId.closeCustomKeyboard();
  }
};
