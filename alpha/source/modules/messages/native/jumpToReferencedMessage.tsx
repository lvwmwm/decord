// Module ID: 12610
// Function ID: 12611
// Name: jumpToReferencedMessage
// Dependencies: [5, 6063, 5952, 2]
// Exports: default

// Module 12610 (jumpToReferencedMessage)
import MessageActionCreatorsDefault from "MessageActionCreators" /* 6063 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import size from "module_2" /* 2 */;

let closure_1;

let obj = function _jumpToReferencedMessage() {
  obj = _asyncToGenerator(async (arg0) => {
    let messageReference = arg0;
    let c2 = 0;
    let c3 = 0;
    return (async (arg0, value) => {
      let obj2;
      if (c3 === 2) {
        c3 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp2 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          c3 = 2;
          if (0 === c2) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              return { value, done: true };
            } else {
              closure_1 = tmp3;
              messageReference = messageReference.messageReference;
              let channel_id;
              const tmp16 = messageReference;
              if (messageReference != null) {
                channel_id = messageReference.channel_id;
              }
              const tmp5 = null != channel_id && null != messageReference.message_id;
              if (tmp5) {
                const obj6 = { channelId: null, messageId: null, flash: true, returnMessageId: tmp16.id };
                ({ channel_id: obj3.channelId, message_id: obj3.messageId } = messageReference);
                c2 = 1;
                c3 = 1;
                const obj11 = { value: obj2.jumpToMessage(obj6), done: false };
                obj2 = MessageActionCreatorsDefault;
                return obj11;
              }
            }
          } else if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            return { value, done: true };
          } else if (false === value) {
            const obj7 = closure_129_0(closure_129_2[2]);
            const result = obj7.presentMessageJumpLoadFailed();
          }
          c3 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        } catch (tmp8) {
          c3 = 3;
          throw tmp8;
        }
      }
    })();
  });
  return obj(...arguments);
};
let result = size.fileFinishedImporting("modules/messages/native/jumpToReferencedMessage.tsx");

export default function jumpToReferencedMessage() {
  return obj(...arguments);
};
