// Module ID: 20235
// Function ID: 20236
// Name: getRestrictedHiddenMediaCount
// Dependencies: [8636, 6718, 2]
// Exports: default

// Module 20235 (getRestrictedHiddenMediaCount)
import formatMessageForwards from "formatMessageForwards" /* 8636 */;
import size from "module_2" /* 2 */;

let tmp;
const StickersUtils = tmp(6718);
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
