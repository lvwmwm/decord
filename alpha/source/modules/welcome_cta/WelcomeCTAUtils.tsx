// Module ID: 8682
// Function ID: 8683
// Name: WelcomeCTAUtils
// Dependencies: [1392, 8683, 1071, 11, 6228, 1259, 2]
// Exports: handleWelcomeCtaClicked, pickHelloSticker, pickWelcomeSticker

// Module 8682 (WelcomeCTAUtils)
import SnowflakeUtilsDefault from "SnowflakeUtils" /* 11 */;
import Constants from "Constants" /* 1071 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import MessageActionCreatorsDefault from "MessageActionCreators" /* 6228 */;
import WelcomeCTAConstants from "WelcomeCTAConstants" /* 8683 */;
import UserStore from "UserStore" /* 1392 */;
import size from "module_2" /* 2 */;

const WELCOME_STICKERS = WelcomeCTAConstants.WELCOME_STICKERS;
const AnalyticEvents = Constants.AnalyticEvents;
const result = size.fileFinishedImporting("modules/welcome_cta/WelcomeCTAUtils.tsx");

export function pickHelloSticker() {
  const currentUser = UserStore.getCurrentUser();
  let id;
  if (currentUser != null) {
    id = currentUser.id;
  }
  let num = 0;
  if (null != id) {
    const obj = SnowflakeUtilsDefault;
    num = obj.extractTimestamp(id);
  }
  return WELCOME_STICKERS[num % WELCOME_STICKERS.length];
}
export function pickWelcomeSticker(id) {
  const currentUser = UserStore.getCurrentUser();
  id = undefined;
  if (currentUser != null) {
    id = currentUser.id;
  }
  let num = 0;
  if (null != id) {
    const obj = SnowflakeUtilsDefault;
    num = obj.extractTimestamp(id);
  }
  const obj2 = SnowflakeUtilsDefault;
  return WELCOME_STICKERS[(num + obj2.extractTimestamp(obj2, id)) % WELCOME_STICKERS.length];
}
export function handleWelcomeCtaClicked(messageChannel, message, stickerId) {
  let id1;
  const sendGreetMessage = MessageActionCreatorsDefault.sendGreetMessage;
  const id = messageChannel.id;
  MessageActionCreatorsDefault;
  const obj = MessageActionCreatorsDefault;
  const obj2 = { channel: messageChannel, message, shouldMention: true, showMentionToggle: true };
  sendGreetMessage(id, stickerId, obj.getSendMessageOptionsForReply(obj2));
  const obj3 = { is_reply: true, sticker_id: stickerId, target_user: message.author.id, sender: id1 };
  const track = AnalyticsUtilsDefault.track;
  const WELCOME_CTA_CLICKED = AnalyticEvents.WELCOME_CTA_CLICKED;
  AnalyticsUtilsDefault;
  const currentUser = UserStore.getCurrentUser();
  id1 = undefined;
  if (currentUser != null) {
    id1 = currentUser.id;
  }
  track(WELCOME_CTA_CLICKED, obj3);
}
