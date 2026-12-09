// Module ID: 19759
// Function ID: 19760
// Name: getRestrictedHiddenMediaCount
// Dependencies: [8419, 6518, 2]
// Exports: default

// Module 19759 (getRestrictedHiddenMediaCount)
import formatMessageForwards from "formatMessageForwards" /* 8419 */;
import size from "module_2" /* 2 */;

let tmp;
const StickersUtils = tmp(6518);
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
