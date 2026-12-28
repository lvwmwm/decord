// Module ID: 20258
// Function ID: 20259
// Name: getRestrictedHiddenMediaCount
// Dependencies: [8641, 6720, 2]
// Exports: default

// Module 20258 (getRestrictedHiddenMediaCount)
import formatMessageForwards from "formatMessageForwards" /* 8641 */;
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
