// Module ID: 20116
// Function ID: 20117
// Name: getRestrictedHiddenMediaCount
// Dependencies: [8538, 6622, 2]
// Exports: default

// Module 20116 (getRestrictedHiddenMediaCount)
import formatMessageForwards from "formatMessageForwards" /* 8538 */;
import size from "module_2" /* 2 */;

let tmp;
const StickersUtils = tmp(6622);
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
