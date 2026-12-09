// Module ID: 19694
// Function ID: 19695
// Name: getRestrictedHiddenMediaCount
// Dependencies: [8399, 6503, 2]
// Exports: default

// Module 19694 (getRestrictedHiddenMediaCount)
import formatMessageForwards from "formatMessageForwards" /* 8399 */;
import size from "module_2" /* 2 */;

let tmp;
const StickersUtils = tmp(6503);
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
