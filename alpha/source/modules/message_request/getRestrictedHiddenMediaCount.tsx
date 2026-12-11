// Module ID: 19837
// Function ID: 19838
// Name: getRestrictedHiddenMediaCount
// Dependencies: [8460, 6555, 2]
// Exports: default

// Module 19837 (getRestrictedHiddenMediaCount)
import formatMessageForwards from "formatMessageForwards" /* 8460 */;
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
