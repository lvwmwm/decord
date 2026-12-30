// Module ID: 20308
// Function ID: 20309
// Name: getRestrictedHiddenMediaCount
// Dependencies: [8638, 6721, 2]
// Exports: default

// Module 20308 (getRestrictedHiddenMediaCount)
import formatMessageForwards from "formatMessageForwards" /* 8638 */;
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
