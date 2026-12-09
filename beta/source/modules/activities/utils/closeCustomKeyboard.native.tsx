// Module ID: 12179
// Function ID: 12180
// Name: closeCustomKeyboard
// Dependencies: [5775, 2]
// Exports: default

// Module 12179 (closeCustomKeyboard)
import ChatInputUtils from "ChatInputUtils" /* 5775 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/closeCustomKeyboard.native.tsx");

export default function closeCustomKeyboard(id) {
  const obj = ChatInputUtils;
  const bestActiveInputForChannelId = obj.getBestActiveInputForChannelId(id);
  if (bestActiveInputForChannelId != null) {
    bestActiveInputForChannelId.closeCustomKeyboard();
  }
};
