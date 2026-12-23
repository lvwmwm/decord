// Module ID: 20237
// Function ID: 20238
// Name: getRestrictedHiddenMediaCount
// Dependencies: [8638, 6720, 2]
// Exports: default

// Module 20237 (getRestrictedHiddenMediaCount)
import formatMessageForwards from "formatMessageForwards" /* 8638 */;
import size from "module_2" /* 2 */;

let tmp;
const StickersUtils = tmp(6720);
let result = size.fileFinishedImporting("modules/message_request/getRestrictedHiddenMediaCount.tsx");

export default function getRestrictedHiddenMediaCount(message) {
  const obj = formatMessageForwards;
  const result = obj.maybeCreateSingleForwardForMessage(message);
  if (null != result) {
    message = result.messageSnapshot.message;
  }
  const sum = message.attachments.length + message.embeds.length;
  const tmpResult = StickersUtils;
  return sum + tmpResult.getMessageStickers(message).length;
};
