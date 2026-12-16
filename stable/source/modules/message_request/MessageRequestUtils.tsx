// Module ID: 15873
// Function ID: 15874
// Name: MessageRequestUtils
// Dependencies: [5379, 5380, 11, 2]
// Exports: filterOutMessageRequestsAndSpam, filterOutMessageRequestsAndSpamById, isMessageRequestOrSpamRequest, shouldShowMessageRequests

// Module 15873 (MessageRequestUtils)
import SnowflakeUtilsDefault from "SnowflakeUtils" /* 11 */;
import MessageRequestStore from "MessageRequestStore" /* 5379 */;
import SpamMessageRequestStore from "SpamMessageRequestStore" /* 5380 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/message_request/MessageRequestUtils.tsx");

export function filterOutMessageRequestsAndSpam(arg0) {
  let tmp = arg1;
  if (arg1 === undefined) {
    let items = [MessageRequestStore, ];
    let tmp3 = SpamMessageRequestStore;
    items[1] = SpamMessageRequestStore;
    tmp = items;
  }
  const iter = tmp[Symbol.iterator]();
  let tmp4 = iter === undefined;
  let nextResult;
  if (!tmp4) {
    nextResult = iter.next();
  }
  let nextResult1;
  if (!tmp4) {
    tmp4 = tmp8;
    if (!tmp4) {
      nextResult1 = iter.next();
      tmp4 = tmp8;
    }
  }
  if (!tmp4) {
    iter.return();
  }
  let closure_0 = arg0;
  const obj = SnowflakeUtilsDefault;
  const keys = obj.keys(arg0);
  const mapped = keys.map((item) => {
    const items = [item, closure_0[item]];
    return items;
  });
  const arr = Array.from(mapped.filter((item) => {
    let tmp;
    [, tmp] = item;
    let tmp3 = !nextResult.isMessageRequest(tmp.id);
    nextResult.isMessageRequest(tmp.id);
    if (tmp3) {
      tmp3 = !nextResult1.isSpam(tmp.id);
    }
    return tmp3;
  }));
  return arr.reduce((acc, item) => {
    let tmp;
    [r10007, tmp] = item;
    return Object.assign(acc, { [r10007]: tmp });
  }, {});
}
export function filterOutMessageRequestsAndSpamById(unreadPrivateChannelIds, items) {
  let tmp = items;
  if (items === undefined) {
    let tmp2 = MessageRequestStore;
    items = [MessageRequestStore, ];
    items[1] = SpamMessageRequestStore;
    tmp = items;
  }
  const iter = tmp[Symbol.iterator]();
  let tmp4 = iter === undefined;
  let nextResult;
  if (!tmp4) {
    nextResult = iter.next();
  }
  let nextResult1;
  if (!tmp4) {
    tmp4 = tmp8;
    if (!tmp4) {
      nextResult1 = iter.next();
      tmp4 = tmp8;
    }
  }
  if (!tmp4) {
    iter.return();
  }
  return unreadPrivateChannelIds.filter((item) => {
    let tmp2 = !nextResult.isMessageRequest(item);
    nextResult.isMessageRequest(item);
    if (tmp2) {
      tmp2 = !nextResult1.isSpam(item);
    }
    return tmp2;
  });
}
export function isMessageRequestOrSpamRequest(channelId, items) {
  let obj;
  let obj2;
  let tmp = items;
  if (items === undefined) {
    items = [MessageRequestStore, SpamMessageRequestStore];
    tmp = items;
  }
  [obj, obj2] = tmp;
  const tmp4 = obj.isMessageRequest(channelId) || obj2.isSpam(channelId);
  return tmp4;
}
export function shouldShowMessageRequests() {
  let obj;
  let obj2;
  let tmp = arg0;
  if (arg0 === undefined) {
    const items = [MessageRequestStore, SpamMessageRequestStore];
    tmp = items;
  }
  [obj, obj2] = tmp;
  const spamChannelsCount = obj2.getSpamChannelsCount();
  const tmp5 = obj.getMessageRequestsCount() > 0 || spamChannelsCount > 0;
  return tmp5;
}
