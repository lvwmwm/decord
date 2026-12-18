// Module ID: 20151
// Function ID: 20152
// Name: getRestrictedHiddenMediaCount
// Dependencies: [8566, 6650, 2]
// Exports: default

// Module 20151 (getRestrictedHiddenMediaCount)
import formatMessageForwards from "formatMessageForwards" /* 8566 */;
import size from "module_2" /* 2 */;

let tmp;
const StickersUtils = tmp(6650);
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
