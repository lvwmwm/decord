// Module ID: 19884
// Function ID: 19885
// Name: getRestrictedHiddenMediaCount
// Dependencies: [8465, 6555, 2]
// Exports: default

// Module 19884 (getRestrictedHiddenMediaCount)
import formatMessageForwards from "formatMessageForwards" /* 8465 */;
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
