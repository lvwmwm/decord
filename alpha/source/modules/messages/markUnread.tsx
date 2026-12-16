// Module ID: 10990
// Function ID: 10991
// Name: markUnread
// Dependencies: [5, 5244, 5162, 6238, 5498, 1390, 1071, 3, 11, 8351, 1288, 2]
// Exports: default

// Module 10990 (markUnread)
import LoggerDefault from "Logger" /* 3 */;
import SnowflakeUtilsDefault from "SnowflakeUtils" /* 11 */;
import Constants from "Constants" /* 1071 */;
import HTTPUtils from "HTTPUtils" /* 1288 */;
import ReadStateStore from "ReadStateStore" /* 5498 */;
import ThreadActionCreatorsDefault from "ThreadActionCreators" /* 8351 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import JoinedThreadsStore from "JoinedThreadsStore" /* 5244 */;
import ChannelStore from "ChannelStore" /* 5162 */;
import MessageStore from "MessageStore" /* 6238 */;
import UserStore from "UserStore" /* 1390 */;
import size from "module_2" /* 2 */;

let channel, closure_2, closure_3, closure_4, currentUser, messages;

let body = function _markUnread() {
  let obj = _asyncToGenerator(async (channelId, messageId) => {
    let c4 = 0;
    let c5 = 0;
    return (async (arg0, value) => {
      let obj5;
      let obj8;
      let tmp;
      if (c5 === 2) {
        c5 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          c5 = 2;
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              return { value, done: true };
            } else {
              closure_3 = tmp4;
              closure_2 = tmp;
              currentUser = undefined;
              let id;
              c4 = undefined;
              channel = undefined;
              currentUser = currentUser.getCurrentUser();
              const tmp37 = messageId;
              if (null != currentUser) {
                messages = messages.getMessages(tmp36);
                const toArrayResult = messages.toArray();
                const found = toArrayResult.filter((id) => {
                  const obj = messageId(closure_2_2[8]);
                  return obj.compare(id.id, closure_1_1) < 0;
                });
                const sorted = found.sort((id, id2) => {
                  const obj = messageId(closure_1_2[8]);
                  return obj.compare(id.id, id2.id);
                });
                const first = sorted.reverse()[0];
                if (null == first) {
                  const obj3 = SnowflakeUtilsDefault;
                  id = obj3.atPreviousMillisecond(tmp37);
                } else {
                  id = first.id;
                }
                c4 = 0;
                messages.forAll((id) => {
                  const obj = messageId(closure_2_2[8]);
                  const tmp = obj.compare(id.id, closure_1_3) > 0 && closure_2_7(id, closure_1_2);
                  if (tmp) {
                    closure_4 = closure_4 + 1;
                  }
                });
                channel = channel.getChannel(tmp36);
                const isThreadResult = null != channel && channel.isThread();
                if (isThreadResult) {
                  if (channel.isArchivedThread()) {
                    c4 = 1;
                    c5 = 1;
                    const obj6 = { value: obj8.unarchiveThread(channel, false), done: false };
                    obj8 = ThreadActionCreatorsDefault;
                    return obj6;
                  }
                }
                const obj7 = { channelId, messageId };
                closure_131_10.log("Marking unread", obj7);
                closure_131_12(channelId, id, c4);
              }
              c5 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            }
          } else if (1 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              return { value, done: true };
            }
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            let obj = { value, done: true };
            return obj;
          }
          if (!closure_131_4.hasJoined(channelId)) {
            c4 = 2;
            c5 = 1;
            const obj10 = { value: obj5.joinThread(channel, "Mark Unread"), done: false };
            obj5 = closure_131_1(closure_131_2[9]);
            return obj10;
          }
        } catch (tmp32) {
          c5 = 3;
          throw tmp32;
        }
      }
    })();
  });
  return obj(...arguments);
};
function manualAck(arg0, arg1, mention_count) {
  const HTTP = HTTPUtils.HTTP;
  const request = { url: Endpoints.MESSAGE_ACK(arg0, arg1), body, oldFormErrors: true, rejectWithError: true };
  body = { manual: true, mention_count };
  return HTTP.post(request);
}
const shouldBadgeMessage = ReadStateStore.shouldBadgeMessage;
const Endpoints = Constants.Endpoints;
let closure_10 = new LoggerDefault("markUnread");
const tmp2 = new LoggerDefault("markUnread");
const result = size.fileFinishedImporting("modules/messages/markUnread.tsx");

export default function markUnread() {
  return obj(...arguments);
};
export { manualAck };
