// Module ID: 6791
// Function ID: 6792
// Name: canEditMessage
// Dependencies: [1071, 6792, 6335, 6793, 2]
// Exports: default, isSocialSdkComponentsMessage

// Module 6791 (canEditMessage)
import MessageRecordUtils from "MessageRecordUtils" /* 6335 */;
import isSystemMessageDefault from "isSystemMessage" /* 6792 */;
import isForwardMessageDefault from "isForwardMessage" /* 6793 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

let c3;
let closure_4;
let hasOwnProperty;
({ MessageFlags: c3, MessageStates: closure_4, MessageTypes: hasOwnProperty } = Constants);
let result = size.fileFinishedImporting("modules/messages/canEditMessage.tsx");

export default function canEditMessage(author, arg1) {
  let tmp = null != arg1;
  if (tmp) {
    let tmp3 = author.author.id === arg1;
    if (tmp3) {
      let tmp5 = author.state === constants2.SENT;
      if (tmp5) {
        let tmp9 = !isSystemMessageDefault(author);
        isSystemMessageDefault(author);
        if (tmp9) {
          const obj = MessageRecordUtils;
          let result = obj.canEditMessageWithStickers(author);
          if (result) {
            let tmp14 = !author.hasFlag(constants.IS_VOICE_MESSAGE);
            author.hasFlag(constants.IS_VOICE_MESSAGE);
            if (tmp14) {
              let tmp16 = !author.hasFlag(constants.DISCORD_MANAGED);
              author.hasFlag(constants.DISCORD_MANAGED);
              if (tmp16) {
                let tmp18 = !(author.hasFlag(constants.SENT_BY_SOCIAL_LAYER_INTEGRATION) && author.hasFlag(constants.IS_COMPONENTS_V2));
                author.hasFlag(constants.SENT_BY_SOCIAL_LAYER_INTEGRATION) && author.hasFlag(constants.IS_COMPONENTS_V2);
                if (tmp18) {
                  let tmp19 = null == author.referralTrialOfferId;
                  if (tmp19) {
                    let tmp21 = !author.isPoll();
                    author.isPoll();
                    if (tmp21) {
                      let tmp23 = !tmp6(6793)(author);
                      isForwardMessageDefault(author);
                      if (tmp23) {
                        tmp23 = author.type !== hasOwnProperty.MEDIA_MENTION_MESSAGE;
                      }
                      tmp21 = tmp23;
                    }
                    tmp19 = tmp21;
                  }
                  tmp18 = tmp19;
                }
                tmp16 = tmp18;
              }
              tmp14 = tmp16;
            }
            result = tmp14;
          }
          tmp9 = result;
        }
        tmp5 = tmp9;
      }
      tmp3 = tmp5;
    }
    tmp = tmp3;
  }
  return tmp;
};
export function isSocialSdkComponentsMessage(message) {
  const tmp2 = message.hasFlag(constants.SENT_BY_SOCIAL_LAYER_INTEGRATION) && message.hasFlag(constants.IS_COMPONENTS_V2);
  return tmp2;
}
