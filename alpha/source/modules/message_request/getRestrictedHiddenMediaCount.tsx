// Module ID: 20283
// Function ID: 20284
// Name: getRestrictedHiddenMediaCount
// Dependencies: [8641, 6721, 2]
// Exports: default

// Module 20283 (getRestrictedHiddenMediaCount)
import formatMessageForwards from "formatMessageForwards" /* 8641 */;
import size from "module_2" /* 2 */;

let tmp;
const StickersUtils = tmp(6721);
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
