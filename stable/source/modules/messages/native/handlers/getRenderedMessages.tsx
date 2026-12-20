// Module ID: 11949
// Function ID: 11950
// Name: getRenderedMessages
// Dependencies: [8439, 1071, 2]
// Exports: getRenderedComponents, getRenderedMessages

// Module 11949 (getRenderedMessages)
import Constants from "Constants" /* 1071 */;
import ReferencedMessageStore from "ReferencedMessageStore" /* 8439 */;
import size from "module_2" /* 2 */;

const MessageTypes = Constants.MessageTypes;
const result = size.fileFinishedImporting("modules/messages/native/handlers/getRenderedMessages.tsx");

export function getRenderedMessages(message) {
  let obj = message;
  const tmp = message.type === MessageTypes.THREAD_STARTER_MESSAGE && null != message.messageReference;
  if (tmp) {
    message = ReferencedMessageStore.getMessageByReference(message.messageReference).message;
    obj = message;
  }
  const obj2 = { sourceMessage: obj, contentMessage: obj.getContentMessage() };
  return obj2;
}
export function getRenderedComponents(contentMessage, embedId) {
  let components;
  let closure_0 = embedId;
  if (null == embedId) {
    components = contentMessage.components;
  } else {
    const embeds = contentMessage.embeds;
    const found = embeds.find((id) => id.id === embedId);
    if (found != null) {
      components = found.components;
    }
  }
  return components;
}
