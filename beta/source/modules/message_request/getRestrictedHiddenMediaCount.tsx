// Module ID: 19269
// Function ID: 19270
// Name: getRestrictedHiddenMediaCount
// Dependencies: [14378, 6780, 2]
// Exports: default

// Module 19269 (getRestrictedHiddenMediaCount)
import formatMessageForwards from "formatMessageForwards" /* 14378 */;
import size from "module_2" /* 2 */;

let tmp;
const StickersUtils = tmp(6780);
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
