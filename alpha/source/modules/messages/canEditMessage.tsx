// Module ID: 6696
// Function ID: 6697
// Name: canEditMessage
// Dependencies: [1071, 6697, 6240, 6698, 2]
// Exports: default

// Module 6696 (canEditMessage)
import MessageRecordUtils from "MessageRecordUtils" /* 6240 */;
import isSystemMessageDefault from "isSystemMessage" /* 6697 */;
import isForwardMessageDefault from "isForwardMessage" /* 6698 */;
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
              let tmp16 = !author.hasFlag(tmp12.DISCORD_MANAGED);
              author.hasFlag(constants.DISCORD_MANAGED);
              if (tmp16) {
                let tmp17 = null == author.referralTrialOfferId;
                if (tmp17) {
                  let tmp19 = !author.isPoll();
                  author.isPoll();
                  if (tmp19) {
                    let tmp21 = !tmp6(6698)(author);
                    isForwardMessageDefault(author);
                    if (tmp21) {
                      tmp21 = author.type !== hasOwnProperty.MEDIA_MENTION_MESSAGE;
                    }
                    tmp19 = tmp21;
                  }
                  tmp17 = tmp19;
                }
                tmp16 = tmp17;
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
