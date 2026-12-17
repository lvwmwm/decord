// Module ID: 20066
// Function ID: 20067
// Name: getRestrictedHiddenMediaCount
// Dependencies: [8551, 6640, 2]
// Exports: default

// Module 20066 (getRestrictedHiddenMediaCount)
import formatMessageForwards from "formatMessageForwards" /* 8551 */;
import size from "module_2" /* 2 */;

let tmp;
const StickersUtils = tmp(6640);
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
