// Module ID: 14417
// Function ID: 14418
// Name: ApplicationSubscriptionPurchaseSystemMessage
// Dependencies: [12010, 10613, 14380, 14381, 2]
// Exports: createApplicationSubscriptionPurchaseSystemMessage

// Module 14417 (ApplicationSubscriptionPurchaseSystemMessage)
import ApplicationSubscriptionSystemMessageUtils from "ApplicationSubscriptionSystemMessageUtils" /* 10613 */;
import useAuthorWithProcessedColor from "useAuthorWithProcessedColor" /* 12010 */;
import formatUsernameOnClickDefault from "formatUsernameOnClick" /* 14380 */;
import createCommonMessageDefault from "createCommonMessage" /* 14381 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/renderer/system_messages/ApplicationSubscriptionPurchaseSystemMessage.tsx");

export function createApplicationSubscriptionPurchaseSystemMessage(message) {
  let getApplicationSubscriptionSystemMessageASTContent;
  let obj3;
  message = message.message;
  const roleStyle = message.roleStyle;
  const obj = useAuthorWithProcessedColor;
  const messageAuthorWithProcessedColor = obj.getMessageAuthorWithProcessedColor(message);
  const obj2 = { content: getApplicationSubscriptionSystemMessageASTContent(obj3) };
  getApplicationSubscriptionSystemMessageASTContent = ApplicationSubscriptionSystemMessageUtils.getApplicationSubscriptionSystemMessageASTContent;
  obj3 = { application: message.application, username: messageAuthorWithProcessedColor.nick, usernameOnClick: formatUsernameOnClickDefault({ message, author: messageAuthorWithProcessedColor, roleStyle }) };
  const merged = Object.assign(createCommonMessageDefault(message));
  return obj2;
}
