// Module ID: 11256
// Function ID: 11257
// Name: closeCustomKeyboard
// Dependencies: [5992, 2]
// Exports: default

// Module 11256 (closeCustomKeyboard)
import ChatInputUtils from "ChatInputUtils" /* 5992 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/closeCustomKeyboard.native.tsx");

export default function closeCustomKeyboard(id) {
  const obj = ChatInputUtils;
  const bestActiveInputForChannelId = obj.getBestActiveInputForChannelId(id);
  if (bestActiveInputForChannelId != null) {
    bestActiveInputForChannelId.closeCustomKeyboard();
  }
};
