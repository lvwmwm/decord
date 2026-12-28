// Module ID: 8727
// Function ID: 8728
// Name: StageTopicSystemMessage
// Dependencies: [8647, 1114, 8649, 8651, 2]
// Exports: createStageTopicSystemMessage

// Module 8727 (StageTopicSystemMessage)
import intl2 from "intl" /* 1114 */;
import useAuthorWithProcessedColor from "useAuthorWithProcessedColor" /* 8647 */;
import formatUsernameOnClickDefault from "formatUsernameOnClick" /* 8649 */;
import createCommonMessageDefault from "createCommonMessage" /* 8651 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/renderer/system_messages/StageTopicSystemMessage.tsx");

export function createStageTopicSystemMessage(message) {
  let formatToParts;
  let obj3;
  let ro3RM0;
  message = message.message;
  const roleStyle = message.roleStyle;
  const obj = useAuthorWithProcessedColor;
  const messageAuthorWithProcessedColor = obj.getMessageAuthorWithProcessedColor(message);
  const obj2 = { content: formatToParts(ro3RM0, obj3) };
  const intl = intl2.intl;
  formatToParts = intl.formatToParts;
  obj3 = { username: messageAuthorWithProcessedColor.nick, usernameOnClick: formatUsernameOnClickDefault({ message, author: messageAuthorWithProcessedColor, roleStyle }), topic: message.content };
  ro3RM0 = intl2.t.ro3RM0;
  const merged = Object.assign(createCommonMessageDefault(message));
  return obj2;
}
