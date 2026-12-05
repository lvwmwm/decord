// Module ID: 12140
// Function ID: 12141
// Name: closeCustomKeyboard
// Dependencies: [5772, 2]
// Exports: default

// Module 12140 (closeCustomKeyboard)
import ChatInputUtils from "ChatInputUtils" /* 5772 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/closeCustomKeyboard.native.tsx");

export default function closeCustomKeyboard(id) {
  const obj = ChatInputUtils;
  const bestActiveInputForChannelId = obj.getBestActiveInputForChannelId(id);
  if (bestActiveInputForChannelId != null) {
    bestActiveInputForChannelId.closeCustomKeyboard();
  }
};
