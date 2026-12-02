// Module ID: 14475
// Function ID: 14476
// Name: ApplicationSubscriptionPurchaseSystemMessage
// Dependencies: [12067, 10670, 14438, 14439, 2]
// Exports: createApplicationSubscriptionPurchaseSystemMessage

// Module 14475 (ApplicationSubscriptionPurchaseSystemMessage)
import ApplicationSubscriptionSystemMessageUtils from "ApplicationSubscriptionSystemMessageUtils" /* 10670 */;
import useAuthorWithProcessedColor from "useAuthorWithProcessedColor" /* 12067 */;
import formatUsernameOnClickDefault from "formatUsernameOnClick" /* 14438 */;
import createCommonMessageDefault from "createCommonMessage" /* 14439 */;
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
