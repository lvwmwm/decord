// Module ID: 19685
// Function ID: 19686
// Name: getRestrictedHiddenMediaCount
// Dependencies: [8397, 6501, 2]
// Exports: default

// Module 19685 (getRestrictedHiddenMediaCount)
import formatMessageForwards from "formatMessageForwards" /* 8397 */;
import size from "module_2" /* 2 */;

let tmp;
const StickersUtils = tmp(6501);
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
