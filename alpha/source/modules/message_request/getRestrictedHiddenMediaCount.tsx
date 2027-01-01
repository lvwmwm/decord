// Module ID: 20326
// Function ID: 20327
// Name: getRestrictedHiddenMediaCount
// Dependencies: [8639, 6721, 2]
// Exports: default

// Module 20326 (getRestrictedHiddenMediaCount)
import formatMessageForwards from "formatMessageForwards" /* 8639 */;
import size from "module_2" /* 2 */;

let tmp;
const StickersUtils = tmp(6721);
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
