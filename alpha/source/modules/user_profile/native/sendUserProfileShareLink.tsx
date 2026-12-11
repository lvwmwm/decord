// Module ID: 15762
// Function ID: 15763
// Name: sendUserProfileShareLink
// Dependencies: [5, 5091, 5247, 9024, 6063, 8644, 2]
// Exports: default, resolveUserProfileShareDestinations

// Module 15762 (sendUserProfileShareLink)
import MessageConstants from "MessageConstants" /* 5247 */;
import MessageActionCreatorsDefault from "MessageActionCreators" /* 6063 */;
import MessageParserDefault from "MessageParser" /* 8644 */;
import formatResults from "formatResults" /* 9024 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import ChannelStore from "ChannelStore" /* 5091 */;
import size from "module_2" /* 2 */;

let channel;

let obj = function _resolveUserProfileShareDestinations() {
  obj = _asyncToGenerator(async (arg0) => {
    let c2;
    let c3;
    let closure_1;
    let closure_0 = arg0;
    await Promise.allSettled(closure_0.map(formatResults.getOrResolveChannelIdFromDestinationId));
    return arg1.map((status, index) => {
      let tmp;
      obj = { destination: closure_1_0[index], channelId: tmp };
      tmp = null;
      if ("fulfilled" === status.status) {
        let value = status.value;
        if (value == null) {
          value = null;
        }
        tmp = value;
      }
      return obj;
    });
  });
  return obj(...arguments);
};
obj = function _sendToChannel() {
  let constants;
  obj = _asyncToGenerator(async (arg0, value) => {
    let closure_1;
    let obj3;
    let closure_0 = arg0;
    if (c2 === 2) {
      c2 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp2 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        let flag;
        c2 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c2 = 3;
            throw value;
          } else if (arg0 === 2) {
            c2 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else if (null == closure_0) {
            c2 = 3;
            return { value: false, done: true };
          } else {
            channel = channel.getChannel(tmp15);
            flag = null != channel;
            if (flag) {
              const tmp6 = MessageActionCreatorsDefault;
              const id = channel.id;
              const sendMessage = tmp6.sendMessage;
              const obj5 = { location: constants.USER_PROFILE };
              c3 = 1;
              c2 = 1;
              const obj6 = { value: sendMessage(id, obj3.parse(channel, tmp16), false, obj5), done: false };
              obj3 = MessageParserDefault;
              return obj6;
            }
          }
        } else if (arg0 === 1) {
          c2 = 3;
          throw value;
        } else {
          flag = true;
          if (arg0 === 2) {
            c2 = 3;
            obj = { value, done: true };
            return obj;
          }
        }
        c2 = 3;
        const obj7 = { value: flag, done: true };
        return obj7;
      } catch (tmp11) {
        c2 = 3;
        throw tmp11;
      }
    }
  });
  return obj(...arguments);
};
obj = function _sendUserProfileShareLink() {
  obj = _asyncToGenerator(async (arg0, arg1) => {
    let c3;
    let c4;
    let closure_1;
    let closure_2;
    let closure_0 = arg0;
    const tmp3 = await Promise.allSettled(closure_0.map((channelId) => {
      function sendToChannel() {
        return closure_1_7(...arguments);
      }
      return sendToChannel(channelId.channelId, closure_1_1);
    }));
    obj = { sentDestinations: [], failedDestinations: [] };
    const item = tmp3.forEach((status, index) => {
      const destination = closure_1_0[index].destination;
      if ("fulfilled" === status.status) {
        if (status.value) {
          const sentDestinations = closure_1_3.sentDestinations;
          sentDestinations.push(destination);
        }
      }
      const failedDestinations = closure_1_3.failedDestinations;
      failedDestinations.push(destination);
    });
    return obj;
  });
  return obj(...arguments);
};
const MessageSendLocation = MessageConstants.MessageSendLocation;
const result = size.fileFinishedImporting("modules/user_profile/native/sendUserProfileShareLink.tsx");

export default function sendUserProfileShareLink() {
  return obj(...arguments);
};
export function resolveUserProfileShareDestinations() {
  return obj(...arguments);
}
