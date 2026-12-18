// Module ID: 19903
// Function ID: 19904
// Name: getRestrictedHiddenMediaCount
// Dependencies: [8466, 6555, 2]
// Exports: default

// Module 19903 (getRestrictedHiddenMediaCount)
import formatMessageForwards from "formatMessageForwards" /* 8466 */;
import size from "module_2" /* 2 */;

let tmp;
const StickersUtils = tmp(6555);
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
