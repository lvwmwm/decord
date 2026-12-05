// Module ID: 11381
// Function ID: 11382
// Name: navigateToThreadCreation
// Dependencies: [8208, 5362, 5747, 2]
// Exports: navigateToThreadCreation

// Module 11381 (navigateToThreadCreation)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5362 */;
import ThreadActionCreatorsDefault from "ThreadActionCreators" /* 8208 */;
import size from "module_2" /* 2 */;

let tmp3;
const transitionToChannel = tmp3(5747);
let result = size.fileFinishedImporting("modules/threads/native/navigateToThreadCreation.tsx");

export function navigateToThreadCreation(channel, Message) {
  const obj = ThreadActionCreatorsDefault;
  const result = obj.openThreadCreationForMobile(channel, undefined, Message);
  const obj2 = NavigationRouteUtils;
  if (!obj2.navigateToCreateThread(channel.guild_id, channel.id)) {
    const tmp3Result = transitionToChannel;
    tmp3Result.transitionToChannel(channel.id);
  }
}
